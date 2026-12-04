'use strict';

const { esc, formatDate, stripTags } = require('./utils');
const { icon } = require('./icons');
const areas = require('../data/areas');

/* ---------- Marca ---------- */

function brand(c) {
  return `<a class="brand" href="/" aria-label="${esc(c.office.name)} – página inicial">
      <span class="brand__mark" aria-hidden="true">${esc(c.lawyer.monogram)}</span>
      <span class="brand__text">
        <span class="brand__name">${esc(c.lawyer.display)}</span>
        <span class="brand__meta">Advocacia · ${esc(c.lawyer.oab)}</span>
      </span>
    </a>`;
}

/* ---------- Cabeçalho ---------- */

function header(c, page) {
  const current = (key) => (page.navKey === key ? ' aria-current="page"' : '');
  const inAreas = areas.some((a) => a.key === page.navKey);
  const areaLinks = areas
    .map(
      (a) => `<li><a href="${c.url(a.key)}"${current(a.key)}>${icon(a.icon)}<span>${esc(a.nav)}</span></a></li>`
    )
    .join('');

  return `<header class="site-header">
  <div class="container site-header__inner">
    ${brand(c)}
    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menu">
      ${icon('menu', 'nav-toggle__open')}${icon('close', 'nav-toggle__close')}
    </button>
    <nav class="site-nav" id="site-nav" aria-label="Menu principal">
      <ul class="nav-list">
        <li class="nav-home"><a href="/"${current('home')}>Início</a></li>
        <li><a href="${c.url('sobre')}"${current('sobre')}>Sobre</a></li>
        <li class="has-sub">
          <button class="nav-sub-toggle${inAreas ? ' is-current' : ''}" type="button" aria-expanded="false" aria-controls="sub-areas">
            Áreas de atuação ${icon('chevronDown')}
          </button>
          <ul class="subnav" id="sub-areas">${areaLinks}</ul>
        </li>
        <li><a href="${c.url('faq')}"${current('faq')}>Dúvidas frequentes</a></li>
        <li><a href="${c.url('contato')}"${current('contato')}>Contato</a></li>
      </ul>
      <a class="btn btn--primary btn--small nav-cta" href="${c.url('contato')}">Fale com o escritório</a>
    </nav>
  </div>
</header>`;
}

/* ---------- NAP (nome, endereço, telefone) — sempre igual em todo o site ---------- */

function nap(c, { withName = true } = {}) {
  return `<address class="nap">
    ${withName ? `<strong class="nap__name">${esc(c.office.name)}</strong>` : ''}
    <span>${esc(c.address.line1)}</span>
    <span>${esc(c.address.line2)}</span>
    <a href="${c.office.phoneHref}">${esc(c.office.phone)}</a>
  </address>`;
}

function hoursText(c) {
  return c.hours.map((h) => `<span>${esc(h.text)}</span>`).join('');
}

/** Lista de informações de atendimento (ícone + texto). */
function contactList(c, { email = true } = {}) {
  return `<ul class="info-list">
    <li>${icon('pin')}<div><strong>Endereço</strong><span>${esc(c.address.line1)}</span><span>${esc(c.address.line2)}</span></div></li>
    <li>${icon('phone')}<div><strong>Telefone</strong><a href="${c.office.phoneHref}">${esc(c.office.phone)}</a></div></li>
    <li>${icon('whatsapp')}<div><strong>WhatsApp</strong><a href="${esc(c.whatsappLink())}" target="_blank" rel="noopener">${esc(c.office.whatsappDisplay)}</a></div></li>
    ${email ? `<li>${icon('mail')}<div><strong>E-mail</strong><a href="mailto:${esc(c.office.email)}">${esc(c.office.email)}</a></div></li>` : ''}
    <li>${icon('clock')}<div><strong>Horário de atendimento</strong>${hoursText(c)}${c.office.hoursNote ? `<span class="muted">${esc(c.office.hoursNote)}</span>` : ''}</div></li>
    ${c.office.online ? `<li>${icon('monitor')}<div><strong>Atendimento on-line</strong><span>Por videochamada, para clientes de qualquer cidade.</span></div></li>` : ''}
  </ul>`;
}

