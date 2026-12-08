# 🌊 Deságua ZN — Zona Norte em Alerta

Projeto educacional desenvolvido no IFRN Campus Natal — Zona Norte, para abordar os alagamentos urbanos na Zona Norte de Natal/RN e conscientizar a população sobre suas causas, consequências e possíveis formas de prevenção.

O projeto reúne informação, tecnologia e educação ambiental por meio de um site informativo, um mapa colaborativo demonstrativo, uma campanha de conscientização e um protótipo de robô coletor de resíduos flutuantes.

---

## 📌 Sobre o projeto

Os alagamentos urbanos são problemas socioambientais que afetam a mobilidade, a segurança, o comércio e a qualidade de vida dos moradores.

Entre os fatores que contribuem para esse problema estão:

- Descarte irregular de resíduos sólidos;
- Obstrução de bueiros e sistemas de drenagem;
- Impermeabilização excessiva do solo;
- Ocupação de áreas sensíveis;
- Problemas na infraestrutura de drenagem.

O Deságua ZN busca informar a comunidade e apresentar iniciativas que incentivem a participação coletiva na prevenção desses problemas.

## 🎯 Objetivos

- Conscientizar moradores sobre o descarte correto de resíduos;
- Apresentar informações sobre alagamentos e seus impactos;
- Disponibilizar um mapa demonstrativo para registrar ocorrências;
- Incentivar a participação da comunidade;
- Divulgar ações de educação ambiental;
- Apresentar um protótipo tecnológico voltado à coleta de resíduos flutuantes.

## 🖥️ Páginas do site

| Página | Descrição |
|---|---|
| **Início** | Apresentação do projeto e acesso às principais áreas do site. |
| **Problemas** | Explicação dos alagamentos, suas causas e consequências. |
| **Soluções** | Apresentação das propostas desenvolvidas pelo projeto. |
| **Mapa** | Mapa interativo demonstrativo para registrar e visualizar ocorrências. |
| **Campanha** | Materiais educativos, mensagens de conscientização e divulgação nas redes sociais. |
| **Robô Coletor** | Apresentação do protótipo, funcionamento, materiais, custos, etapas de construção e galeria. |
| **Equipe** | Apresentação do projeto, integrantes, disciplinas e professores orientadores. |

## 🗺️ Mapa colaborativo

A página do mapa utiliza Leaflet e OpenStreetMap para apresentar a região de Natal/RN.

Na versão atual, permite:

- Visualizar o mapa interativo;
- Selecionar um ponto no mapa;
- Escolher a categoria e o bairro da ocorrência;
- Informar uma descrição;
- Adicionar uma foto;
- Visualizar os registros realizados;
- Filtrar ocorrências por categoria;
- Remover registros e limpar os dados salvos no navegador.

**Observação:** nesta versão, os registros são armazenados no `localStorage` do navegador. O projeto também possui uma estrutura de API em Flask e banco MySQL, mas a página do mapa ainda não está integrada a essa API.

## 🤖 Robô Coletor

O Robô Coletor é um protótipo em escala reduzida de uma embarcação controlada remotamente, desenvolvido como demonstração de uma possibilidade de tecnologia aplicada à retirada de resíduos flutuantes.

A página apresenta:

- Peças principais do protótipo;
- Explicação do funcionamento;
- Materiais necessários;
- Estimativa de custos;
- Etapas de construção;
- Fotografias da montagem;
- Vídeo demonstrativo;
- Possíveis melhorias futuras.

O protótipo tem finalidade educativa e demonstrativa, com testes em ambiente controlado.

## 📢 Campanha de conscientização

A campanha do Deságua ZN busca incentivar atitudes sustentáveis entre moradores e comerciantes da Zona Norte.

As ações incluem:

- Divulgação de cartazes e materiais educativos;
- Publicações nas redes sociais;
- Uso de QR Code para acesso ao Instagram;
- Orientações sobre o descarte correto de resíduos;
- Incentivo à participação da comunidade.

