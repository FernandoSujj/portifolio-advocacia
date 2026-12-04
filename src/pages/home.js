'use strict';

const { esc } = require('../lib/utils');
const { icon } = require('../lib/icons');
const C = require('../lib/components');

module.exports = (c) => {
  const latest = c.posts.slice(0, 3);

  const body = `
<section class="hero">
  <div class="container hero__grid">
    <div class="hero__content">
      <p class="hero__name">${esc(c.lawyer.display)} <span aria-hidden="true">·</span> <span>${esc(c.lawyer.oab)}</span></p>
      <h1 class="hero__title">${esc(c.kw)} em ${esc(c.city)}<span> trabalhista, previdenciário e de família</span></h1>
      <p class="hero__lead">Orientação jurídica clara, atendimento próximo e acompanhamento responsável em cada etapa — para trabalhadores, empresas, segurados do INSS e famílias de ${esc(c.city)} e região.</p>
      <div class="hero__actions">
        <a class="btn btn--primary" href="${c.url('contato')}">Fale com o escritório</a>
        <a class="btn btn--outline" href="#areas">Conheça as áreas de atuação</a>
      </div>
    </div>
    <aside class="hero__card" aria-labelledby="hero-atendimento">
      <h2 class="hero__card-title" id="hero-atendimento">Atendimento</h2>
      <ul class="info-list">
        <li>${icon('clock')}<div>${c.hours.map((h) => `<span>${esc(h.text)}</span>`).join('')}${c.office.hoursNote ? `<span class="muted">${esc(c.office.hoursNote)}</span>` : ''}</div></li>
        <li>${icon('pin')}<div><span>${esc(c.address.line1)}</span><span>${esc(c.address.line2)}</span></div></li>
        ${c.office.online ? `<li>${icon('monitor')}<div><span>Atendimento on-line por videochamada</span></div></li>` : ''}
        <li>${icon('phone')}<div><a href="${c.office.phoneHref}">${esc(c.office.phone)}</a></div></li>
      </ul>
      <a class="btn btn--outline btn--block" href="${esc(c.whatsappLink())}" target="_blank" rel="noopener">${icon('whatsapp')}Conversar pelo WhatsApp</a>
    </aside>
  </div>
</section>

<section class="section" id="areas" aria-labelledby="areas-titulo">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Áreas de atuação</p>
      <h2 id="areas-titulo">Como o escritório pode ajudar</h2>
      <p class="lead">Atuação em três áreas do Direito, com atendimento individual e linguagem acessível — do primeiro contato ao encerramento do caso.</p>
    </div>
    ${C.areaCards(c)}
  </div>
</section>

<section class="section section--alt" aria-labelledby="sobre-titulo">
  <div class="container split">
    <div class="portrait">
      ${C.photo(c)}
    </div>
    <div>
      <p class="eyebrow">Sobre</p>
      <h2 id="sobre-titulo">${esc(c.lawyer.display)}</h2>
      <p class="muted-strong">${esc(c.lawyer.title)} · ${esc(c.lawyer.oab)}</p>
      <p>${c.g('Advogado inscrito', 'Advogada inscrita', 'Advogado(a) inscrito(a)')} na Ordem dos Advogados do Brasil, Seção ${esc(c.state)}, com atuação em Direito Trabalhista, Previdenciário, Cível e de Família em ${esc(c.city)} desde ${esc(c.lawyer.practiceSince)}.</p>
      <p>O escritório foi construído sobre uma ideia simples: o Direito precisa ser explicado de forma clara. Cada pessoa é ouvida com atenção, recebe informações honestas sobre a sua situação e acompanha de perto o andamento do seu caso.</p>
      <ul class="values-inline">
        <li>Ética e transparência</li>
        <li>Linguagem clara</li>
        <li>Atendimento próximo</li>
        <li>Sigilo profissional</li>
      </ul>
      <a class="link-arrow" href="${c.url('sobre')}">Conheça a trajetória e os valores do escritório${icon('arrowRight')}</a>
    </div>
  </div>
</section>

<section class="section" aria-labelledby="atendimento-titulo">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Atendimento</p>
      <h2 id="atendimento-titulo">Como funciona o atendimento</h2>
      <p class="lead">Um processo simples, para que você entenda a sua situação antes de tomar qualquer decisão.</p>
    </div>
    <ol class="steps">
      <li class="step">
        <span class="step__num" aria-hidden="true">01</span>
        <h3 class="step__title">Contato</h3>
        <p>Você entra em contato por telefone, WhatsApp ou pelo formulário e conta, em poucas palavras, o que está acontecendo. Agendamos um horário${c.office.online ? ', presencial ou on-line' : ''}.</p>
      </li>
      <li class="step">
        <span class="step__num" aria-hidden="true">02</span>
        <h3 class="step__title">Análise do caso</h3>
        <p>No atendimento, ouvimos o seu relato com atenção e analisamos os documentos disponíveis. Tudo o que você compartilha é protegido pelo sigilo profissional.</p>
      </li>
      <li class="step">
        <span class="step__num" aria-hidden="true">03</span>
        <h3 class="step__title">Orientação</h3>
        <p>Você recebe uma explicação clara sobre os caminhos possíveis, os prazos e os riscos envolvidos, para decidir com segurança como prosseguir.</p>
      </li>
    </ol>
    <p class="steps__note">${icon('info')}Honorários são combinados com transparência e formalizados em contrato antes de qualquer providência.</p>
  </div>
</section>

${latest.length ? `<section class="section section--alt" aria-labelledby="artigos-titulo">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Artigos</p>
      <h2 id="artigos-titulo">Conteúdo para entender seus direitos</h2>
    </div>
    <div class="posts">${latest.map((p) => C.postCard(c, p)).join('')}</div>
  </div>
</section>` : ''}

<section class="section" id="contato" aria-labelledby="contato-titulo">
  <div class="container">
    <div class="section__head">
      <p class="eyebrow">Contato</p>
      <h2 id="contato-titulo">Fale com o escritório</h2>
      <p class="lead">Para tirar dúvidas ou agendar um atendimento, utilize o canal de sua preferência.</p>
    </div>
    <div class="contact-grid">
      <div class="contact-card">
        ${C.contactList(c)}
        <div class="contact-card__actions">
          <a class="btn btn--primary" href="${c.url('contato')}">Agende um atendimento</a>
          <a class="btn btn--outline" href="${esc(c.whatsappLink())}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a>
        </div>
      </div>
      ${C.map(c)}
    </div>
    ${C.regions(c, { headingLevel: 3 })}
  </div>
</section>`;

  return {
    key: 'home',
    path: '/',
    navKey: 'home',
    title: `${c.kw} em ${c.city} – Trabalhista, INSS e Família`,
    description: `Escritório de advocacia em ${c.cityState}: Direito Trabalhista, Previdenciário (INSS), Cível e de Família. Atendimento ${c.office.online ? 'presencial e on-line' : 'com hora marcada'}.`,
    ogTitle: `${c.lawyer.display} – ${c.kw} em ${c.city}`,
    body,
  };
};
