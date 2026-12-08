"""Servidor Flask do mapa colaborativo Deságua ZN.

Rotas:
  GET  /api/registros   lista os registros (mais recentes primeiro)
  POST /api/registros   salva um registro novo (com foto opcional)

Também entrega o mapa.html, a pasta assets/ e as fotos enviadas (uploads/).
"""
import os
import uuid
from pathlib import Path

import pymysql
from flask import Flask, abort, jsonify, request, send_from_directory
from pymysql.cursors import DictCursor

BASE = Path(__file__).resolve().parent

# Pasta temporária para armazenar imagens enviadas
import tempfile

UPLOADS = Path(tempfile.gettempdir()) / "desagua-zn-uploads"
UPLOADS.mkdir(parents=True, exist_ok=True)

# Configuração do MySQL (pode ser mudada por variáveis de ambiente)
CONFIG_DB = {
    "host": os.getenv("DB_HOST", "localhost"),
    "port": int(os.getenv("DB_PORT", "3306")),
    "user": os.getenv("DB_USER", "root"),
    "password": os.getenv("DB_PASSWORD", ""),
    "database": os.getenv("DB_NAME", "desagua_zn"),
    "charset": "utf8mb4",
    "cursorclass": DictCursor,
}

CATEGORIAS = {"alagamento", "lixo", "cratera", "bueiro"}
BAIRROS = {
    "Igapó", "Lagoa Azul", "Nossa Senhora da Apresentação", "Pajuçara",
    "Potengi", "Redinha", "Salinas", "Santa Catarina", "Outro / não sei",
}
# Caixa geográfica de Natal/RN: impede pontos fora da cidade
LIMITE_LAT = (-6.2, -5.4)
LIMITE_LNG = (-35.6, -34.9)
LIMITE_FOTO = 5 * 1024 * 1024  # 5 MB

app = Flask(__name__, static_folder=None)
app.config["MAX_CONTENT_LENGTH"] = 6 * 1024 * 1024


def conectar():
    return pymysql.connect(**CONFIG_DB)


def erro(mensagem, codigo=400):
    return jsonify(erro=mensagem), codigo


def para_json(linha):
    return {
        "id": linha["id"],
        "categoria": linha["categoria"],
        "bairro": linha["bairro"],
        "referencia": linha["referencia"] or "",
        "descricao": linha["descricao"],
        "lat": float(linha["lat"]),
        "lng": float(linha["lng"]),
        "foto": f"/uploads/{linha['foto']}" if linha["foto"] else None,
        "status": linha["status"],
        "data": linha["criado_em"].isoformat(),
    }


def tipo_imagem(dados):
    """Confere o tipo da imagem pelos primeiros bytes (não confia no nome do arquivo)."""
    if dados[:3] == b"\xff\xd8\xff":
        return "jpg"
    if dados[:8] == b"\x89PNG\r\n\x1a\n":
        return "png"
    if dados[:4] == b"RIFF" and dados[8:12] == b"WEBP":
        return "webp"
    return None


@app.errorhandler(413)
def arquivo_grande(_e):
    return erro("A foto é grande demais (máximo 5 MB).", 413)


# ---------------------------------------------------------------- API
COLUNAS = "id, categoria, bairro, referencia, descricao, lat, lng, foto, status, criado_em"


@app.get("/api/registros")
def listar():
    try:
        with conectar() as conn, conn.cursor() as cur:
            cur.execute(f"SELECT {COLUNAS} FROM registros ORDER BY criado_em DESC, id DESC LIMIT 500")
            return jsonify([para_json(l) for l in cur.fetchall()])
    except pymysql.MySQLError as e:
        app.logger.error("Erro no banco ao listar: %s", e)
        return erro("Não foi possível acessar o banco de dados.", 500)


@app.post("/api/registros")
def criar():
    f = request.form
    categoria = f.get("categoria", "").strip()
    bairro = f.get("bairro", "").strip()
    referencia = f.get("referencia", "").strip()
    descricao = f.get("descricao", "").strip()

    if categoria not in CATEGORIAS:
        return erro("Categoria inválida.")
    if bairro not in BAIRROS:
        return erro("Bairro inválido.")
    if len(referencia) > 120:
        return erro("A referência pode ter no máximo 120 letras.")
    if not 10 <= len(descricao) <= 300:
        return erro("A descrição precisa ter entre 10 e 300 letras.")
    try:
        lat = float(f.get("lat", ""))
        lng = float(f.get("lng", ""))
    except ValueError:
        return erro("Marque a posição no mapa.")
    if not (LIMITE_LAT[0] <= lat <= LIMITE_LAT[1] and LIMITE_LNG[0] <= lng <= LIMITE_LNG[1]):
        return erro("Marque um ponto dentro de Natal/RN.")

    # Foto (opcional)
    nome_foto = None
    foto = request.files.get("foto")
    if foto and foto.filename:
        dados = foto.read()
        if len(dados) > LIMITE_FOTO:
            return erro("A foto é grande demais (máximo 5 MB).")
        extensao = tipo_imagem(dados)
        if not extensao:
            return erro("A foto precisa ser JPG, PNG ou WebP.")
        nome_foto = f"{uuid.uuid4().hex}.{extensao}"
        (UPLOADS / nome_foto).write_bytes(dados)

    try:
        with conectar() as conn, conn.cursor() as cur:
            cur.execute(
                "INSERT INTO registros (categoria, bairro, referencia, descricao, lat, lng, foto) "
                "VALUES (%s, %s, %s, %s, %s, %s, %s)",
                (categoria, bairro, referencia or None, descricao, lat, lng, nome_foto),
            )
            conn.commit()
            cur.execute(f"SELECT {COLUNAS} FROM registros WHERE id = %s", (cur.lastrowid,))
            novo = cur.fetchone()
        return jsonify(para_json(novo)), 201
    except pymysql.MySQLError as e:
        app.logger.error("Erro no banco ao salvar: %s", e)
        if nome_foto:
            (UPLOADS / nome_foto).unlink(missing_ok=True)
        return erro("Não foi possível salvar no banco de dados.", 500)


# ---------------------------------------------------- páginas e arquivos
@app.get("/")
def inicio():
    for nome in ("index.html", "mapa.html"):
        if (BASE / nome).exists():
            return send_from_directory(BASE, nome)
    abort(404)


@app.get("/<nome>.html")
def pagina(nome):
    return send_from_directory(BASE, f"{nome}.html")


@app.get("/assets/<path:caminho>")
def arquivos_assets(caminho):
    return send_from_directory(BASE / "assets", caminho)


@app.get("/uploads/<nome>")
def arquivos_uploads(nome):
    return send_from_directory(UPLOADS, nome)


if __name__ == "__main__":
    app.run(debug=True, port=int(os.getenv("PORT", "5000")))