/* Site institucional – scripts mínimos, sem dependências. */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var desktop = window.matchMedia('(min-width: 1180px)');
  var hoverDesktop = window.matchMedia('(hover: hover) and (min-width: 1180px)');

  /* ---------- Menu mobile ---------- */
  var toggle = doc.querySelector('.nav-toggle');
  var nav = doc.getElementById('site-nav');

  function setNav(open) {
    if (!toggle || !nav) return;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    nav.classList.toggle('is-open', open);
    body.classList.toggle('nav-open', open);
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      setNav(toggle.getAttribute('aria-expanded') !== 'true');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) setNav(false);
    });
    desktop.addEventListener('change', function () { setNav(false); });
  }

  /* ---------- Submenu "Áreas de atuação" ---------- */
  var subs = Array.prototype.slice.call(doc.querySelectorAll('.has-sub'));

  function setSub(li, open) {
    var btn = li.querySelector('.nav-sub-toggle');
    btn.setAttribute('aria-expanded', String(open));
    li.classList.toggle('is-open', open);
  }

  subs.forEach(function (li) {
    var btn = li.querySelector('.nav-sub-toggle');
    var timer;
    btn.addEventListener('click', function () {
      setSub(li, btn.getAttribute('aria-expanded') !== 'true');
    });
    li.addEventListener('mouseenter', function () {
      if (!hoverDesktop.matches) return;
      clearTimeout(timer);
      setSub(li, true);
    });
    li.addEventListener('mouseleave', function () {
      if (!hoverDesktop.matches) return;
      timer = setTimeout(function () { setSub(li, false); }, 180);
    });
    li.addEventListener('focusout', function (e) {
      if (desktop.matches && !li.contains(e.relatedTarget)) setSub(li, false);
    });
  });

  doc.addEventListener('click', function (e) {
    subs.forEach(function (li) {
      if (desktop.matches && !li.contains(e.target)) setSub(li, false);
    });
  });

  doc.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    subs.forEach(function (li) {
      if (li.classList.contains('is-open')) {
        setSub(li, false);
        li.querySelector('.nav-sub-toggle').focus();
      }
    });
    if (nav && nav.classList.contains('is-open')) {
      setNav(false);
      toggle.focus();
    }
  });

  /* ---------- Consentimento de cookies (LGPD) ---------- */
  var KEY = 'cookie-consent-v1';
  var banner = doc.getElementById('cookie-banner');

  function getConsent() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function saveConsent(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* modo privado */ }
  }
  function updateOffset() {
    var visible = banner && !banner.hidden && window.innerWidth < 700;
    doc.documentElement.style.setProperty('--cookie-offset', visible ? banner.offsetHeight + 12 + 'px' : '0px');
  }
  function showBanner(show) {
    if (!banner) return;
    banner.hidden = !show;
    updateOffset();
  }

  /* ---------- Mapa: só carrega com consentimento ou clique ---------- */
  function loadMap(el) {
    if (!el || el.getAttribute('data-loaded')) return;
    var frame = doc.createElement('iframe');
    frame.src = el.getAttribute('data-map-src');
    frame.title = el.getAttribute('data-map-title') || 'Mapa';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer-when-downgrade';
    frame.allowFullscreen = true;
    el.appendChild(frame);
    el.setAttribute('data-loaded', '1');
    el.classList.add('is-loaded');
  }

  doc.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-map-load]');
    if (btn) loadMap(btn.closest('[data-map-src]'));
  });

  /* ---------- Google Analytics (opcional, só após aceite) ---------- */
  function loadAnalytics() {
    var id = body.getAttribute('data-ga');
    if (!id || window.gtag) return;
    var s = doc.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    doc.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id);
  }

  function applyConsent() {
    if (getConsent() !== 'accepted') return;
    Array.prototype.forEach.call(doc.querySelectorAll('[data-map-src]'), loadMap);
    loadAnalytics();
  }

  if (banner) {
    if (!getConsent()) showBanner(true);
    banner.addEventListener('click', function (e) {
      var btn = e.target.closest('[data-consent]');
      if (!btn) return;
      var previous = getConsent();
      var value = btn.getAttribute('data-consent');
      saveConsent(value);
      showBanner(false);
      if (previous === 'accepted' && value === 'rejected') window.location.reload();
      else applyConsent();
    });
    window.addEventListener('resize', updateOffset);
  }

  Array.prototype.forEach.call(doc.querySelectorAll('[data-cookie-prefs]'), function (btn) {
    btn.addEventListener('click', function () {
      showBanner(true);
      var first = banner && banner.querySelector('button');
      if (first) first.focus();
    });
  });

  applyConsent();

  /* ---------- Formulário de contato ---------- */
  var form = doc.querySelector('form[data-contact-form]');
  if (form) {
    var status = form.querySelector('.form-status');
    var submit = form.querySelector('[type="submit"]');

    var showStatus = function (type, message) {
      status.hidden = false;
      status.className = 'form-status form-status--' + type;
      status.textContent = message;
    };

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      if (data.get('_gotcha')) return; // armadilha anti-spam

      var endpoint = form.getAttribute('data-endpoint');

      if (!endpoint) {
        var lines = [
          'Olá! Meu nome é ' + data.get('nome') + '.',
          'Área de interesse: ' + data.get('area'),
          'Telefone: ' + data.get('telefone')
        ];
        if (data.get('email')) lines.push('E-mail: ' + data.get('email'));
        lines.push('', String(data.get('mensagem')));
        var url = 'https://wa.me/' + form.getAttribute('data-whatsapp') + '?text=' + encodeURIComponent(lines.join('\n'));
        window.open(url, '_blank', 'noopener');
        showStatus('ok', 'Abrimos o WhatsApp com a sua mensagem. Se a janela não abriu, verifique se o navegador bloqueou pop-ups ou ligue para o escritório.');
        return;
      }

      submit.disabled = true;
      fetch(endpoint, { method: 'POST', body: data, headers: { Accept: 'application/json' } })
        .then(function (res) {
          if (!res.ok) throw new Error('HTTP ' + res.status);
          form.reset();
          showStatus('ok', 'Mensagem enviada. O escritório retornará o contato em horário de atendimento.');
        })
        .catch(function () {
          showStatus('error', 'Não foi possível enviar a mensagem agora. Tente novamente em instantes ou entre em contato pelo WhatsApp ou telefone.');
        })
        .then(function () { submit.disabled = false; });
    });
  }
})();
