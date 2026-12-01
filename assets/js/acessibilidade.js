// ===== ACESSIBILIDADE — Deságua ZN / Zona Norte em Alerta =====
// Botões flutuantes: tema claro/escuro, alto contraste, tamanho da letra e voltar ao topo.
// As escolhas ficam guardadas (localStorage) e valem para todas as páginas.

// ---------- TEMA CLARO / ESCURO ----------
// Na primeira visita, segue o tema do aparelho da pessoa.
// Depois, vale o que ela escolheu no botão.
const raiz = document.documentElement;
const temaSalvo = localStorage.getItem("tema");
const aparelhoClaro = window.matchMedia("(prefers-color-scheme: light)").matches;
let tema = temaSalvo || (aparelhoClaro ? "claro" : "escuro");

function aplicarTema() {
  if (tema === "claro") raiz.setAttribute("data-tema", "claro");
  else raiz.removeAttribute("data-tema");
  const btn = document.getElementById("btn-tema");
  if (btn) {
    btn.textContent = tema === "claro" ? "🌙" : "☀️";
    btn.title = tema === "claro" ? "Mudar para tema escuro" : "Mudar para tema claro";
    btn.setAttribute("aria-label", btn.title);
  }
}

// ---------- TAMANHO DA LETRA E CONTRASTE ----------
let tamanho = Number(localStorage.getItem("tamanhoLetra")) || 100;
raiz.style.fontSize = tamanho + "%";
if (localStorage.getItem("contraste") === "sim") document.body.classList.add("contraste");

function mudarLetra(passo) {
  tamanho = Math.min(140, Math.max(80, tamanho + passo));
  raiz.style.fontSize = tamanho + "%";
  localStorage.setItem("tamanhoLetra", tamanho);
}

// Função de ajuda: só liga o clique se o botão existir na página
// (assim uma página sem algum botão não dá erro e não trava o resto).
function aoClicar(id, acao) {
  const el = document.getElementById(id);
  if (el) el.onclick = acao;
}

// ---------- BOTÕES FLUTUANTES ----------
const flut = document.getElementById("flutuantes");

// Cria o botão de tema sozinho, se a página ainda não tiver um.
// Assim ninguém precisa mexer no HTML das páginas.
if (flut && !document.getElementById("btn-tema")) {
  const btnTema = document.createElement("button");
  btnTema.id = "btn-tema";
  btnTema.type = "button";
  btnTema.className = "botao-tema";
  const acess = document.getElementById("btn-acess");
  // fica logo depois do botão que abre a acessibilidade no celular
  if (acess) acess.after(btnTema);
  else flut.prepend(btnTema);
}
aplicarTema();

aoClicar("btn-tema", () => {
  tema = tema === "claro" ? "escuro" : "claro";
  localStorage.setItem("tema", tema);
  aplicarTema();
});
aoClicar("btn-contraste", () => {
  const ligado = document.body.classList.toggle("contraste");
  localStorage.setItem("contraste", ligado ? "sim" : "nao");
});
aoClicar("btn-mais", () => mudarLetra(10));
aoClicar("btn-menos", () => mudarLetra(-10));
aoClicar("btn-topo", () => window.scrollTo({ top: 0 }));

// ---------- MENU ☰ NO CELULAR ----------
const menu = document.getElementById("menu");
const btnMenu = document.getElementById("btn-menu");
if (menu && btnMenu) {
  btnMenu.onclick = () => {
    const aberto = menu.classList.toggle("aberto");
    btnMenu.setAttribute("aria-expanded", aberto);
    btnMenu.textContent = aberto ? "✕" : "☰";
  };
  menu.querySelectorAll(".menu-links a").forEach(a =>
    a.addEventListener("click", () => {
      menu.classList.remove("aberto");
      btnMenu.textContent = "☰";
      btnMenu.setAttribute("aria-expanded", false);
    })
  );
}

// ---------- ACESSIBILIDADE RECOLHIDA NO CELULAR ----------
const btnAcess = document.getElementById("btn-acess");
if (flut && btnAcess) {
  btnAcess.onclick = () => btnAcess.setAttribute("aria-expanded", flut.classList.toggle("aberto"));
}
