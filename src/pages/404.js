'use strict';

const C = require('../lib/components');

module.exports = (c) => ({
  key: '404',
  path: '/404.html',
  output: '404.html',
  navKey: '',
  noindex: true,
  title: `Página não encontrada | ${c.office.name}`,
  description: 'A página que você procurou não foi encontrada.',
  body: `<section class="section">
  <div class="container container--narrow not-found">
    <p class="eyebrow">Erro 404</p>
    <h1>Página não encontrada</h1>
    <p class="lead">O endereço pode ter mudado ou a página não existe mais. Veja alguns caminhos úteis:</p>
    <ul class="not-found__links">
      <li><a href="/">Página inicial</a></li>
      <li><a href="${c.url('faq')}">Dúvidas frequentes</a></li>
      <li><a href="${c.url('contato')}">Contato</a></li>
    </ul>
    <h2 class="not-found__areas">Áreas de atuação</h2>
    ${C.areaCards(c)}
  </div>
</section>`,
});
