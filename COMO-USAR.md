# Como usar a página-base (Tailwind + DaisyUI + Vue)

O site usa três tecnologias, todas por CDN (não precisa instalar nada — é só abrir o `.html`):

| Tecnologia | Para quê | Onde aparece |
|---|---|---|
| **Tailwind** | Layout e espaçamento (`grid`, `gap-5`, `p-4`, `text-lg`...) | classes nos `.html` |
| **DaisyUI** | Componentes prontos (`btn`, `card`, `badge`, `alert`, `tabs`, `collapse`...) | classes nos `.html` |
| **Vue 3** | Componentes repetidos, listas (`v-for`), formulário do mapa | `assets/js/app.js` e o `<script>` no fim de cada página |

As cores vêm da logo e ficam em `assets/css/tema.css` (temas `desagua`, `desagua-escuro` e `desagua-contraste`).
Para usar uma cor do tema: `btn-primary`, `badge-secondary`, `bg-base-200`, `text-primary`, `border-secondary`...

## Criando a sua página

1. Copie `modelo.html` e renomeie para a sua página (ex.: `problema.html`).
2. Troque o `<title>` e a `description` no `<head>`.
3. Em `<site-navbar ativo="...">`, coloque a chave da sua página: `inicio`, `problema`, `solucoes`, `mapa`, `robo`, `campanha` ou `equipe`.
   (Página nova? Adicione uma linha em `LINKS`, no topo de `assets/js/app.js`.)
4. Troque título, frase e botão do `<page-hero>` e o texto da `<faixa-alerta>`.
5. Escreva no mínimo 4 `<secao>`. A palavra `alt` na seção troca a cor de fundo — alterne uma com e outra sem.
6. Para repetir cards, deixe os dados em uma lista no `<script>` do fim da página e use `v-for` (veja o `modelo.html`).
7. Imagens vão em `assets/img/sua-pagina/` e **sempre** com `alt`.
8. Não mexa em `assets/js/app.js` nem em `assets/css/tema.css` sem avisar a Larissa — eles valem para o site inteiro.

## Componentes Vue prontos

| Tag | O que faz |
|---|---|
| `<site-navbar ativo="mapa">` | Menu do topo (vira ☰ no celular) |
| `<page-hero titulo="" destaque="">` | Banner do topo; o texto e os botões vão dentro |
| `<faixa-alerta>` | Faixa colorida de destaque |
| `<secao titulo="" subtitulo="" alt>` | Seção com título centralizado |
| `<contador :alvo="42" sufixo="%">` | Número que sobe quando aparece na tela |
| `<site-footer>` e `<acess-flutuantes>` | Rodapé e botões de acessibilidade (já vêm no modelo) |

Atenção: tags de componente **sempre com fechamento** (`<secao></secao>`), nunca `<secao />`.

## Testando

- Abra o `.html` no navegador (precisa de internet por causa dos CDNs).
- Celular: no Chrome, aperte F12 e clique no ícone de celular.
- Teste os três temas e os botões ♿ (tema, contraste, A+ / A−).
