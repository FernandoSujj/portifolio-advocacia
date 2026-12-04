'use strict';

const { esc } = require('../lib/utils');
const { icon } = require('../lib/icons');
const C = require('../lib/components');

module.exports = (c) => {
  const path = c.url('sobre');
  const crumbs = [{ name: 'Sobre', path }];
  const g = c.g;

  const values = [
    ['scale', 'Ética e transparência', 'Informações honestas sobre cada caso, inclusive sobre riscos e limites. Nenhuma promessa de resultado.'],
    ['chat', 'Linguagem clara', 'Explicar o Direito sem juridiquês, para que cada pessoa entenda a própria situação e participe das decisões.'],
    ['user', 'Atendimento próximo', 'Cada cliente sabe com quem está falando e é informado sobre o andamento do seu caso.'],
    ['lock', 'Sigilo e respeito', 'Tudo o que é compartilhado no atendimento é tratado com confidencialidade, como determina o Código de Ética da OAB.'],
    ['book', 'Atualização constante', 'Acompanhamento contínuo das mudanças na legislação e na jurisprudência das áreas de atuação.'],
  ];

  const body = `${C.pageHero(c, {
    crumbs,
    eyebrow: 'Sobre o escritório',
    title: `Sobre ${esc(c.lawyer.display)}`,
    lead: `${esc(c.lawyer.title)} em ${esc(c.city)}, com atuação em Direito Trabalhista, Previdenciário, Cível e de Família. Conheça a trajetória, a formação e os valores que orientam o trabalho do escritório.`,
  })}

<section class="section">
  <div class="container split split--top">
    <div class="portrait portrait--sticky">
      ${C.photo(c, { eager: true })}
    </div>
    <div class="prose">
      <h2 id="trajetoria">Trajetória</h2>
      <p>${esc(c.lawyer.display)} é ${g('advogado inscrito', 'advogada inscrita', 'advogado(a) inscrito(a)')} na Ordem dos Advogados do Brasil, Seção ${esc(c.state)}, sob o nº ${esc(c.lawyer.oabNumber)}, e atua em ${esc(c.city)} desde ${esc(c.lawyer.practiceSince)}.</p>
      <p>[Escreva aqui, em dois ou três parágrafos, a trajetória profissional: como começou na advocacia, experiências relevantes (escritórios, órgãos públicos, assessorias), por que escolheu as áreas trabalhista, previdenciária e de família, e o que motiva o trabalho. Prefira fatos e linguagem simples — sem superlativos, números de casos ou resultados obtidos.]</p>
      <p>Ao longo da carreira, a atuação se concentrou em temas que afetam diretamente a vida das pessoas: o trabalho, a aposentadoria e a família. Por isso, o escritório dá especial atenção à escuta e à explicação clara de cada etapa — porque decisões importantes merecem ser tomadas com informação.</p>

      <h2 id="formacao">Formação</h2>
      <ul class="checklist">${c.lawyer.education.map((e) => `<li>${esc(e)}</li>`).join('')}</ul>

      <h2 id="registro">Registro profissional</h2>
      <div class="credential">
        <span class="credential__icon">${icon('scale')}</span>
        <div>
          <p class="credential__name">${esc(c.lawyer.display)}</p>
          <p class="credential__oab">${esc(c.lawyer.oab)}</p>
          <p class="muted">A inscrição pode ser consultada no <a href="https://cna.oab.org.br/" target="_blank" rel="noopener">Cadastro Nacional dos Advogados (CNA)</a>, mantido pelo Conselho Federal da OAB.</p>
        </div>
      </div>

      <h2 id="como-trabalhamos">Como o escritório trabalha</h2>
      <p>O escritório tem estrutura enxuta, o que permite atendimento pessoal: quem atende é quem conduz o caso. O trabalho segue alguns princípios simples:</p>
      <ul>
        <li><strong>ouvir antes de orientar</strong> — cada situação tem particularidades que fazem diferença;</li>
        <li><strong>explicar riscos e prazos</strong> com honestidade, inclusive quando o melhor caminho é não litigar;</li>
        <li><strong>combinar honorários com transparência</strong>, por escrito, antes de qualquer providência;</li>
        <li><strong>manter o cliente informado</strong> sobre o andamento do caso, em linguagem acessível.</li>
      </ul>
    </div>
  </div>
</section>

<section class="section section--alt" aria-labelledby="valores">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Valores</p>
      <h2 id="valores">Valores do escritório</h2>
    </div>
    <ul class="values-grid">
      ${values
        .map(
          ([ic, t, d]) => `<li class="value">
        <span class="value__icon">${icon(ic)}</span>
        <h3 class="value__title">${t}</h3>
        <p>${d}</p>
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="section" aria-labelledby="areas-sobre">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Áreas de atuação</p>
      <h2 id="areas-sobre">Em que o escritório atua</h2>
    </div>
    ${C.areaCards(c)}
  </div>
</section>

${C.ctaBand(c, { title: 'Fale com o escritório' })}`;

  return {
    key: 'sobre',
    path,
    navKey: 'sobre',
    title: `Sobre ${c.lawyer.display} – ${c.kw} em ${c.city}`,
    description: `Conheça a trajetória, a formação e os valores de ${c.lawyer.display}, ${c.lawyer.title.toLowerCase()} em ${c.city} inscrito(a) na ${c.lawyer.oab}.`.replace(
      'inscrito(a)',
      c.g('inscrito', 'inscrita', 'inscrito(a)')
    ),
    crumbs,
    webPageType: 'AboutPage',
    body,
    schema: [C.breadcrumbSchema(c, crumbs, c.abs(path))],
  };
};
