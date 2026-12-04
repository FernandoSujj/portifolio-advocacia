'use strict';

const { areaPage } = require('../lib/templates');

module.exports = (c) =>
  areaPage(c, {
    key: 'trabalhista',
    crumb: 'Trabalhista – para trabalhadores',
    title: `${c.kw} Trabalhista em ${c.city} – Direitos na Demissão`,
    description: `${c.kw} trabalhista em ${c.city}: orientação sobre direitos na demissão, rescisão, horas extras, assédio, FGTS e acidente de trabalho.`,
    h1: `${c.kw} Trabalhista em ${c.city}: orientação para trabalhadores`,
    lead: `Se você foi demitido, não recebeu o que tinha direito ou está passando por uma situação difícil no trabalho, contar com um advogado trabalhista em ${c.city} ajuda a entender seus direitos com clareza e a decidir, com segurança, qual caminho seguir.`,
    faqKey: 'trabalhista',
    faqTitle: 'direitos do trabalhador',
    relatedCategories: ['trabalhista'],
    service: {
      name: `Advocacia trabalhista para trabalhadores em ${c.city}`,
      type: 'Direito do Trabalho',
      audience: 'Trabalhadores',
    },
    crossLink: {
      key: 'empresas',
      title: 'É empresário ou gestor?',
      text: 'O escritório também presta assessoria trabalhista a empresas, com linguagem e abordagem próprias.',
      label: 'Veja a página de Direito Trabalhista para empresas',
    },
    content: `
<p>O escritório atende trabalhadores de ${c.city} e região${c.office.online ? ', presencialmente ou on-line' : ''}, em questões como <strong>direitos na demissão</strong>, <strong>rescisão de contrato de trabalho</strong>, horas extras, assédio, verbas não pagas e acidentes de trabalho. Abaixo, explicamos os temas mais comuns e o que você pode fazer em cada situação.</p>

<h2 id="como-ajuda">Como um advogado trabalhista pode ajudar o trabalhador</h2>
<p>Muitas pessoas só descobrem que tinham direitos não pagos quando alguém confere os documentos com atenção. O trabalho do advogado começa justamente aí:</p>
<ul>
  <li><strong>análise dos documentos</strong> — contrato, holerites, termo de rescisão, extrato do FGTS, controles de ponto e mensagens;</li>
  <li><strong>conferência dos cálculos</strong> de verbas rescisórias, horas extras, adicionais e reflexos;</li>
  <li><strong>orientação sobre os caminhos possíveis</strong>, com os riscos e prazos de cada um;</li>
  <li><strong>tentativa de solução negociada</strong>, quando fizer sentido;</li>
  <li><strong>propositura e acompanhamento da ação</strong> na Justiça do Trabalho, incluindo audiências e perícias.</li>
</ul>
<p>O objetivo é que você entenda a sua situação e tome decisões informadas — sem promessas, com transparência sobre cada etapa.</p>

<h2 id="rescisao">Rescisão do contrato de trabalho: seus direitos na demissão</h2>
<p>O que o trabalhador recebe ao sair da empresa depende da forma de desligamento. Na <strong>demissão sem justa causa</strong>, são devidos:</p>
<ul>
  <li>saldo de salário;</li>
  <li>aviso prévio trabalhado ou indenizado (30 dias, mais 3 dias por ano de serviço, até 90 dias);</li>
  <li>férias vencidas e proporcionais, com o adicional de 1/3;</li>
  <li>13º salário proporcional;</li>
  <li>saque do FGTS e multa de 40% sobre o saldo depositado;</li>
  <li>seguro-desemprego, se cumpridos os requisitos legais.</li>
</ul>
<p>A empresa tem até <strong>10 dias</strong> após o fim do contrato para pagar as verbas rescisórias. O atraso gera multa equivalente a um salário em favor do trabalhador.</p>
<h3>Pedido de demissão, justa causa e acordo</h3>
<p>No <strong>pedido de demissão</strong>, não há saque do FGTS, multa de 40% nem seguro-desemprego. Na <strong>justa causa</strong>, o trabalhador recebe apenas o saldo de salário e as férias vencidas com 1/3 — e a penalidade pode ser questionada se não houver prova da falta ou se a punição for desproporcional. Na <strong>demissão por acordo</strong>, o trabalhador recebe metade do aviso prévio indenizado e da multa do FGTS, pode sacar até 80% do saldo e não tem direito ao seguro-desemprego.</p>
<p>Explicamos cada situação em detalhes no artigo <a href="${c.url('post-demissao')}">“Fui demitido: quais são meus direitos?”</a>.</p>

<h2 id="horas-extras">Horas extras e jornada de trabalho</h2>
<p>Como regra, a jornada é de até 8 horas por dia e 44 horas por semana, salvo regras diferentes previstas em lei ou em convenção coletiva. O que passar disso deve ser pago como hora extra, com adicional de, no mínimo, <strong>50%</strong> sobre o valor da hora normal.</p>
<p>As horas extras habituais também refletem em outras verbas — descanso semanal remunerado, férias, 13º salário e FGTS. Situações que costumam gerar dúvidas:</p>
<ul>
  <li>trabalho antes ou depois do horário registrado no ponto;</li>
  <li>intervalo para almoço reduzido ou não concedido (para jornadas acima de 6 horas, o mínimo é de 1 hora);</li>
  <li>banco de horas sem acordo válido ou sem compensação dentro do prazo;</li>
  <li>trabalho em domingos e feriados sem folga compensatória;</li>
  <li>cargos chamados de “confiança” sem as características reais de gestão.</li>
</ul>
<p>Controles de ponto, mensagens, e-mails enviados fora do horário e testemunhas são provas importantes.</p>

<h2 id="assedio">Assédio moral e assédio sexual no trabalho</h2>
<p><strong>Assédio moral</strong> é a exposição repetida do trabalhador a situações humilhantes ou constrangedoras: cobranças com ofensas, exposição pública de “resultados ruins”, isolamento proposital, metas impossíveis usadas como forma de punição, piadas depreciativas. <strong>Assédio sexual</strong> é o constrangimento com conotação sexual, muitas vezes praticado por quem tem posição hierárquica superior — e também é crime.</p>
<p>Se você passa por isso:</p>
<ul>
  <li>anote datas, horários, o que aconteceu e quem presenciou;</li>
  <li>guarde mensagens, e-mails e áudios;</li>
  <li>utilize os canais internos de denúncia, se existirem;</li>
  <li>procure atendimento médico ou psicológico, se necessário, e guarde os atestados.</li>
</ul>
<p>Conforme o caso, o trabalhador pode ter direito a indenização por danos morais e até ao reconhecimento da <strong>rescisão indireta</strong> do contrato, com as mesmas verbas de uma demissão sem justa causa.</p>

<h2 id="verbas-nao-pagas">Verbas não pagas: salários, FGTS, férias e adicionais</h2>
<p>Além da rescisão, há outros direitos que frequentemente deixam de ser pagos durante o contrato:</p>
<ul>
  <li><strong>salários atrasados</strong> ou pagos “por fora”, sem constar no holerite;</li>
  <li><strong>FGTS não depositado</strong> — que pode ser conferido no aplicativo oficial do FGTS;</li>
  <li><strong>férias vencidas</strong> não concedidas no prazo, que devem ser pagas em dobro;</li>
  <li><strong>adicionais</strong> de insalubridade, periculosidade e noturno;</li>
  <li><strong>desvio ou acúmulo de função</strong> e diferenças salariais;</li>
  <li><strong>trabalho sem carteira assinada</strong>, com pedido de reconhecimento do vínculo de emprego.</li>
</ul>

<h2 id="acidente">Acidente de trabalho e doença ocupacional</h2>
<p>Acidente de trabalho é o que ocorre no exercício da atividade e causa lesão ou perturbação funcional. Doenças causadas ou agravadas pelo trabalho — como lesões por esforço repetitivo (LER/DORT), problemas de coluna ou adoecimento psíquico ligado ao ambiente de trabalho — também podem ser equiparadas a acidente.</p>
<p>Pontos importantes:</p>
<ul>
  <li>a empresa deve emitir a <strong>Comunicação de Acidente de Trabalho (CAT)</strong>; se não emitir, o próprio trabalhador, o sindicato ou o médico podem fazê-lo;</li>
  <li>afastamentos superiores a 15 dias são avaliados pelo INSS, que pode conceder benefício de natureza acidentária;</li>
  <li>após o retorno, o trabalhador pode ter <strong>estabilidade de 12 meses</strong> no emprego;</li>
  <li>durante o afastamento por acidente de trabalho, a empresa deve continuar depositando o FGTS;</li>
  <li>se houver culpa da empresa, pode haver indenização por danos materiais, morais e estéticos.</li>
</ul>
<p>Questões ligadas ao benefício do INSS são tratadas na página de <a href="${c.url('previdenciario')}">Direito Previdenciário</a>.</p>

<h2 id="prazo">Prazo para entrar com ação trabalhista</h2>
<div class="callout">
  <p class="callout__title">Atenção ao prazo</p>
  <p>A ação trabalhista deve ser proposta em até <strong>2 anos após o fim do contrato</strong>, e permite cobrar direitos dos <strong>últimos 5 anos</strong>, contados da data da ação. Quem espera demais pode perder parte dos valores — ou o direito de reclamar.</p>
</div>

<h2 id="documentos">Documentos que ajudam na análise do seu caso</h2>
<ul class="checklist">
  <li>Carteira de Trabalho (física ou digital) e contrato de trabalho;</li>
  <li>holerites e comprovantes de pagamento;</li>
  <li>Termo de Rescisão do Contrato de Trabalho (TRCT), se houver;</li>
  <li>extrato do FGTS;</li>
  <li>controles de ponto, escalas e mensagens sobre horários;</li>
  <li>atestados, exames e CAT, em caso de acidente ou doença;</li>
  <li>nomes e contatos de colegas que presenciaram os fatos.</li>
</ul>
<p>Se não tiver todos os documentos, não deixe de buscar orientação: muitos deles podem ser obtidos durante o processo.</p>

<h2 id="atendimento">Como funciona o atendimento trabalhista</h2>
<p>No primeiro contato, você conta brevemente o que aconteceu e agendamos um horário. No atendimento, ouvimos o seu relato, analisamos os documentos e explicamos os caminhos possíveis, os prazos e os riscos envolvidos. Os honorários são combinados com transparência e formalizados em contrato antes de qualquer providência, observando a Tabela de Honorários da OAB/${c.lawyer.oabState}.</p>
`,
  });
