#!/usr/bin/env node
/**
 * Gera as imagens PNG que dependem dos dados do site.config.js:
 *   static/img/og-image.png      1200×630  (prévia de links no WhatsApp e redes sociais)
 *   static/img/icon-512.png      512×512   (logo no schema e manifest)
 *   static/img/icon-192.png      192×192
 *   static/apple-touch-icon.png  180×180
 *   static/favicon-32.png        32×32
 *
 * Usa o Google Chrome ou o Microsoft Edge em modo headless (nenhuma dependência npm).
 * Se o navegador não for encontrado, defina CHROME_PATH com o caminho do executável.
 *
 *   npm run images      (depois rode npm run build)
 */
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const { pathToFileURL } = require('url');

const ROOT = path.join(__dirname, '..');
const STATIC = path.join(ROOT, 'static');
const { createContext } = require('../src/lib/context');
const c = createContext(require('../site.config.js'));

function findBrowser() {
  const candidates = [
    process.env.CHROME_PATH,
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
    'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
    'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  const found = candidates.find((p) => fs.existsSync(p));
  if (!found) {
    console.error('Chrome/Edge não encontrado. Defina a variável CHROME_PATH com o caminho do navegador.');
    process.exit(1);
  }
  return found;
}

const fontUrl = (file) => pathToFileURL(path.join(STATIC, 'fonts', file)).href;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');

const baseCss = `
@font-face{font-family:Lora;src:url("${fontUrl('lora-latin.woff2')}") format("woff2");font-weight:500 600}
@font-face{font-family:Inter;src:url("${fontUrl('inter-latin.woff2')}") format("woff2");font-weight:400 700}
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:100%;height:100%;overflow:hidden}
body{background:#0F2340;color:#F4EEE2;font-family:Inter,Arial,sans-serif}`;

function ogHtml() {
  const domain = c.siteUrl.replace(/^https?:\/\//, '');
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
.frame{position:absolute;inset:28px;border:1.5px solid rgba(201,169,110,.55)}
.panel{position:absolute;right:0;top:0;bottom:0;width:330px;background:#0B1A30}
.mono{position:absolute;right:105px;top:50%;transform:translateY(-50%);width:120px;height:120px;border:2px solid #C9A96E;outline:1.5px solid rgba(201,169,110,.45);outline-offset:6px;display:grid;place-items:center;font:600 46px/1 Lora,Georgia,serif;letter-spacing:2px;color:#F4EEE2}
.content{position:absolute;left:84px;top:92px;right:420px}
.eyebrow{display:flex;align-items:center;gap:16px;font-size:20px;font-weight:600;letter-spacing:4px;text-transform:uppercase;color:#C9A96E}
.eyebrow:before{content:"";width:44px;height:1.5px;background:#C9A96E}
h1{margin-top:34px;font:600 64px/1.1 Lora,Georgia,serif;color:#fff}
.areas{margin-top:26px;font-size:27px;line-height:1.45;color:#C9D2DF}
.foot{position:absolute;left:84px;bottom:76px;font-size:22px;color:#B9C3D1;letter-spacing:.5px}
.foot b{color:#fff;font-weight:600}
</style></head><body>
<div class="panel"></div><div class="frame"></div>
<div class="mono">${esc(c.lawyer.monogram)}</div>
<div class="content">
  <p class="eyebrow">Advocacia · ${esc(c.lawyer.oab)}</p>
  <h1>${esc(c.lawyer.display)}</h1>
  <p class="areas">Direito Trabalhista, Previdenciário,<br>Cível e de Família</p>
</div>
<p class="foot"><b>${esc(c.cityState)}</b> &nbsp;·&nbsp; ${esc(domain)}</p>
</body></html>`;
}

function iconHtml(size) {
  const inset = Math.round(size * 0.085);
  const border = Math.max(1, size / 200);
  // O Chrome tem largura mínima de janela: o ícone é desenhado numa caixa de tamanho fixo no canto.
  return `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${baseCss}
body{background:#0F2340}
.box{position:absolute;left:0;top:0;width:${size}px;height:${size}px;background:#0F2340}
.frame{position:absolute;inset:${inset}px;border:${border}px solid #C9A96E;border-radius:${size * 0.05}px}
.mono{position:absolute;inset:0;display:grid;place-items:center;font:600 ${Math.round(size * 0.38)}px/1 Lora,Georgia,serif;letter-spacing:${size * 0.01}px;color:#F4EEE2;padding-top:${size * 0.02}px}
</style></head><body><div class="box">${size >= 64 ? '<div class="frame"></div>' : ''}<div class="mono">${esc(c.lawyer.monogram)}</div></div></body></html>`;
}

function pngSize(file) {
  const buf = fs.readFileSync(file);
  return `${buf.readUInt32BE(16)}×${buf.readUInt32BE(20)}`;
}

function render(browser, html, width, height, out) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'site-img-'));
  const htmlFile = path.join(tmp, 'page.html');
  fs.writeFileSync(htmlFile, html);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  execFileSync(browser, [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    `--user-data-dir=${path.join(tmp, 'profile')}`,
    '--force-device-scale-factor=1',
    '--virtual-time-budget=2000',
    `--window-size=${width},${height}`,
    `--screenshot=${out}`,
    pathToFileURL(htmlFile).href,
  ], { stdio: 'ignore' });
  fs.rmSync(tmp, { recursive: true, force: true });
  console.log(`  ${path.relative(ROOT, out)}  ${pngSize(out)}`);
}

const browser = findBrowser();
console.log(`Gerando imagens com ${path.basename(browser)}…`);
render(browser, ogHtml(), 1200, 630, path.join(STATIC, 'img', 'og-image.png'));
render(browser, iconHtml(512), 512, 512, path.join(STATIC, 'img', 'icon-512.png'));
render(browser, iconHtml(192), 192, 192, path.join(STATIC, 'img', 'icon-192.png'));
render(browser, iconHtml(180), 180, 180, path.join(STATIC, 'apple-touch-icon.png'));
render(browser, iconHtml(32), 32, 32, path.join(STATIC, 'favicon-32.png'));
console.log('Pronto. Rode "npm run build" para copiar as imagens para dist/.');