/* ---------- Mapa (carrega só com consentimento ou clique) ---------- */

function map(c) {
  return `<div class="map" data-map-src="${esc(c.mapEmbedUrl)}" data-map-title="Mapa com a localização do escritório ${esc(c.office.name)}">
    <div class="map__placeholder">
      ${icon('pin', 'map__icon')}
      <p class="map__address"><strong>${esc(c.office.name)}</strong><br>${esc(c.address.line1)}<br>${esc(c.address.line2)}</p>
      <button type="button" class="btn btn--outline btn--small" data-map-load>Carregar mapa</button>
      <a class="map__link" href="${esc(c.mapsUrl)}" target="_blank" rel="noopener">Abrir no Google Maps</a>
      <p class="map__note">O mapa é fornecido pelo Google e só é carregado com a sua autorização.</p>
    </div>
  </div>`;
}

/* ---------- Breadcrumbs ---------- */

function breadcrumbs(c, items) {
  const all = [{ name: 'Início', path: '/' }, ...items];
  const li = all
    .map((it, i) =>
      i === all.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${it.path}">${esc(it.name)}</a></li>`
    )
    .join('');
  return `<nav class="breadcrumbs" aria-label="Trilha de navegação"><ol>${li}</ol></nav>`;
}

function breadcrumbSchema(c, items, canonical) {
  const all = [{ name: 'Início', path: '/' }, ...items];
  return {
    '@type': 'BreadcrumbList',
    '@id': `${canonical}#breadcrumb`,
    itemListElement: all.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: it.name,
      item: c.abs(it.path),
    })),
  };
}

/* ---------- Topo das páginas internas ---------- */

function pageHero(c, { crumbs, eyebrow, title, lead, actions = '' }) {
  return `<section class="page-hero">
  <div class="container">
    ${breadcrumbs(c, crumbs)}
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${lead ? `<p class="lead">${lead}</p>` : ''}
    ${actions ? `<div class="page-hero__actions">${actions}</div>` : ''}
  </div>
</section>`;
}

/* ---------- Cards de áreas ---------- */

function areaCards(c, { headingLevel = 3, exclude = [] } = {}) {
  const h = `h${headingLevel}`;
  return `<div class="cards cards--4">${areas
    .filter((a) => !exclude.includes(a.key))
    .map(
      (a) => `<article class="card">
      <span class="card__icon">${icon(a.icon)}</span>
      <p class="card__audience">${esc(a.audience)}</p>
      <${h} class="card__title">${esc(a.name)}</${h}>
      <p class="card__text">${esc(a.summary)}</p>
      <a class="card__link link-arrow" href="${c.url(a.key)}">Saiba mais<span class="visually-hidden"> sobre ${esc(a.name)} – ${esc(a.audience.toLowerCase())}</span>${icon('arrowRight')}</a>
    </article>`
    )
    .join('')}</div>`;
}

/* ---------- Artigos ---------- */

const CATEGORY = {
  trabalhista: 'Direito Trabalhista',
  previdenciario: 'Direito Previdenciário',
  familia: 'Família e Cível',
};

function postCard(c, post, { headingLevel = 3 } = {}) {
  const h = `h${headingLevel}`;
  return `<article class="post-card" data-category="${post.category}">
    <p class="post-card__cat">${esc(CATEGORY[post.category])}</p>
    <${h} class="post-card__title"><a href="${post.path}">${esc(post.h1)}</a></${h}>
    <p class="post-card__excerpt">${esc(post.excerpt)}</p>
    <p class="post-card__meta"><time datetime="${post.dateModified}">Atualizado em ${formatDate(post.dateModified)}</time> · <span class="nowrap">${post.readingTime} min de leitura</span></p>
  </article>`;
}

function relatedPosts(c, posts, title = 'Leia também') {
  if (!posts.length) return '';
  return `<section class="related" aria-labelledby="leia-tambem">
    <h2 id="leia-tambem">${title}</h2>
    <div class="posts posts--related">${posts.map((p) => postCard(c, p)).join('')}</div>
  </section>`;
}

/* ---------- FAQ (acordeão nativo, sem JavaScript) ---------- */

