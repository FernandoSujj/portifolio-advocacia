'use strict';

const { esc, jsonLd, compact } = require('./utils');
const { header, footer, cookieBanner, whatsappFloat } = require('./components');

/** Nós de schema.org presentes em todas as páginas: escritório, advogado(a) e site. */
function baseGraph(c) {
  const A = c.address;
  const geo = c.office.geo;
  const officeId = c.abs('/#escritorio');
  const personId = c.abs('/#advogado');

  const office = {
    '@type': 'LegalService',
    '@id': officeId,
    name: c.office.name,
    url: c.abs('/'),
    image: c.abs(c.cfg.seo.ogImage),
    logo: c.abs('/img/icon-512.png'),
    telephone: c.office.phoneE164,
    email: c.office.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${A.street}, ${A.district}`,
      addressLocality: A.city,
      addressRegion: A.state,
      postalCode: A.postalCode,
      addressCountry: 'BR',
    },
    geo:
      geo.latitude && geo.longitude
        ? { '@type': 'GeoCoordinates', latitude: Number(geo.latitude), longitude: Number(geo.longitude) }
        : undefined,
    hasMap: c.mapsUrl,
    openingHoursSpecification: c.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: h.days,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [
      { '@type': 'City', name: A.city },
      ...c.office.regions.map((r) => ({ '@type': 'Place', name: r })),
    ],
    knowsAbout: ['Direito do Trabalho', 'Direito Previdenciário', 'Direito de Família', 'Direito Civil', 'Contratos'],
    founder: { '@id': personId },
    employee: { '@id': personId },
    sameAs: c.social.map((s) => s.url),
  };

  const person = {
    '@type': 'Person',
    '@id': personId,
    name: c.lawyer.name,
    honorificPrefix: c.lawyer.honorific,
    jobTitle: c.lawyer.title,
    url: c.abs(c.url('sobre')),
    image: c.abs(c.lawyer.photo.src),
    worksFor: { '@id': officeId },
    identifier: { '@type': 'PropertyValue', propertyID: `OAB/${c.lawyer.oabState}`, value: c.lawyer.oabNumber },
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Inscrição na Ordem dos Advogados do Brasil',
      name: c.lawyer.oab,
      recognizedBy: { '@type': 'Organization', name: `Ordem dos Advogados do Brasil – Seção ${c.lawyer.oabState}` },
    },
    knowsAbout: ['Direito do Trabalho', 'Direito Previdenciário', 'Direito de Família', 'Direito Civil'],
    sameAs: c.social.filter((s) => s.network === 'linkedin').map((s) => s.url),
  };

  const website = {
    '@type': 'WebSite',
    '@id': c.abs('/#website'),
    url: c.abs('/'),
    name: c.office.name,
    inLanguage: 'pt-BR',
    publisher: { '@id': officeId },
  };

  return [office, person, website];
}

function renderDocument(c, page) {
  const canonical = c.abs(page.path);
  const ogImage = c.abs(c.cfg.seo.ogImage);
  const ga = c.cfg.analytics.ga4;

  const webPage = {
    '@type': page.webPageType || 'WebPage',
    '@id': `${canonical}#webpage`,
    url: canonical,
    name: page.title,
    description: page.description,
    inLanguage: 'pt-BR',
    isPartOf: { '@id': c.abs('/#website') },
    about: { '@id': c.abs('/#escritorio') },
    breadcrumb: page.crumbs ? { '@id': `${canonical}#breadcrumb` } : undefined,
    dateModified: page.dateModified,
  };

  const graph = page.noindex ? [] : compact([...baseGraph(c), webPage, ...(page.schema || [])]);

  const articleMeta = page.article
    ? `
<meta property="article:published_time" content="${page.article.published}">
<meta property="article:modified_time" content="${page.article.modified}">
<meta property="article:section" content="${esc(page.article.section)}">
<meta name="author" content="${esc(c.lawyer.display)}">`
    : '';

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
${page.noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${canonical}">\n<meta name="robots" content="index, follow, max-image-preview:large">`}
<link rel="preload" href="/fonts/lora-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/css/style.css?v=${c.asset.css}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta name="theme-color" content="#0F2340">
<meta property="og:locale" content="pt_BR">
<meta property="og:type" content="${page.article ? 'article' : 'website'}">
<meta property="og:site_name" content="${esc(c.office.name)}">
<meta property="og:title" content="${esc(page.ogTitle || page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(`${c.lawyer.display} – ${c.lawyer.title} em ${c.city}`)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.ogTitle || page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${ogImage}">${articleMeta}
${graph.length ? `<script type="application/ld+json">${jsonLd({ '@context': 'https://schema.org', '@graph': graph })}</script>` : ''}
</head>
<body${page.bodyClass ? ` class="${page.bodyClass}"` : ''}${ga ? ` data-ga="${esc(ga)}"` : ''}>
<a class="skip-link" href="#conteudo">Pular para o conteúdo</a>
${header(c, page)}
<main id="conteudo" tabindex="-1">
${page.body}
</main>
${footer(c)}
${whatsappFloat(c, page.whatsapp)}
${cookieBanner(c)}
<script src="/js/main.js?v=${c.asset.js}" defer></script>
</body>
</html>
`;
}

module.exports = { renderDocument };
