'use strict';

const { esc } = require('../lib/utils');
const C = require('../lib/components');
const areas = require('../data/areas');

module.exports = (c) => {
  const path = c.url('contato');
  const crumbs = [{ name: 'Contato', path }];
  const endpoint = c.cfg.contactForm.endpoint;

  const options = [
    ...areas.map((a) => `<option value="${esc(a.nav)}">${esc(a.nav)}</option>`),
    '<option value="Outro assunto">Outro assunto</option>',
  ].join('');

  const form = `<form class="form" method="post" action="${esc(endpoint || `mailto:${c.office.email}`)}"${endpoint ? '' : ' enctype="text/plain"'} data-contact-form data-endpoint="${esc(endpoint)}" data-whatsapp="${esc(c.office.whatsappNumber)}">
  ${endpoint ? '<input type="hidden" name="_subject" value="Novo contato pelo site">' : ''}
  <div class="form-row form-row--2">
    <div class="field">
      <label for="f-nome">Nome</label>
      <input id="f-nome" name="nome" type="text" autocomplete="name" required maxlength="120">
    </div>
    <div class="field">
      <label for="f-telefone">Telefone ou WhatsApp</label>
      <input id="f-telefone" name="telefone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="30">
    </div>
  </div>
  <div class="form-row form-row--2">
    <div class="field">
      <label for="f-email">E-mail <span class="optional">(opcional)</span></label>
      <input id="f-email" name="email" type="email" autocomplete="email" maxlength="160">
    </div>
    <div class="field">
      <label for="f-area">Área de interesse</label>
      <select id="f-area" name="area" required>
        <option value="">Selecione</option>
        ${options}
      </select>
    </div>
  </div>
  <div class="field">
    <label for="f-mensagem">Mensagem</label>
    <textarea id="f-mensagem" name="mensagem" rows="5" required maxlength="2000" aria-describedby="f-mensagem-dica"></textarea>
    <p class="hint" id="f-mensagem-dica">Conte brevemente a sua situação. Por segurança, não envie documentos nem informações sensíveis (como dados de saúde) por aqui — eles serão tratados no atendimento.</p>
  </div>
  <div class="hp" aria-hidden="true">
    <label for="f-site">Deixe este campo em branco</label>
    <input id="f-site" name="_gotcha" type="text" tabindex="-1" autocomplete="off">
  </div>
  <label class="check">
    <input type="checkbox" name="consentimento" value="sim" required>
    <span>Concordo com o uso dos meus dados para que o escritório responda ao meu contato, conforme a <a href="${c.url('privacidade')}">Política de Privacidade</a>.</span>
  </label>
  <div class="form-actions">
    <button type="submit" class="btn btn--primary">Enviar mensagem</button>
    ${endpoint ? '' : '<p class="form-note">Ao enviar, o WhatsApp será aberto com a sua mensagem já preenchida.</p>'}
  </div>
  <div class="form-status" role="status" aria-live="polite" hidden></div>
</form>`;

  const body = `${C.pageHero(c, {
    crumbs,
    eyebrow: 'Contato',
    title: `Contato e atendimento em ${esc(c.city)}`,
    lead: `Para tirar dúvidas ou agendar um atendimento${c.office.online ? ' presencial ou on-line' : ''}, utilize o formulário, o WhatsApp ou o telefone. As mensagens são respondidas em horário de atendimento.`,
  })}
<section class="section">
  <div class="container contact-page">
    <div class="form-card">
      <h2>Envie uma mensagem</h2>
      ${form}
    </div>
    <div class="contact-card">
      <h2>Informações de contato</h2>
      ${C.contactList(c)}
      <a class="btn btn--outline btn--block" href="${esc(c.whatsappLink())}" target="_blank" rel="noopener">${require('../lib/icons').icon('whatsapp')}Conversar pelo WhatsApp</a>
    </div>
  </div>
</section>
<section class="section section--alt" aria-labelledby="localizacao">
  <div class="container">
    <div class="section__head">
      <h2 id="localizacao">Localização</h2>
      <p>${esc(c.address.line1)} · ${esc(c.address.line2)}</p>
    </div>
    <div class="map-wide">${C.map(c)}</div>
    ${C.regions(c, { headingLevel: 3 })}
  </div>
</section>`;

  return {
    key: 'contato',
    path,
    navKey: 'contato',
    title: `Contato e Atendimento | ${c.kw} em ${c.city}`,
    description: `Entre em contato com o escritório em ${c.cityState}: telefone, WhatsApp, e-mail, endereço e horário. Agende um atendimento${c.office.online ? ' presencial ou on-line' : ''}.`,
    crumbs,
    webPageType: 'ContactPage',
    body,
    schema: [C.breadcrumbSchema(c, crumbs, c.abs(path))],
  };
};