function faqList(items) {
  return `<div class="faq">${items
    .map(
      (it) => `<details>
      <summary>${esc(it.q)}</summary>
      <div class="faq__answer">${it.a}</div>
    </details>`
    )
    .join('')}</div>`;
}

function faqSchema(items, canonical) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: items.map((it) => ({
      '@type': 'Question',
      name: it.q,
      acceptedAnswer: { '@type': 'Answer', text: stripTags(it.a) },
    })),
  };
}

/* ---------- Chamada neutra para contato ---------- */

function ctaBand(c, { title = 'Tire suas dúvidas com o escritório', text, whatsapp } = {}) {
  const body =
    text ||
    `Se você tem dúvidas sobre a sua situação, entre em contato para agendar um atendimento${c.office.online ? ' presencial ou on-line' : ''}. Cada caso é analisado individualmente.`;
  return `<section class="section section--tight" aria-label="Contato">
  <div class="container">
    <div class="cta-band">
      <div>
        <h2>${title}</h2>
        <p>${body}</p>
      </div>
      <div class="cta-band__actions">
        <a class="btn btn--light" href="${c.url('contato')}">Agende um atendimento</a>
        <a class="btn btn--ghost-light" href="${esc(c.whatsappLink(whatsapp))}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a>
      </div>
    </div>
  </div>
</section>`;
}

/* ---------- Barra lateral das páginas de conteúdo ---------- */

function sidebar(c, { currentArea, relatedArea, whatsapp } = {}) {
  const others = areas
    .map((a) => {
      const attr = a.key === currentArea ? ' aria-current="page"' : a.key === relatedArea ? ' class="is-related"' : '';
      return `<li><a href="${c.url(a.key)}"${attr}>${icon(a.icon)}<span>${esc(a.nav)}</span></a></li>`;
    })
    .join('');
  return `<aside class="sidebar" aria-label="Informações complementares">
    <div class="side-card side-card--navy">
      <p class="side-card__title">Fale com o escritório</p>
      <p>Para entender a sua situação, agende um atendimento${c.office.online ? ' presencial ou on-line' : ''}.</p>
      <a class="btn btn--light btn--block" href="${c.url('contato')}">Agende um atendimento</a>
      <a class="btn btn--ghost-light btn--block" href="${esc(c.whatsappLink(whatsapp))}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a>
      <p class="side-card__small">${icon('clock')}${c.hours.map((h) => esc(h.text)).join('<br>')}</p>
    </div>
    <div class="side-card">
      <p class="side-card__title side-card__title--dark">Áreas de atuação</p>
      <ul class="side-nav">${others}</ul>
    </div>
  </aside>`;
}

/* ---------- Sumário ---------- */

function toc(items, { title = 'Nesta página' } = {}) {
  if (items.length < 3) return '';
  return `<details class="toc" open>
    <summary>${title}</summary>
    <ol>${items.map((t) => `<li><a href="#${t.id}">${esc(t.text)}</a></li>`).join('')}</ol>
  </details>`;
}

/* ---------- Regiões atendidas ---------- */

function regions(c, { headingLevel = 2 } = {}) {
  if (!c.office.regions.length) return '';
  const h = `h${headingLevel}`;
  return `<div class="regions">
    <${h} class="regions__title">Regiões atendidas</${h}>
    <p>Atendimento presencial em ${esc(c.city)} e região, incluindo:</p>
    <ul class="chips">${c.office.regions.map((r) => `<li class="chip">${esc(r)}</li>`).join('')}</ul>
    ${c.office.online ? '<p class="muted">Também realizamos atendimento on-line, por videochamada, para clientes de outras cidades.</p>' : ''}
  </div>`;
}

/* ---------- Foto ---------- */