**Instagram:** @DesaguaZN

**Hashtag:** #DesaguaZN

## ♿ Acessibilidade

O site possui recursos de acessibilidade disponíveis em todas as páginas:

- Alternância entre tema claro e escuro;
- Opção de alto contraste;
- Aumento e diminuição do tamanho da fonte;
- Navegação por teclado;
- Link para ir diretamente ao conteúdo;
- Textos alternativos nas imagens.

As preferências de acessibilidade são armazenadas no navegador por meio do `localStorage`.

## 🛠️ Tecnologias utilizadas

| Tecnologia | Utilização |
|---|---|
| HTML5 | Estrutura das páginas. |
| CSS3 | Estilização personalizada. |
| Tailwind CSS 4 | Layout e organização dos elementos. |
| DaisyUI 5 | Componentes visuais, como cards, botões, tabelas e alertas. |
| JavaScript | Interações e funcionalidades do site. |
| Vue.js 3 | Componentes compartilhados e renderização dinâmica. |
| Leaflet | Exibição do mapa interativo. |
| OpenStreetMap | Dados cartográficos do mapa. |
| Python | Desenvolvimento do servidor. |
| Flask | Criação das rotas e da API. |
| MySQL | Estrutura de banco de dados preparada para os registros. |
| PyMySQL | Comunicação entre Python e MySQL. |

## 📁 Organização dos arquivos

```text
winx/
│
├── assets/
│   ├── css/
│   │   └── tema.css
│   │
│   ├── js/
│   │   └── app.js
│   │
│   └── img/
│       ├── equipe/
│       ├── ft/
│       ├── index/
│       ├── professores/
│       └── solucoes/
│
├── index.html
├── problema.html
├── solucoes.html
├── mapa.html
├── campanha.html
├── robo-coletor.html
├── equipe.html
├── modelo.html
│
├── app.py
├── banco.sql
├── requirements.txt
├── COMO-USAR.md
└── README.md
```

## ▶️ Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Entrar na pasta

```bash
cd winx
```

### 3. Abrir o site

As páginas HTML podem ser abertas diretamente no navegador. É necessário ter conexão com a internet para carregar as bibliotecas disponibilizadas por CDN.

### 4. Executar o servidor Flask

Para utilizar o servidor e as rotas da API:

Instale as dependências:

```bash
pip install -r requirements.txt
```

Configure o banco de dados MySQL utilizando o arquivo `banco.sql`:

```bash
mysql -u root -p < banco.sql
```

Configure as variáveis de ambiente, caso necessário:

- `DB_HOST`: endereço do servidor MySQL;
- `DB_PORT`: porta do MySQL;
- `DB_USER`: usuário do banco;
- `DB_PASSWORD`: senha do banco;
- `DB_NAME`: nome do banco de dados.

O nome padrão do banco é `desagua_zn`.

Inicie o servidor:

```bash
python app.py
```

A aplicação ficará disponível em:

```text
http://127.0.0.1:5000
```

**Importante:** o servidor Flask disponibiliza as rotas da API e os arquivos do projeto. A integração da página do mapa com a API ainda precisa ser realizada.

## 👥 Equipe

Projeto desenvolvido pelas guildas:

- **Geo-Lufa**
- **Distrito Titã**

Com participação de estudantes e orientação dos professores do IFRN Campus Natal — Zona Norte.

## 🎓 Instituição e evento

**Instituição:** Instituto Federal de Educação, Ciência e Tecnologia do Rio Grande do Norte (IFRN) — Campus Natal Zona Norte.

**Evento:** Mundo Encantado da Geografia (MEG) — Interligando Saberes.

## ⚠️ Aviso

O Deságua ZN é um projeto educacional e não representa um canal oficial de atendimento, emergência ou solicitação de serviços públicos.

Em situações de emergência:

- **Bombeiros:** 193
- **Defesa Civil:** 199

---

**Deságua ZN — Água limpa, cidade consciente. O cuidado começa com você!**