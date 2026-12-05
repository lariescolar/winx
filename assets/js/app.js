// ===== APP — Deságua ZN / Zona Norte em Alerta =====
// Componentes Vue usados em TODAS as páginas (menu, rodapé, acessibilidade, banner...).
// Cada página só chama:  criarApp({ data(){ return {...} } }).mount('#app')
// As escolhas de acessibilidade ficam no localStorage e valem para o site todo.

const { createApp, reactive, ref, onMounted, onBeforeUnmount } = Vue;

// ---------- DADOS COMPARTILHADOS ----------
const LINKS = [
  { chave: "inicio",   href: "index.html",        texto: "Início" },
  { chave: "problema", href: "problema.html",     texto: "Problemas" },
  { chave: "solucoes", href: "solucoes.html",     texto: "Soluções" },
  { chave: "mapa",     href: "mapa.html",         texto: "Mapa" },
  { chave: "robo",     href: "robo-coletor.html", texto: "Robô Coletor" },
  { chave: "campanha", href: "campanha.html",     texto: "Campanha" },
  { chave: "equipe",   href: "equipe.html",       texto: "Equipe" },
];
const LOGO = "assets/img/index/logo.jpeg";

// ---------- PREFERÊNCIAS (tema, contraste, tamanho da letra) ----------
const TEMAS = { claro: "desagua", escuro: "desagua-escuro", contraste: "desagua-contraste" };

function lerLS(chave, padrao) {
  try { const v = localStorage.getItem(chave); return v === null ? padrao : v; }
  catch (e) { return padrao; }
}
function gravarLS(chave, valor) {
  try { localStorage.setItem(chave, valor); } catch (e) { /* modo privado: segue sem salvar */ }
}

