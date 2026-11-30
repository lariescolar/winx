# Como usar a página-base

1. Copie `modelo.html` e renomeie para a sua página (ex.: `problema.html`).
2. No menu, coloque `class="ativo"` no link da sua página.
3. Troque o título, a frase, o emblema e o botão do banner.
4. Troque o texto da faixa laranja.
5. Escreva no mínimo 4 seções, alternando `secao escura` e `secao clara`.
6. Suas imagens vão em `img/sua-pagina/`, sempre com `alt`.
7. Não altere `css/style.css`. Estilos só seus vão em `css/sua-pagina.css`.
8. Celular e tablet: o menu vira um botão ☰ e os botões de acessibilidade ficam guardados no botão ♿. Não apague `id="menu"`, `id="menu-links"`, `id="btn-menu"`, `id="flutuantes"` nem `id="btn-acess"`.
9. Para fotos, use `<figure class="card foto"><img src="..." alt="..."><figcaption>Legenda</figcaption></figure>` dentro de `<div class="grade">`. Elas se ajustam sozinhas ao tamanho da tela.
10. Teste sua página no celular: no Chrome, aperte F12 e clique no ícone de celular.