function photo(c, { cls = '', eager = false, alt } = {}) {
  const p = c.lawyer.photo;
  const text = alt ?? `Foto de ${c.lawyer.display}, ${c.lawyer.title.toLowerCase()} em ${c.city}`;
  return `<img class="${cls}" src="${p.src}" width="${p.width}" height="${p.height}" alt="${esc(text)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

/* ---------- Rodapé ---------- */

function footer(c) {
  const socialIcons = { instagram: 'instagram', linkedin: 'linkedin', facebook: 'facebook', googleBusinessProfile: 'pin' };
  const socialNames = { instagram: 'Instagram', linkedin: 'LinkedIn', facebook: 'Facebook', googleBusinessProfile: 'Google' };
  const social = c.social.length
    ? `<ul class="social">${c.social
        .map(
          (s) =>
            `<li><a href="${esc(s.url)}" target="_blank" rel="noopener" aria-label="${socialNames[s.network] || s.network}">${icon(socialIcons[s.network] || 'arrowRight')}</a></li>`
        )
        .join('')}</ul>`
    : '';

  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-about">
        ${brand(c)}
        <p>Advocacia trabalhista, previdenciária, cível e de família em ${esc(c.cityState)}${c.office.online ? ', com atendimento presencial e on-line' : ''}.</p>
        ${social}
      </div>
      <div>
        <p class="footer-title">Áreas de atuação</p>
        <ul class="footer-list">${areas.map((a) => `<li><a href="${c.url(a.key)}">${esc(a.nav)}</a></li>`).join('')}</ul>
      </div>
      <div>
        <p class="footer-title">Escritório</p>
        <ul class="footer-list">
          <li><a href="${c.url('sobre')}">Sobre</a></li>
          <li><a href="${c.url('faq')}">Dúvidas frequentes</a></li>
          <li><a href="${c.url('contato')}">Contato</a></li>
          <li><a href="${c.url('privacidade')}">Política de Privacidade</a></li>
        </ul>
      </div>
      <div>
        <p class="footer-title">Contato</p>
        ${nap(c)}
        <p class="footer-contact">
          <a href="${esc(c.whatsappLink())}" target="_blank" rel="noopener">WhatsApp: ${esc(c.office.whatsappDisplay)}</a><br>
          <a href="mailto:${esc(c.office.email)}">${esc(c.office.email)}</a>
        </p>
        <p class="footer-hours">${hoursText(c)}</p>
      </div>
    </div>
    <div class="footer-bottom">
      <p><strong>${esc(c.lawyer.display)}</strong> – ${esc(c.lawyer.title)} · ${esc(c.lawyer.oab)}</p>
      <p>As informações deste site têm caráter exclusivamente informativo e não substituem a análise individual de um advogado. Conteúdo elaborado em observância ao Código de Ética e Disciplina da OAB e ao Provimento nº 205/2021 do Conselho Federal da OAB.</p>
      <p>© ${c.year} ${esc(c.office.name)} · <a href="${c.url('privacidade')}">Política de Privacidade</a> · <button type="button" class="link-button" data-cookie-prefs>Preferências de cookies</button></p>
    </div>
  </div>
</footer>`;
}

/* ---------- Aviso de cookies ---------- */

function cookieBanner(c) {
  return `<div class="cookie-banner" id="cookie-banner" role="region" aria-label="Aviso de cookies" hidden>
  <p><strong>Privacidade.</strong> Este site usa apenas o armazenamento essencial. Com a sua autorização, carregamos também o mapa do Google${c.cfg.analytics.ga4 ? ' e estatísticas de visitas' : ''}. <a href="${c.url('privacidade')}">Saiba mais</a>.</p>
  <div class="cookie-banner__actions">
    <button type="button" class="btn btn--primary btn--small" data-consent="accepted">Aceitar</button>
    <button type="button" class="btn btn--outline btn--small" data-consent="rejected">Recusar</button>
  </div>
</div>`;
}

function whatsappFloat(c, message) {
  return `<a class="whatsapp-float" href="${esc(c.whatsappLink(message))}" target="_blank" rel="noopener" aria-label="Conversar com o escritório pelo WhatsApp" title="Conversar pelo WhatsApp">${icon('whatsapp')}</a>`;
}

module.exports = {
  CATEGORY,
  brand,
  header,
  footer,
  nap,
  contactList,
  map,
  breadcrumbs,
  breadcrumbSchema,
  pageHero,
  areaCards,
  postCard,
  relatedPosts,
  faqList,
  faqSchema,
  ctaBand,
  sidebar,
  toc,
  regions,
  photo,
  cookieBanner,
  whatsappFloat,
};
