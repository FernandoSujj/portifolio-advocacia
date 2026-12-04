'use strict';

const { esc, formatDate, withHeadingIds, wordCount } = require('./utils');
const { icon } = require('./icons');
const C = require('./components');
const areas = require('../data/areas');
const faqData = require('../data/faq');

/**
 * Página de área de atuação: topo, conteúdo longo com sumário, FAQ da área,
 * "Leia também", barra lateral de contato e dados estruturados (Service, FAQPage, Breadcrumb).
 */
function areaPage(c, def) {
  const area = areas.find((a) => a.key === def.key);
  const path = c.url(def.key);
  const canonical = c.abs(path);
  const crumbs = [{ name: def.crumb, path }];

  const group = faqData(c).find((g) => g.key === def.faqKey);
  const faqItems = group.items.slice(0, def.faqCount || 4);

  const cross = def.crossLink
    ? `<aside class="cross-link">
        <span class="cross-link__icon">${icon(areas.find((a) => a.key === def.crossLink.key).icon)}</span>
        <div>
          <p class="cross-link__title">${def.crossLink.title}</p>
          <p>${def.crossLink.text} <a href="${c.url(def.crossLink.key)}">${def.crossLink.label}</a>.</p>
        </div>
      </aside>`
    : '';

  const inner = `${def.content}
    ${cross}
    <h2 id="perguntas-frequentes">Perguntas frequentes sobre ${def.faqTitle}</h2>
    ${C.faqList(faqItems)}
    <p class="faq-more"><a class="link-arrow" href="${c.url('faq', def.faqKey)}">Ver todas as perguntas frequentes${icon('arrowRight')}</a></p>`;

  const { html, toc } = withHeadingIds(inner);
  const related = c.posts.filter((p) => def.relatedCategories.includes(p.category));

  const body = `${C.pageHero(c, {
    crumbs,
    eyebrow: esc(area.audience),
    title: def.h1,
    lead: def.lead,
    actions: `<a class="btn btn--primary" href="${c.url('contato')}">Fale com o escritório</a>
      <a class="btn btn--outline" href="${esc(c.whatsappLink(area.whatsapp))}" target="_blank" rel="noopener">${icon('whatsapp')}Conversar pelo WhatsApp</a>`,
  })}
<div class="section section--content">
  <div class="container layout">
    <article class="prose">
      ${C.toc(toc)}
      ${html}
    </article>
    ${C.sidebar(c, { currentArea: def.key, whatsapp: area.whatsapp })}
  </div>
</div>
${related.length ? `<div class="section section--alt section--tight"><div class="container">${C.relatedPosts(c, related)}</div></div>` : ''}
${C.ctaBand(c, { whatsapp: area.whatsapp })}`;

  return {
    key: def.key,
    path,
    navKey: def.key,
    title: def.title,
    description: def.description,
    crumbs,
    whatsapp: area.whatsapp,
    minWords: 600,
    body,
    schema: [
      C.breadcrumbSchema(c, crumbs, canonical),
      {
        '@type': 'Service',
        '@id': `${canonical}#servico`,
        name: def.service.name,
        serviceType: def.service.type,
        description: def.description,
        url: canonical,
        provider: { '@id': c.abs('/#escritorio') },
        areaServed: { '@type': 'City', name: c.city },
        audience: def.service.audience ? { '@type': 'Audience', audienceType: def.service.audience } : undefined,
      },
      C.faqSchema(faqItems, canonical),
    ],
  };
}