// Na primeira visita segue o tema do aparelho; depois vale o que a pessoa escolheu.
const prefs = reactive({
  tema: lerLS("tema", matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro"),
  contraste: lerLS("contraste", "nao") === "sim",
  tamanho: Number(lerLS("tamanhoLetra", 100)) || 100,
});

function aplicarPrefs() {
  const raiz = document.documentElement;
  raiz.setAttribute("data-theme", prefs.contraste ? TEMAS.contraste : TEMAS[prefs.tema]);
  raiz.style.fontSize = prefs.tamanho + "%";
}
aplicarPrefs();

const acoesPrefs = {
  alternarTema() {
    prefs.tema = prefs.tema === "claro" ? "escuro" : "claro";
    gravarLS("tema", prefs.tema);
    aplicarPrefs();
  },
  alternarContraste() {
    prefs.contraste = !prefs.contraste;
    gravarLS("contraste", prefs.contraste ? "sim" : "nao");
    aplicarPrefs();
  },
  mudarLetra(passo) {
    prefs.tamanho = Math.min(140, Math.max(80, prefs.tamanho + passo));
    gravarLS("tamanhoLetra", prefs.tamanho);
    aplicarPrefs();
  },
};

// ---------- COMPONENTES ----------

// Menu do topo. Uso: <site-navbar ativo="mapa"></site-navbar>
const SiteNavbar = {
  props: { ativo: { type: String, default: "" } },
  data() { return { links: LINKS, logo: LOGO }; },
  template: `
    <a href="#conteudo" class="btn btn-primary btn-sm absolute left-2 top-2 z-50 -translate-y-20 focus:translate-y-0">Ir para o conteúdo</a>
    <header class="navbar sticky top-0 z-40 bg-primary text-primary-content px-3 shadow-lg">
      <div class="navbar-start">
        <div class="dropdown lg:hidden">
          <button type="button" tabindex="0" class="btn btn-ghost btn-square" aria-label="Abrir menu">
            <svg xmlns="http://www.w3.org/2000/svg" class="size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>
          <ul tabindex="0" class="menu dropdown-content bg-base-100 text-base-content rounded-box z-50 mt-3 w-60 p-2 shadow-xl">
            <li v-for="l in links" :key="l.chave"><a :href="l.href" :class="{ 'menu-active': l.chave === ativo }" :aria-current="l.chave === ativo ? 'page' : null">{{ l.texto }}</a></li>
          </ul>
        </div>
        <a href="index.html" class="btn btn-ghost gap-2 px-2 text-base font-extrabold sm:text-lg">
          <img :src="logo" alt="Logo Deságua ZN" class="size-9 logo-redonda">
          <span>Zona Norte em Alerta</span>
        </a>
      </div>
      <nav class="navbar-center hidden lg:flex" aria-label="Principal">
        <ul class="menu menu-horizontal gap-1 text-sm font-semibold">
          <li v-for="l in links" :key="l.chave"><a :href="l.href" :class="l.chave === ativo ? 'bg-base-100 text-primary' : ''" :aria-current="l.chave === ativo ? 'page' : null">{{ l.texto }}</a></li>
        </ul>
      </nav>
      <div class="navbar-end hidden sm:flex">
        <a href="mapa.html" class="btn btn-accent btn-sm">Registrar alagamento</a>
      </div>
    </header>`,
};

// Botões de acessibilidade (canto da tela). Uso: <acess-flutuantes></acess-flutuantes>
const AcessFlutuantes = {
  setup() {
    const aberto = ref(false);
    const fechar = (e) => { if (e.key === "Escape") aberto.value = false; };
    onMounted(() => document.addEventListener("keydown", fechar));
    onBeforeUnmount(() => document.removeEventListener("keydown", fechar));
    const topo = () => window.scrollTo({ top: 0 });
    return { aberto, prefs, topo, ...acoesPrefs };
  },
  template: `
    <div class="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2" id="flutuantes">
      <div v-show="aberto" id="painel-acess" class="flex flex-col gap-2" role="group" aria-label="Opções de acessibilidade">
        <button type="button" class="btn btn-circle btn-secondary shadow-lg" @click="alternarTema" :title="prefs.tema === 'claro' ? 'Mudar para tema escuro' : 'Mudar para tema claro'" :aria-label="prefs.tema === 'claro' ? 'Mudar para tema escuro' : 'Mudar para tema claro'">{{ prefs.tema === 'claro' ? '🌙' : '☀️' }}</button>
        <button type="button" class="btn btn-circle btn-secondary shadow-lg" @click="alternarContraste" title="Alto contraste" aria-label="Alto contraste" :aria-pressed="prefs.contraste">🌓</button>
        <button type="button" class="btn btn-circle btn-secondary shadow-lg font-extrabold" @click="mudarLetra(10)" title="Aumentar letra" aria-label="Aumentar letra">A+</button>
        <button type="button" class="btn btn-circle btn-secondary shadow-lg font-extrabold" @click="mudarLetra(-10)" title="Diminuir letra" aria-label="Diminuir letra">A−</button>
        <button type="button" class="btn btn-circle btn-secondary shadow-lg" @click="topo" title="Voltar ao topo" aria-label="Voltar ao topo">↑</button>
      </div>
      <button type="button" class="btn btn-circle btn-primary btn-lg shadow-xl text-2xl" @click="aberto = !aberto" :aria-expanded="aberto" aria-controls="painel-acess" aria-label="Opções de acessibilidade">♿</button>
    </div>`,
};

// Banner do topo. Uso:
// <page-hero titulo="Zona Norte" destaque="em Alerta"> <p>texto</p> <div>botões</div> </page-hero>
// Para trocar a imagem da direita:  <template #emblema> <img ...> </template>
const PageHero = {
  props: { titulo: String, destaque: String },
  data() { return { logo: LOGO }; },
  template: `
    <section class="banner-agua border-b-4 border-secondary">
      <div class="mx-auto grid max-w-6xl items-center gap-8 px-4 py-14 lg:grid-cols-[1.5fr_1fr] lg:py-20">
        <div>
          <h1 class="text-4xl font-extrabold leading-tight lg:text-5xl">{{ titulo }} <span class="text-primary">{{ destaque }}</span></h1>
          <div class="mt-4 space-y-5 texto-suave"><slot></slot></div>
        </div>
        <div class="order-first justify-self-center lg:order-none">
          <slot name="emblema">
            <img :src="logo" alt="Logo Deságua ZN" class="w-40 rounded-full border-4 border-secondary bg-white p-2 shadow-2xl lg:w-56">
          </slot>
        </div>
      </div>
    </section>`,
};

// Faixa colorida de destaque. Uso: <faixa-alerta>⚠️ mensagem</faixa-alerta>
const FaixaAlerta = {
  template: `<div class="faixa-agua px-4 py-2.5 text-center text-sm font-semibold" role="note"><slot></slot></div>`,
};

// Seção com título centralizado. Uso: <secao titulo="..." subtitulo="..." alt id="x"> conteúdo </secao>
// "alt" pinta o fundo de outra cor, para alternar seções.
const Secao = {
  props: { titulo: String, subtitulo: String, alt: Boolean, id: String },
  template: `
    <section :id="id" :class="alt ? 'bg-base-200' : ''" class="scroll-mt-20 py-12 lg:py-16">
      <div class="mx-auto max-w-6xl px-4">
        <div v-if="titulo" class="mb-10 text-center">
          <h2 class="text-2xl font-extrabold lg:text-3xl">{{ titulo }}</h2>
          <div class="marca-risquinho mx-auto my-3 flex w-max gap-1.5"><i></i><i></i></div>
          <p v-if="subtitulo" class="mx-auto max-w-2xl texto-suave">{{ subtitulo }}</p>
        </div>
        <slot></slot>
      </div>
    </section>`,
};

// Número que "sobe" quando aparece na tela. Uso: <contador :alvo="42" sufixo="%"></contador>
const Contador = {
  props: { alvo: { type: Number, default: 0 }, sufixo: { type: String, default: "" } },
  setup(props) {
    const valor = ref(0);
    const el = ref(null);
    let obs = null;
    function subir() {
      const inicio = performance.now(), duracao = 1200;
      const passo = (agora) => {
        const t = Math.min(1, (agora - inicio) / duracao);
        valor.value = Math.round(props.alvo * t);
        if (t < 1) requestAnimationFrame(passo);
      };
      requestAnimationFrame(passo);
    }
    onMounted(() => {
      const reduzir = matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduzir || props.alvo === 0 || !("IntersectionObserver" in window)) { valor.value = props.alvo; return; }
      obs = new IntersectionObserver((itens) => {
        if (itens[0].isIntersecting) { subir(); obs.disconnect(); }
      });
      obs.observe(el.value);
    });
    onBeforeUnmount(() => obs && obs.disconnect());
    return { valor, el };
  },
  template: `<span ref="el">{{ String(valor).padStart(2, '0') }}{{ sufixo }}</span>`,
};

