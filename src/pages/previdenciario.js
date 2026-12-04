'use strict';

const { areaPage } = require('../lib/templates');

module.exports = (c) =>
  areaPage(c, {
    key: 'previdenciario',
    crumb: 'Direito Previdenciário (INSS)',
    title: `${c.kw} ${c.kwg('Previdenciário', 'Previdenciária')} (INSS) em ${c.city} | Aposentadoria`,
    description: `${c.kw} ${c.kwg('previdenciário', 'previdenciária')} em ${c.city} para causas do INSS: aposentadoria negada, revisão, BPC/LOAS, auxílio-doença e pensão por morte.`,
    h1: `${c.kw} ${c.kwg('Previdenciário', 'Previdenciária')} (INSS) em ${c.city}`,
    lead: `Precisa se aposentar, teve um benefício negado ou quer saber se o valor que recebe está correto? Um advogado previdenciário em ${c.city} analisa a sua vida contributiva e explica, com clareza, quais são os seus direitos perante o INSS.`,
    faqKey: 'previdenciario',
    faqTitle: 'INSS e benefícios',
    relatedCategories: ['previdenciario'],
    service: {
      name: `Advocacia previdenciária (INSS) em ${c.city}`,
      type: 'Direito Previdenciário',
      audience: 'Segurados do INSS, aposentados, pensionistas e seus familiares',
    },
    content: `
<p>O escritório atua como <strong>advogado do segurado nas questões com o INSS</strong>, atendendo trabalhadores, aposentados, pensionistas, pessoas com deficiência e famílias de ${c.city} e região${c.office.online ? ', presencialmente ou on-line' : ''}. Abaixo, explicamos os principais benefícios e as situações mais comuns — como aposentadoria negada, revisão de aposentadoria e BPC/LOAS.</p>

<h2 id="como-ajuda">Como o advogado previdenciário pode ajudar</h2>
<p>As regras previdenciárias mudaram bastante nos últimos anos, e um detalhe — um vínculo antigo que não aparece no sistema, um período de trabalho especial não reconhecido — pode mudar o resultado de um pedido. A atuação do escritório inclui:</p>
<ul>
  <li>análise do <strong>CNIS</strong> (extrato de contribuições) e da documentação de trabalho;</li>
  <li>contagem do tempo de contribuição e simulação das regras de aposentadoria aplicáveis;</li>
  <li>pedido administrativo ao INSS, com a documentação organizada;</li>
  <li>acompanhamento de perícias e avaliações;</li>
  <li>recursos administrativos e ações judiciais, quando necessários.</li>
</ul>

<h2 id="aposentadorias">Aposentadorias</h2>
<p>Desde a Reforma da Previdência (EC 103/2019), a regra geral exige <strong>62 anos de idade para mulheres e 65 para homens</strong>, com tempo mínimo de contribuição. Quem já contribuía antes de 13/11/2019 pode se encaixar em regras de transição, muitas vezes mais vantajosas.</p>
<h3>Aposentadoria por idade</h3>
<p>Exige idade mínima e, em regra, 15 anos de contribuição — ou 20 anos para homens que começaram a contribuir depois da reforma.</p>
<h3>Regras de transição (antiga aposentadoria por tempo de contribuição)</h3>
<p>Regra dos pontos, idade mínima progressiva, pedágio de 50% e pedágio de 100%. Cada uma tem exigências e formas de cálculo diferentes, e a escolha da regra influencia diretamente o valor do benefício.</p>
<h3>Aposentadoria especial</h3>
<p>Para quem trabalhou exposto a agentes nocivos à saúde — ruído, agentes químicos ou biológicos, por exemplo. A comprovação depende do Perfil Profissiográfico Previdenciário (PPP) e de laudos técnicos. Períodos especiais também podem ser convertidos em tempo comum em determinadas situações, conforme a época em que foram trabalhados.</p>
<h3>Aposentadoria da pessoa com deficiência</h3>
<p>Regida pela Lei Complementar nº 142/2013, permite aposentadoria com idade ou tempo de contribuição reduzidos, conforme o grau da deficiência avaliado pelo INSS.</p>
<h3>Aposentadoria rural e por incapacidade permanente</h3>
<p>O trabalhador rural pode se aposentar com idade reduzida (55 anos para mulheres e 60 para homens), comprovando a atividade rural. A aposentadoria por incapacidade permanente é devida a quem não tem condições de exercer qualquer trabalho, segundo a perícia médica.</p>
<p>Explicamos as regras com tabelas no artigo <a href="${c.url('post-aposentadoria')}">“Quando posso me aposentar? Entenda as regras atuais”</a>.</p>

<h2 id="aposentadoria-negada">Aposentadoria negada pelo INSS: o que fazer</h2>
<p>Receber uma negativa do INSS não significa, necessariamente, que você não tem direito. Os motivos mais comuns de <strong>aposentadoria negada</strong> são:</p>
<ul>
  <li>vínculos de trabalho ou contribuições que não constam no CNIS;</li>
  <li>períodos de atividade especial ou rural não reconhecidos;</li>
  <li>documentos insuficientes ou com informações divergentes;</li>
  <li>erro na contagem do tempo ou na aplicação da regra.</li>
</ul>
<p>Diante da negativa, é possível apresentar <strong>recurso administrativo em até 30 dias</strong>, fazer um novo pedido com documentação complementar ou levar o caso à Justiça. O primeiro passo é obter a cópia do processo administrativo pelo Meu INSS e entender exatamente o motivo do indeferimento.</p>

<h2 id="bpc-loas">BPC/LOAS: benefício para idosos e pessoas com deficiência</h2>
<p>O <strong>Benefício de Prestação Continuada (BPC)</strong>, previsto na Lei Orgânica da Assistência Social (LOAS), prevê o pagamento mensal de um salário mínimo a:</p>
<ul>
  <li><strong>pessoas idosas</strong> com 65 anos ou mais;</li>
  <li><strong>pessoas com deficiência</strong> de qualquer idade, com impedimento de longo prazo;</li>
</ul>
<p>desde que a família esteja em situação de baixa renda, conforme os critérios legais. Não é necessário ter contribuído para o INSS, mas a inscrição no <strong>CadÚnico</strong> precisa estar atualizada. O BPC não é aposentadoria: não paga 13º salário e não gera pensão por morte. Pedidos negados por renda ou por avaliação da deficiência podem ser revistos, conforme as particularidades de cada família.</p>

<h2 id="auxilio-incapacidade">Auxílio por incapacidade temporária (antigo auxílio-doença)</h2>
<p>É devido ao segurado que fica temporariamente incapaz para o trabalho por mais de 15 dias. Em regra, exige <strong>12 contribuições mensais</strong> de carência — exigência dispensada em casos de acidente de qualquer natureza e de algumas doenças graves previstas em lei. A incapacidade é avaliada pela perícia médica do INSS, por isso laudos, exames e atestados detalhados (com diagnóstico e tempo estimado de afastamento) são fundamentais.</p>
<p>Se o benefício for negado ou cessado enquanto a incapacidade continua, é possível pedir prorrogação, recorrer ou ingressar com ação judicial. Quando ficam sequelas que reduzem a capacidade de trabalho após um acidente, pode haver direito ao <strong>auxílio-acidente</strong>, de natureza indenizatória.</p>

<h2 id="pensao-por-morte">Pensão por morte</h2>
<p>A pensão por morte é paga aos dependentes do segurado que faleceu — cônjuge ou companheiro(a), filhos menores de 21 anos ou com deficiência e, na falta deles, pais ou irmãos que dependiam economicamente do falecido. Pontos de atenção:</p>
<ul>
  <li>quando pedida em até <strong>90 dias após o óbito</strong> (ou 180 dias, para filhos menores de 16 anos), a pensão é paga desde a data do falecimento;</li>
  <li>a <strong>união estável</strong> precisa ser comprovada com documentos;</li>
  <li>a <strong>duração</strong> da pensão para cônjuges e companheiros depende da idade do beneficiário e do tempo de casamento ou união, podendo ser temporária ou vitalícia;</li>
  <li>o valor corresponde a uma cota familiar de 50%, acrescida de 10% por dependente, até o limite de 100%.</li>
</ul>

<h2 id="revisao">Revisão de aposentadoria e de outros benefícios</h2>
<p>Erros na concessão podem reduzir o valor do benefício por toda a vida. Situações que costumam justificar a análise de uma <strong>revisão de aposentadoria</strong>:</p>
<ul>
  <li>períodos de trabalho que não foram computados;</li>
  <li>atividade especial ou rural não reconhecida;</li>
  <li>salários de contribuição registrados com valor menor que o real;</li>
  <li>contribuições feitas em atividades simultâneas;</li>
  <li>direito a uma regra de cálculo mais vantajosa que não foi aplicada.</li>
</ul>
<p>O prazo para pedir a revisão é, em regra, de <strong>10 anos</strong> contados do mês seguinte ao primeiro pagamento. Nem toda revisão é vantajosa — por isso, a conferência dos cálculos sempre vem antes do pedido.</p>

<h2 id="planejamento">Planejamento previdenciário</h2>
<p>O planejamento previdenciário é um estudo detalhado da sua vida contributiva para responder a perguntas como: “em qual regra eu me encaixo?”, “quando poderei me aposentar?” e “qual é o valor estimado em cada cenário?”. É especialmente útil para quem está a poucos anos da aposentadoria, trabalhou em atividades especiais ou rurais, contribui como autônomo ou MEI, teve períodos no serviço público ou no exterior, ou tem vínculos antigos que não aparecem no CNIS. O resultado é um relatório com as alternativas possíveis, para que você decida com informação.</p>

<h2 id="documentos">Documentos importantes</h2>
<ul class="checklist">
  <li>documento de identidade, CPF e comprovante de residência;</li>
  <li>Carteiras de Trabalho (inclusive as antigas) e carnês de contribuição;</li>
  <li>extrato do CNIS, emitido pelo Meu INSS;</li>
  <li>PPP e laudos técnicos, para períodos de atividade especial;</li>
  <li>laudos, exames e atestados médicos, para benefícios por incapacidade;</li>
  <li>certidões de casamento, nascimento e óbito, para pensão por morte;</li>
  <li>comprovante de inscrição no CadÚnico, para o BPC/LOAS;</li>
  <li>cartas de concessão ou de indeferimento do INSS.</li>
</ul>

<h2 id="atendimento">Como funciona o atendimento previdenciário</h2>
<p>No atendimento, analisamos os documentos e o seu histórico de contribuições e explicamos, em linguagem simples, quais benefícios e regras podem se aplicar ao seu caso, quais são os prazos e quais documentos ainda faltam. Os honorários são combinados com transparência e formalizados em contrato antes de qualquer providência.</p>
`,
  });
