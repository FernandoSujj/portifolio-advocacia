'use strict';

const MONTHS = [
  'janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho',
  'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro',
];

/** Escapa texto para uso em HTML (conteúdo e atributos). */
function esc(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** "Direito à Pensão" -> "direito-a-pensao" */
function slugify(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/<[^>]+>/g, '')
    .replace(/&[a-z]+;/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/** "2026-11-05" -> "5 de novembro de 2026" */
function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} de ${MONTHS[m - 1]} de ${y}`;
}

/** Remove tags e normaliza espaços. */
function stripTags(html) {
  return String(html)
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function wordCount(html) {
  const text = stripTags(html);
  return text ? text.split(' ').length : 0;
}

function readingTime(html) {
  return Math.max(1, Math.round(wordCount(html) / 200));
}

/**
 * Garante id em todos os <h2> do conteúdo e devolve o sumário.
 * @returns {{ html: string, toc: {id: string, text: string}[] }}
 */
function withHeadingIds(html) {
  const toc = [];
  const used = new Set();
  const out = html.replace(/<h2(\s[^>]*)?>([\s\S]*?)<\/h2>/g, (match, attrs = '', inner) => {
    const text = stripTags(inner);
    let id = (attrs.match(/\sid="([^"]+)"/) || [])[1];
    if (!id) {
      id = slugify(text) || 'secao';
      let n = 2;
      while (used.has(id)) id = `${slugify(text)}-${n++}`;
      attrs = `${attrs} id="${id}"`;
    }
    used.add(id);
    toc.push({ id, text });
    return `<h2${attrs}>${inner}</h2>`;
  });
  return { html: out, toc };
}

/** Serializa JSON-LD de forma segura para <script>. */
function jsonLd(data) {
  return JSON.stringify(data, null, 0).replace(/</g, '\\u003c');
}

/** Remove chaves vazias ('' | null | undefined | []) de um objeto, recursivamente. */
function compact(value) {
  if (Array.isArray(value)) {
    return value.map(compact).filter((v) => v !== undefined);
  }
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      const cv = compact(v);
      if (cv === undefined || cv === '' || cv === null) continue;
      if (Array.isArray(cv) && cv.length === 0) continue;
      out[k] = cv;
    }
    return out;
  }
  return value;
}

module.exports = {
  esc,
  slugify,
  formatDate,
  stripTags,
  wordCount,
  readingTime,
  withHeadingIds,
  jsonLd,
  compact,
};