// Rodapé. Uso: <site-footer></site-footer>
const SiteFooter = {
  data() { return { links: LINKS, logo: LOGO, ano: new Date().getFullYear() }; },
  template: `
    <footer class="bg-neutral text-neutral-content">
      <div class="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-3">
        <aside class="flex max-w-xs flex-col gap-2">
          <img :src="logo" alt="Logo Deságua ZN" class="size-16 logo-redonda">
          <p class="font-bold">Zona Norte em Alerta</p>
          <p class="text-sm opacity-80">Projeto educacional das guildas Geo-Lufa e Distrito Titã, IFRN Campus Zona Norte.</p>
        </aside>
        <nav class="flex flex-col gap-2" aria-label="Páginas do site">
          <h6 class="footer-title">Páginas</h6>
          <a v-for="l in links" :key="l.chave" :href="l.href" class="link link-hover">{{ l.texto }}</a>
        </nav>
        <div class="flex flex-col gap-2">
          <h6 class="footer-title">Importante</h6>
          <p class="max-w-xs text-sm opacity-90">Este site não é canal oficial de emergência nem de serviços públicos. Em emergência: Bombeiros 193 · Defesa Civil 199.</p>
          <p class="text-sm opacity-70">© {{ ano }} Geo-Lufa &amp; Distrito Titã · Mundo Encantado da Geografia (MEG) — Interligando Saberes</p>
        </div>
      </div>
    </footer>`,
};

// ---------- CRIA O APP COM TUDO REGISTRADO ----------
window.criarApp = function (opcoes) {
  const app = createApp(opcoes || {});
  app.component("site-navbar", SiteNavbar);
  app.component("acess-flutuantes", AcessFlutuantes);
  app.component("page-hero", PageHero);
  app.component("faixa-alerta", FaixaAlerta);
  app.component("secao", Secao);
  app.component("contador", Contador);
  app.component("site-footer", SiteFooter);
  return app;
};
