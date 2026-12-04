#!/usr/bin/env node
/**
 * Gerador do site estático — sem dependências externas.
 *
 *   node build.js            gera dist/ e mostra o relatório de SEO, links e ética
 *   node build.js --serve    gera, serve em http://localhost:4321 e regenera ao salvar
 *   node build.js --strict   falha (exit 1) se houver avisos — útil antes de publicar
 */
'use strict';

const fs = require('fs');
const path = require('path');
const http = require('http');
const crypto = require('crypto');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');
const STATIC = path.join(ROOT, 'static');
const DIST = path.join(ROOT, 'dist');
const CONFIG = path.join(ROOT, 'site.config.js');

// Ordem das páginas (os artigos são lidos automaticamente de src/posts).
const PAGES = ['home', 'sobre', 'trabalhista', 'empresas', 'previdenciario', 'familia', 'faq', 'contato', 'privacidade', '404'];

const args = process.argv.slice(2);
const flag = (name) => args.includes(`--${name}`);
const opt = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

/* ------------------------------------------------------------------ */

function hashFile(file) {
  return crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
}

function write(file, content) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
}

function cleanDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
  for (const entry of fs.readdirSync(dir)) fs.rmSync(path.join(dir, entry), { recursive: true, force: true });
}

/** Minificação conservadora: remove indentação e linhas vazias. */
function minifyHtml(html) {
  return html
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .join('\n');
}

function faviconSvg(monogram) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#0F2340"/><rect x="5.5" y="5.5" width="53" height="53" rx="6" fill="none" stroke="#C9A96E" stroke-width="1.5"/><text x="32" y="41.5" text-anchor="middle" font-family="Georgia,'Times New Roman',serif" font-size="25" font-weight="600" letter-spacing="1" fill="#F4EEE2">${monogram}</text></svg>\n`;
}

/* ------------------------------------------------------------------ */

