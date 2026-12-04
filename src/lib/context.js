'use strict';

/** "09:00" -> "9h" | "18:30" -> "18h30" */
function formatTime(hhmm) {
  const [h, m] = hhmm.split(':');
  return `${Number(h)}h${m && m !== '00' ? m : ''}`;
}

/**
 * Monta o objeto de contexto usado por todos os templates a partir do site.config.js.
 */
function createContext(cfg) {
  const L = cfg.lawyer;
  const O = cfg.office;
  const A = O.address;

  // g('advogado', 'advogada') -> conforme o gênero configurado; neutro -> "advogado(a)"
  const g = (m, f, n) => {
    if (L.gender === 'f') return f;
    if (L.gender === 'm') return m;
    return n !== undefined ? n : `${m}(a)`;
  };

  const honorific = L.honorific === 'auto' ? g('Dr.', 'Dra.', 'Dr(a).') : L.honorific || '';
  const siteUrl = cfg.siteUrl.replace(/\/+$/, '');
  const kw = (cfg.seo.keyword || 'Advogado').trim();
  const kwFeminine = /a$/i.test(kw);

  const routes = { home: '/' };
  for (const [key, slug] of Object.entries(cfg.slugs)) routes[key] = `/${slug}/`;

  const addressOneLine = `${A.street}, ${A.district}, ${A.city} – ${A.state}, ${A.postalCode}`;
  const phoneDigits = O.phone.replace(/\D/g, '');

  const initials = L.name
    .replace(/[^\p{L}\s]/gu, ' ')
    .split(/\s+/)
    .filter((w) => w.length > 2 || /^[A-ZÀ-Ú]/.test(w))
    .filter(Boolean);
  const monogram = ((initials[0] || 'A')[0] + (initials.length > 1 ? initials[initials.length - 1][0] : '')).toUpperCase();

  const c = {
    cfg,
    siteUrl,
    g,
    kw,
    /** Concordância do termo de SEO: kwg('Previdenciário', 'Previdenciária') */
    kwg: (m, f) => (kwFeminine ? f : m),

    lawyer: {
      name: L.name,
      honorific,
      display: honorific ? `${honorific} ${L.name}` : L.name,
      oab: `OAB/${L.oabState} ${L.oabNumber}`,
      oabState: L.oabState,
      oabNumber: L.oabNumber,
      title: g('Advogado', 'Advogada', 'Advogado(a)'),
      photo: L.photo,
      education: L.education || [],
      practiceSince: L.practiceSince,
      monogram,
    },

    office: {
      name: O.name,
      phone: O.phone,
      phoneHref: `tel:+55${phoneDigits}`,
      phoneE164: `+55${phoneDigits}`,
      email: O.email,
      whatsappDisplay: O.whatsappDisplay,
      whatsappNumber: O.whatsappNumber,
      online: Boolean(O.online),
      regions: O.regions || [],
      hoursNote: O.hoursNote,
      geo: O.geo || {},
    },

    city: A.city,
    state: A.state,
    cityState: `${A.city} – ${A.state}`,

    address: {
      ...A,
      line1: `${A.street} – ${A.district}`,
      line2: `${A.city} – ${A.state} · CEP ${A.postalCode}`,
      oneLine: addressOneLine,
    },

    hours: O.hours.map((h) => ({
      ...h,
      time: `das ${formatTime(h.opens)} às ${formatTime(h.closes)}`,
      text: `${h.label}, das ${formatTime(h.opens)} às ${formatTime(h.closes)}`,
    })),

    social: Object.entries(cfg.social || {})
      .filter(([, url]) => url)
      .map(([network, url]) => ({ network, url })),

    routes,

    /** Caminho interno de uma página pela chave: c.url('trabalhista') -> "/advogado-trabalhista/" */
    url(key, hash) {
      const p = routes[key];
      if (!p) {
        if (c.lenient) return '#';
        throw new Error(`Rota desconhecida: "${key}"`);
      }
      return hash ? `${p}#${hash}` : p;
    },

    /** URL absoluta (canônicas, Open Graph, schema). */
    abs(path) {
      return siteUrl + path;
    },

    whatsappLink(message) {
      const text = message || 'Olá! Gostaria de falar com o escritório.';
      return `https://wa.me/${O.whatsappNumber}?text=${encodeURIComponent(text)}`;
    },

    mapEmbedUrl:
      O.googleMapsEmbed ||
      `https://www.google.com/maps?q=${encodeURIComponent(addressOneLine)}&output=embed`,
    mapsUrl:
      O.googleMapsUrl ||
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressOneLine)}`,

    year: new Date().getFullYear(),
    buildDate: new Date().toISOString().slice(0, 10),
    asset: { css: '', js: '' },
    posts: [],
  };

  return c;
}

module.exports = { createContext };
