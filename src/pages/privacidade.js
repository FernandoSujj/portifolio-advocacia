'use strict';

const { esc, formatDate } = require('../lib/utils');
const C = require('../lib/components');

// Atualize esta data sempre que alterar a política.
const UPDATED = '2026-12-04';

module.exports = (c) => {
  const path = c.url('privacidade');
  const crumbs = [{ name: 'Política de Privacidade', path }];
  const ga = Boolean(c.cfg.analytics.ga4);
  const formProvider = c.cfg.contactForm.endpoint ? ' e o serviço de envio do formulário de contato' : '';

  const content = `
<p>Esta Política de Privacidade explica como ${esc(c.office.name)} coleta, utiliza, armazena e protege os dados pessoais de quem visita este site ou entra em contato com o escritório, em conformidade com a Lei Geral de Proteção de Dados Pessoais (Lei nº 13.709/2018 – LGPD).</p>

<h2 id="controlador">1. Quem é responsável pelos seus dados</h2>
<p>O controlador dos dados pessoais é <strong>${esc(c.office.name)}</strong>, representado por ${esc(c.lawyer.display)}, ${esc(c.lawyer.oab)}, com endereço em ${esc(c.address.oneLine)}. Contato: <a href="mailto:${esc(c.office.email)}">${esc(c.office.email)}</a>.</p>

<h2 id="dados-coletados">2. Quais dados coletamos</h2>
<h3>Dados que você fornece</h3>
<p>Ao preencher o formulário de contato, são coletados: nome, telefone, e-mail (opcional), área de interesse e o conteúdo da mensagem. Ao entrar em contato por WhatsApp, telefone ou e-mail, recebemos as informações que você decidir compartilhar nesses canais.</p>
<p>Pedimos que não sejam enviados documentos ou dados sensíveis (como informações de saúde) pelo formulário. Quando necessários para a análise do caso, esses dados são tratados no atendimento, com sigilo profissional.</p>
<h3>Dados de navegação</h3>
<p>O site não utiliza cookies de publicidade nem de rastreamento para fins comerciais. Utilizamos apenas o armazenamento local do navegador para registrar a sua escolha sobre cookies. Com a sua autorização, são carregados serviços de terceiros — o mapa do Google Maps${ga ? ' e o Google Analytics, que gera estatísticas agregadas de visitas' : ''} —, que podem coletar dados como endereço IP, tipo de navegador e páginas acessadas. O provedor de hospedagem também pode manter registros técnicos de acesso, conforme o Marco Civil da Internet (Lei nº 12.965/2014).</p>

<h2 id="finalidades">3. Para que usamos os dados e com qual base legal</h2>
<div class="table-wrap">
  <table>
    <caption>Finalidades do tratamento e bases legais</caption>
    <thead><tr><th scope="col">Finalidade</th><th scope="col">Base legal (LGPD)</th></tr></thead>
    <tbody>
      <tr><td>Responder ao seu contato e agendar atendimento</td><td>Procedimentos preliminares relacionados a contrato, a pedido do titular (art. 7º, V) e consentimento (art. 7º, I)</td></tr>
      <tr><td>Prestação dos serviços jurídicos contratados</td><td>Execução de contrato (art. 7º, V) e exercício regular de direitos em processo judicial ou administrativo (art. 7º, VI)</td></tr>
      <tr><td>Cumprimento de obrigações legais e regulatórias</td><td>Cumprimento de obrigação legal (art. 7º, II)</td></tr>
      <tr><td>Exibição do mapa${ga ? ' e estatísticas de visitas' : ''}</td><td>Consentimento (art. 7º, I)</td></tr>
    </tbody>
  </table>
</div>
<p>Os dados não são utilizados para envio de publicidade e não são vendidos ou cedidos a terceiros para fins comerciais.</p>

<h2 id="compartilhamento">4. Com quem os dados podem ser compartilhados</h2>
<p>Os dados podem ser compartilhados apenas na medida necessária, com:</p>
<ul>
  <li>prestadores de serviços que viabilizam o funcionamento do site e da comunicação, como a empresa de hospedagem, o provedor de e-mail${formProvider};</li>
  <li>a Meta (WhatsApp), quando você escolhe se comunicar por esse aplicativo;</li>
  <li>o Google, quando você autoriza o carregamento do mapa${ga ? ' e das estatísticas' : ''};</li>
  <li>órgãos do Poder Judiciário e autoridades públicas, quando necessário para a prestação dos serviços ou por determinação legal.</li>
</ul>
<p>Alguns desses fornecedores podem armazenar dados fora do Brasil. Nesses casos, a transferência ocorre nas hipóteses permitidas pela LGPD.</p>

<h2 id="sigilo">5. Sigilo profissional</h2>
<p>Além da LGPD, todas as informações compartilhadas com o escritório estão protegidas pelo sigilo profissional previsto no Estatuto da Advocacia (Lei nº 8.906/1994) e no Código de Ética e Disciplina da OAB.</p>

<h2 id="retencao">6. Por quanto tempo os dados são mantidos</h2>
<p>Os dados são mantidos apenas pelo tempo necessário para cumprir as finalidades desta política. Mensagens de contato que não resultem em contratação são eliminadas em até [12 meses]. Dados de clientes são mantidos pelo prazo exigido por obrigações legais e regulatórias e pelos prazos prescricionais aplicáveis, para eventual exercício de direitos.</p>

<h2 id="seguranca">7. Segurança</h2>
<p>Adotamos medidas técnicas e administrativas razoáveis para proteger os dados pessoais contra acessos não autorizados, perda ou alteração, como conexão segura (HTTPS), controle de acesso às informações e uso de serviços com padrões reconhecidos de segurança.</p>

<h2 id="direitos">8. Seus direitos</h2>
<p>Nos termos do artigo 18 da LGPD, você pode solicitar, a qualquer momento:</p>
<ul>
  <li>confirmação da existência de tratamento e acesso aos seus dados;</li>
  <li>correção de dados incompletos, inexatos ou desatualizados;</li>
  <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade com a lei;</li>
  <li>portabilidade dos dados a outro fornecedor de serviço;</li>
  <li>eliminação dos dados tratados com base no consentimento, ressalvadas as hipóteses legais de conservação;</li>
  <li>informação sobre as entidades com as quais os dados foram compartilhados;</li>
  <li>revogação do consentimento.</li>
</ul>
<p>Para exercer seus direitos, envie um e-mail para <a href="mailto:${esc(c.office.email)}">${esc(c.office.email)}</a>. Você também pode apresentar reclamação à Autoridade Nacional de Proteção de Dados (ANPD).</p>

<h2 id="cookies">9. Cookies e tecnologias semelhantes</h2>
<p>Cookies são pequenos arquivos armazenados no navegador. Veja abaixo o que é utilizado neste site:</p>
<div class="table-wrap">
  <table>
    <caption>Cookies e armazenamento utilizados</caption>
    <thead><tr><th scope="col">Nome</th><th scope="col">Finalidade</th><th scope="col">Tipo</th><th scope="col">Duração</th></tr></thead>
    <tbody>
      <tr><td><code>cookie-consent-v1</code> (armazenamento local)</td><td>Registrar a sua escolha sobre cookies</td><td>Essencial</td><td>Até ser apagado pelo usuário</td></tr>
      <tr><td>Cookies do Google Maps</td><td>Exibir o mapa com a localização do escritório</td><td>Terceiros, com consentimento</td><td>Definida pelo Google</td></tr>
      ${ga ? '<tr><td><code>_ga</code>, <code>_ga_*</code></td><td>Estatísticas agregadas de visitas (Google Analytics)</td><td>Terceiros, com consentimento</td><td>Até 2 anos</td></tr>' : ''}
    </tbody>
  </table>
</div>
<p>Você pode alterar a sua escolha a qualquer momento: <button type="button" class="link-button" data-cookie-prefs>abrir preferências de cookies</button>. Também é possível apagar os cookies nas configurações do seu navegador.</p>

<h2 id="encarregado">10. Canal de atendimento ao titular</h2>
<p>Dúvidas sobre esta política ou sobre o tratamento dos seus dados podem ser enviadas para <a href="mailto:${esc(c.office.email)}">${esc(c.office.email)}</a>, aos cuidados de [nome do encarregado pelo tratamento de dados].</p>

<h2 id="alteracoes">11. Alterações desta política</h2>
<p>Esta política pode ser atualizada para refletir mudanças na legislação ou nos serviços do escritório. A versão vigente estará sempre disponível nesta página.</p>
<p class="muted">Última atualização: ${formatDate(UPDATED)}.</p>
`;

  const body = `${C.pageHero(c, {
    crumbs,
    eyebrow: 'LGPD',
    title: 'Política de Privacidade e Cookies',
    lead: 'Como o escritório coleta, utiliza e protege os seus dados pessoais, e como você pode exercer os seus direitos.',
  })}
<section class="section">
  <div class="container container--narrow">
    <article class="prose">${content}</article>
  </div>
</section>`;

  return {
    key: 'privacidade',
    path,
    navKey: 'privacidade',
    title: `Política de Privacidade | ${c.office.name}`,
    description: 'Saiba como o escritório coleta, usa e protege seus dados pessoais, de acordo com a LGPD, e como gerenciar suas preferências de cookies.',
    crumbs,
    dateModified: UPDATED,
    body,
    schema: [C.breadcrumbSchema(c, crumbs, c.abs(path))],
  };
};