/** Página de artigo do blog. */
function postPage(c, post) {
  const canonical = c.abs(post.path);
  const crumbs = [{ name: post.crumb || post.h1, path: post.path }];
  const area = areas.find((a) => a.key === post.area);

  const inner = `${post.content}
    <h2 id="perguntas-frequentes">Perguntas frequentes</h2>
    ${C.faqList(post.faq)}`;
  const { html, toc } = withHeadingIds(inner);

  const others = c.posts.filter((p) => p.key !== post.key).slice(0, 3);

  const body = `<section class="page-hero page-hero--article">
  <div class="container">
    ${C.breadcrumbs(c, crumbs)}
    <p class="eyebrow">${esc(C.CATEGORY[post.category])}</p>
    <h1>${esc(post.h1)}</h1>
    <div class="article-meta">
      ${C.photo(c, { cls: 'article-meta__photo', alt: '' })}
      <div>
        <p class="article-meta__author">Por <a href="${c.url('sobre')}">${esc(c.lawyer.display)}</a> · ${esc(c.lawyer.title)} · ${esc(c.lawyer.oab)}</p>
        <p class="article-meta__dates">Publicado em <time datetime="${post.datePublished}">${formatDate(post.datePublished)}</time> · Atualizado em <time datetime="${post.dateModified}">${formatDate(post.dateModified)}</time> · ${post.readingTime} min de leitura</p>
      </div>
    </div>
  </div>
</section>
<div class="section section--content">
  <div class="container layout">
    <article class="prose">
      <div class="article-intro">${post.intro}</div>
      ${C.toc(toc, { title: 'Sumário' })}
      ${html}
      <aside class="callout callout--cta">
        <p class="callout__title">${icon('chat')}Tem dúvidas sobre a sua situação?</p>
        <p>Cada caso tem particularidades que só aparecem na análise dos documentos. Se quiser orientação individual, <a href="${c.url('contato')}">fale com o escritório</a> ou conheça a atuação em <a href="${c.url(post.area)}">${esc(area.name)}${post.area === 'trabalhista' ? ' para trabalhadores' : ''}</a>.</p>
      </aside>
      <p class="disclaimer">Este artigo tem caráter informativo e reflete a legislação vigente na data da última atualização. Ele não substitui a análise individual do seu caso por um advogado.</p>
      <div class="author-box">
        ${C.photo(c, { cls: 'author-box__photo', alt: `Foto de ${c.lawyer.display}` })}
        <div>
          <p class="author-box__label">Sobre ${c.g('o autor', 'a autora', 'o(a) autor(a)')}</p>
          <p class="author-box__name">${esc(c.lawyer.display)}</p>
          <p class="author-box__meta">${esc(c.lawyer.title)} · ${esc(c.lawyer.oab)}</p>
          <p>${c.g('Advogado', 'Advogada', 'Advogado(a)')} em ${esc(c.city)}, com atuação em Direito Trabalhista, Previdenciário, Cível e de Família. <a href="${c.url('sobre')}">Conheça a trajetória</a>.</p>
        </div>
      </div>
    </article>
    ${C.sidebar(c, { relatedArea: post.area, whatsapp: area.whatsapp })}
  </div>
</div>
${others.length ? `<div class="section section--alt section--tight"><div class="container">${C.relatedPosts(c, others, 'Outros artigos')}</div></div>` : ''}`;

  return {
    key: post.key,
    path: post.path,
    navKey: '',
    title: post.title,
    description: post.description,
    crumbs,
    whatsapp: area.whatsapp,
    dateModified: post.dateModified,
    article: {
      published: `${post.datePublished}T09:00:00-03:00`,
      modified: `${post.dateModified}T09:00:00-03:00`,
      section: C.CATEGORY[post.category],
    },
    body,
    schema: [
      C.breadcrumbSchema(c, crumbs, canonical),
      {
        '@type': 'BlogPosting',
        '@id': `${canonical}#artigo`,
        headline: post.h1,
        description: post.description,
        image: c.abs(c.cfg.seo.ogImage),
        datePublished: `${post.datePublished}T09:00:00-03:00`,
        dateModified: `${post.dateModified}T09:00:00-03:00`,
        author: {
          '@type': 'Person',
          '@id': c.abs('/#advogado'),
          name: c.lawyer.name,
          url: c.abs(c.url('sobre')),
        },
        publisher: { '@id': c.abs('/#escritorio') },
        mainEntityOfPage: { '@id': `${canonical}#webpage` },
        articleSection: C.CATEGORY[post.category],
        inLanguage: 'pt-BR',
        wordCount: wordCount(post.intro + post.content),
      },
      C.faqSchema(post.faq, canonical),
    ],
  };
}

module.exports = { areaPage, postPage };
