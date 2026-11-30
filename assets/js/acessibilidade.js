// Botões flutuantes: alto contraste, tamanho da letra e voltar ao topo.
// A escolha fica guardada para as outras páginas.
let tamanho = Number(localStorage.getItem("tamanhoLetra")) || 100;
document.documentElement.style.fontSize = tamanho + "%";
if (localStorage.getItem("contraste") === "sim") document.body.classList.add("contraste");

function mudarLetra(passo) {
  tamanho = Math.min(140, Math.max(80, tamanho + passo));
  document.documentElement.style.fontSize = tamanho + "%";
  localStorage.setItem("tamanhoLetra", tamanho);
}
document.getElementById("btn-contraste").onclick = () => {
  const ligado = document.body.classList.toggle("contraste");
  localStorage.setItem("contraste", ligado ? "sim" : "nao");
};
document.getElementById("btn-mais").onclick = () => mudarLetra(10);
document.getElementById("btn-menos").onclick = () => mudarLetra(-10);
document.getElementById("btn-topo").onclick = () => window.scrollTo({ top: 0 });

// Menu ☰ no celular
const menu = document.getElementById("menu");
const btnMenu = document.getElementById("btn-menu");
btnMenu.onclick = () => {
  const aberto = menu.classList.toggle("aberto");
  btnMenu.setAttribute("aria-expanded", aberto);
  btnMenu.textContent = aberto ? "✕" : "☰";
};
menu.querySelectorAll(".menu-links a").forEach(a => a.addEventListener("click", () => menu.classList.remove("aberto")));

// Botões de acessibilidade recolhidos no celular
const flut = document.getElementById("flutuantes");
const btnAcess = document.getElementById("btn-acess");
btnAcess.onclick = () => btnAcess.setAttribute("aria-expanded", flut.classList.toggle("aberto"));
