'use strict';

const C = require('../lib/components');
const faqData = require('../data/faq');

module.exports = (c) => {
  const path = c.url('faq');
  const crumbs = [{ name: 'Dúvidas frequentes', path }];
  const canonical = c.abs(path);
  const groups = faqData(c);
  const all = groups.flatMap((g) => g.items);

  const body = `${C.pageHero(c, {
    crumbs,
    eyebrow: 'Dúvidas frequentes',
    title: 'Perguntas frequentes',
    lead: 'Respostas objetivas às dúvidas mais comuns sobre o atendimento e sobre cada área de atuação. Para questões específicas do seu caso, fale com o escritório.',
  })}
<section class="section">
  <div class="container container--narrow">
    <nav aria-label="Temas das perguntas"><ul class="chips chips--nav">${groups
      .map((g) => `<li><a class="chip chip--link" href="#${g.key}">${g.title}</a></li>`)
      .join('')}</ul></nav>
    ${groups
      .map(
        (g) => `<section class="faq-group" id="${g.key}" aria-labelledby="t-${g.key}">
      <h2 id="t-${g.key}">${g.title}</h2>
      ${C.faqList(g.items)}
    </section>`
      )
      .join('')}
  </div>
</section>
${C.ctaBand(c, { title: 'Não encontrou a sua dúvida?', text: 'Entre em contato com o escritório. A sua mensagem será respondida em horário de atendimento.' })}`;

  return {
    key: 'faq',
    path,
    navKey: 'faq',
    title: `Perguntas Frequentes | ${c.kw} em ${c.city}`,
    description: `Dúvidas sobre demissão, INSS, aposentadoria, divórcio, pensão e o atendimento do escritório em ${c.city}, respondidas de forma clara e objetiva.`,
    crumbs,
    body,
    schema: [C.breadcrumbSchema(c, crumbs, canonical), C.faqSchema(all, canonical)],
  };
};