function build() {
  const t0 = Date.now();
  for (const key of Object.keys(require.cache)) {
    if (key.startsWith(SRC) || key === CONFIG) delete require.cache[key];
  }

  const config = require(CONFIG);
  const { createContext } = require('./src/lib/context');
  const { renderDocument } = require('./src/lib/layout');
  const { postPage } = require('./src/lib/templates');
  const { readingTime } = require('./src/lib/utils');

  const c = createContext(config);

  // 1) Artigos: primeira passada só para registrar as rotas (links entre artigos).
  const postDir = path.join(SRC, 'posts');
  const postFiles = fs.readdirSync(postDir).filter((f) => f.endsWith('.js')).map((f) => path.join(postDir, f));
  c.lenient = true;
  for (const file of postFiles) {
    const { key, slug } = require(file)(c);
    c.routes[key] = `${c.routes.blog}${slug}/`;
  }
  c.lenient = false;
  c.posts = postFiles
    .map((file) => {
      const post = require(file)(c);
      post.path = c.routes[post.key];
      post.readingTime = readingTime(post.intro + post.content);
      return post;
    })
    .sort((a, b) => b.datePublished.localeCompare(a.datePublished));

  // 2) Arquivos estáticos e versão dos assets (cache-busting).
  cleanDir(DIST);
  fs.cpSync(STATIC, DIST, { recursive: true });
  c.asset.css = hashFile(path.join(STATIC, 'css', 'style.css'));
  c.asset.js = hashFile(path.join(STATIC, 'js', 'main.js'));
  write(path.join(DIST, 'favicon.svg'), faviconSvg(c.lawyer.monogram));

  // 3) Páginas.
  const pages = PAGES.map((name) => require(path.join(SRC, 'pages', name))(c));
  for (const post of c.posts) pages.push(postPage(c, post));

  const outputs = pages.map((page) => {
    const html = minifyHtml(renderDocument(c, page));
    const rel = page.output || path.posix.join(page.path.replace(/^\//, ''), 'index.html');
    write(path.join(DIST, rel), html);
    return { page, html, rel };
  });

  // 4) sitemap.xml, robots.txt e manifest.
  const latestPost = c.posts.reduce((d, p) => (p.dateModified > d ? p.dateModified : d), '');
  const urls = outputs
    .filter(({ page }) => !page.noindex)
    .map(({ page }) => {
      const lastmod = page.dateModified || (page.key === 'home' && latestPost) || c.buildDate;
      return `  <url><loc>${c.abs(page.path)}</loc><lastmod>${lastmod}</lastmod></url>`;
    });
  write(
    path.join(DIST, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`
  );
  write(path.join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${c.abs('/sitemap.xml')}\n`);
  write(
    path.join(DIST, 'site.webmanifest'),
    JSON.stringify(
      {
        name: c.office.name,
        short_name: c.lawyer.name.replace(/[[\]]/g, ''),
        lang: 'pt-BR',
        start_url: '/',
        display: 'browser',
        background_color: '#FBFAF7',
        theme_color: '#0F2340',
        icons: [
          { src: '/img/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/img/icon-512.png', sizes: '512x512', type: 'image/png' },
        ],
      },
      null,
      2
    )
  );

  const report = lint(c, outputs);
  return { c, outputs, report, ms: Date.now() - t0 };
}

/* ------------------------------------------------------------------ */
/*  Verificações: SEO, acessibilidade básica, links e regras da OAB    */
/* ------------------------------------------------------------------ */

const ETHICS = [
  [/\bgarant(?:imos|ido|ida|idos|idas|o)\b/i, 'promessa de resultado ("garantimos/garantido")'],
  [/garantia de (?:êxito|sucesso|resultado|vitória)/i, 'promessa de resultado'],
  [/100\s?% de (?:sucesso|êxito|aprovação)/i, 'promessa de resultado (100%)'],
  [/\bganh(?:e|ar|amos) (?:a|sua) (?:causa|ação)\b/i, 'promessa de resultado ("ganhe sua causa")'],
  [/causas? ganhas?|casos? ganhos?/i, 'divulgação de resultados'],
  [/\baproveite\b|\boferta\b|não perca|promoç|% de desconto|desconto especial|com desconto/i, 'linguagem comercial'],
  [/consulta (?:gratuita|grátis)|atendimento (?:gratuito|grátis)|\bgrátis\b/i, 'oferta de gratuidade'],
  [/R\$\s?\d/i, 'valores ou preços'],
  [/\b(?:o|a) melhor (?:advogad|escritório)|melhores advogad/i, 'autopromoção ou comparação'],
  [/\bespecialista\b/i, '"especialista" (use só com título de especialização)'],
  [/depoimentos?\b/i, 'depoimentos de clientes'],
];

function lint(c, outputs) {
  const { stripTags, wordCount } = require('./src/lib/utils');
  const warnings = [];
  const placeholders = new Set();
  const words = [];
  const byRel = new Map(outputs.map((o) => [o.rel, o.html]));
  const titles = new Map();
  const descs = new Map();

  const resolve = (urlPath) => {
    let rel = urlPath.replace(/^\//, '');
    if (rel === '' || rel.endsWith('/')) rel += 'index.html';
    return rel;
  };

  for (const { page, html, rel } of outputs) {
    const where = `/${rel.replace(/index\.html$/, '')}`;
    const t = page.title;
    const d = page.description;

    if (!page.noindex) {
      if (t.length > 60) warnings.push(`${where} – título com ${t.length} caracteres (recomendado até 60)`);
      if (d.length > 155) warnings.push(`${where} – meta description com ${d.length} caracteres (recomendado até 155)`);
      if (d.length < 70) warnings.push(`${where} – meta description curta (${d.length} caracteres)`);
      if (titles.has(t)) warnings.push(`${where} – título repetido em ${titles.get(t)}`);
      if (descs.has(d)) warnings.push(`${where} – description repetida em ${descs.get(d)}`);
      titles.set(t, where);
      descs.set(d, where);
    }

    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) warnings.push(`${where} – ${h1} elementos <h1> (deve haver exatamente 1)`);

    for (const img of html.match(/<img\b[^>]*>/g) || []) {
      if (!/\balt=/.test(img)) warnings.push(`${where} – imagem sem atributo alt: ${img.slice(0, 80)}`);
      if (!/\bwidth=/.test(img) || !/\bheight=/.test(img)) warnings.push(`${where} – imagem sem width/height`);
    }

    // Links internos e âncoras
    for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
      if (/^(https?:|mailto:|tel:)/.test(href)) continue;
      const [p, hash] = href.split('#');
      const targetRel = p ? resolve(p.split('?')[0]) : rel;
      const target = byRel.get(targetRel);
      if (p && !target && !fs.existsSync(path.join(DIST, targetRel))) {
        warnings.push(`${where} – link quebrado: ${href}`);
        continue;
      }
      if (hash && target && !new RegExp(`id="${hash}"`).test(target)) {
        warnings.push(`${where} – âncora inexistente: ${href}`);
      }
    }

    const main = (html.match(/<main[\s\S]*?<\/main>/) || [html])[0];
    const text = stripTags(html.replace(/<head[\s\S]*?<\/head>/, ''));
    for (const [re, label] of ETHICS) {
      const m = text.match(re);
      if (m) {
        const i = m.index;
        warnings.push(`${where} – revisar (${label}): "…${text.slice(Math.max(0, i - 40), i + 40)}…"`);
      }
    }
    for (const m of text.matchAll(/\[[^\][]{2,600}\]/g)) {
      placeholders.add(m[0].length > 60 ? `${m[0].slice(0, 57)}…]` : m[0]);
    }

    if (page.minWords) {
      const article = (main.match(/<article class="prose">([\s\S]*?)<\/article>/) || [, ''])[1];
      const n = wordCount(article);
      words.push({ where, n });
      if (n < page.minWords) warnings.push(`${where} – conteúdo com ${n} palavras (mínimo recomendado: ${page.minWords})`);
    }
  }

  return { warnings, placeholders: [...placeholders], words };
}

function printReport({ outputs, report, ms }) {
  console.log(`\n✔ ${outputs.length} páginas geradas em dist/ (${ms} ms)`);
  if (report.words.length) {
    console.log('\nPalavras nas páginas de área:');
    for (const w of report.words) console.log(`  ${String(w.n).padStart(5)}  ${w.where}`);
  }
  if (report.warnings.length) {
    console.log(`\n⚠ ${report.warnings.length} aviso(s):`);
    for (const w of report.warnings) console.log(`  - ${w}`);
  } else {
    console.log('\n✔ SEO, links internos, imagens e termos vedados pela OAB: nenhum aviso.');
  }
  if (report.placeholders.length) {
    console.log(`\n• ${report.placeholders.length} placeholder(s) a preencher antes de publicar:`);
    console.log(`  ${report.placeholders.join('  ')}`);
  }
  console.log('');
}

/* ------------------------------------------------------------------ */
/*  Servidor local                                                     */
/* ------------------------------------------------------------------ */

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function serve(port) {
  const server = http.createServer((req, res) => {
    let urlPath;
    try {
      urlPath = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
    } catch {
      res.writeHead(400);
      return res.end();
    }
    let file = path.join(DIST, urlPath);
    if (!file.startsWith(DIST)) {
      res.writeHead(403);
      return res.end();
    }
    try {
      let stat = fs.statSync(file);
      if (stat.isDirectory()) {
        if (!urlPath.endsWith('/')) {
          res.writeHead(301, { Location: `${urlPath}/` });
          return res.end();
        }
        file = path.join(file, 'index.html');
        stat = fs.statSync(file);
      }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
      fs.createReadStream(file).pipe(res);
    } catch {
      const notFound = path.join(DIST, '404.html');
      res.writeHead(404, { 'Content-Type': TYPES['.html'] });
      res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Não encontrado');
    }
  });

  server.listen(port, () => console.log(`Servidor local: http://localhost:${port}  (Ctrl+C para encerrar)\n`));

  let timer;
  const rebuild = () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      try {
        printReport(build());
      } catch (err) {
        console.error('\n✖ Erro ao gerar o site:\n', err);
      }
    }, 150);
  };
  for (const dir of [SRC, STATIC]) fs.watch(dir, { recursive: true }, rebuild);
  fs.watch(CONFIG, rebuild);
}

/* ------------------------------------------------------------------ */

try {
  const result = build();
  printReport(result);
  if (flag('serve')) serve(Number(opt('port', 4321)));
  else if (flag('strict') && result.report.warnings.length) process.exit(1);
} catch (err) {
  console.error('\n✖ Erro ao gerar o site:\n', err);
  process.exit(1);
}
