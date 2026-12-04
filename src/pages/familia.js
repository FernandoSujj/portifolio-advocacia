'use strict';

const { areaPage } = require('../lib/templates');

module.exports = (c) =>
  areaPage(c, {
    key: 'familia',
    crumb: 'Família e Cível',
    title: `${c.kw} de Divórcio e Pensão Alimentícia em ${c.city}`,
    description: `${c.kw} de divórcio em ${c.city}: divórcio consensual e litigioso, pensão alimentícia, guarda dos filhos, partilha de bens e contratos.`,
    h1: `${c.kw} de Divórcio, Família e Contratos em ${c.city}`,
    lead: `Questões de família pedem cuidado, discrição e informação clara. O escritório orienta e acompanha divórcios, pedidos de pensão alimentícia, guarda dos filhos e partilha de bens — e atua também em Direito Cível, com análise, elaboração e revisão de contratos.`,
    faqKey: 'familia',
    faqTitle: 'família e contratos',
    relatedCategories: ['familia'],
    service: {
      name: `Advocacia de família e cível em ${c.city}`,
      type: 'Direito de Família e Direito Civil',
      audience: 'Pessoas e famílias',
    },
    content: `
<p>Contar com um <strong>advogado de divórcio em ${c.city}</strong> ajuda a atravessar esse momento com mais segurança e menos desgaste. O escritório atende pessoas e famílias de ${c.city} e região${c.office.online ? ', presencialmente ou on-line' : ''}, buscando, sempre que possível, soluções consensuais — especialmente quando há filhos envolvidos.</p>

<h2 id="quando-procurar">Quando procurar um advogado de divórcio ou de família</h2>
<p>Algumas situações em que a orientação jurídica faz diferença:</p>
<ul>
  <li>decisão de se divorciar ou de encerrar uma união estável;</li>
  <li>necessidade de pedir, revisar ou cobrar pensão alimentícia;</li>
  <li>definição ou alteração da guarda e da convivência com os filhos;</li>
  <li>dúvidas sobre a divisão de bens, dívidas e imóveis financiados;</li>
  <li>planejamento antes do casamento ou da união, com pacto antenupcial ou contrato de convivência.</li>
</ul>

<h2 id="divorcio">Divórcio consensual e divórcio litigioso</h2>
<p>Desde 2010, o divórcio não exige separação prévia nem prazo mínimo de casamento. Ele pode ser feito de duas formas, conforme haja ou não acordo entre o casal.</p>

<h3>Divórcio consensual: em cartório ou na Justiça</h3>
<p>Quando o casal está de acordo sobre todos os pontos — divisão de bens, eventual pensão entre os cônjuges e uso do nome —, o divórcio pode ser feito <strong>em cartório</strong>, por escritura pública, de forma mais simples e rápida. Se houver filhos menores ou incapazes, as questões relativas a eles (guarda, convivência e pensão) precisam ter sido resolvidas antes na Justiça, conforme as regras do Conselho Nacional de Justiça. A presença de advogado é obrigatória, e o casal pode ser assistido por um único profissional.</p>
<p>Quando não for possível ou conveniente o cartório, o divórcio consensual também pode ser feito judicialmente, com o acordo submetido à homologação do juiz.</p>

<h3>Divórcio litigioso</h3>
<p>Quando não há acordo, o divórcio é pedido na Justiça. O divórcio em si não depende da concordância do outro cônjuge, e pode ser decretado enquanto as demais questões — partilha, guarda e pensão — continuam sendo discutidas no processo. Ao longo do caminho, há oportunidades de conciliação e mediação, e um acordo pode ser feito a qualquer momento.</p>

<h3>União estável</h3>
<p>A união estável também pode ser reconhecida e dissolvida em cartório ou na Justiça. Na ausência de contrato escrito, aplica-se, em regra, o regime da comunhão parcial de bens, com as mesmas consequências para a partilha.</p>

<h2 id="pensao-alimenticia">Pensão alimentícia</h2>
<p>A <strong>pensão alimentícia</strong> cobre o que é necessário para uma vida digna — alimentação, moradia, saúde, educação, vestuário e lazer. O escritório atua em todas as etapas:</p>
<ul>
  <li><strong>ação de alimentos</strong>, com pedido de alimentos provisórios no início do processo;</li>
  <li><strong>alimentos gravídicos</strong>, durante a gestação;</li>
  <li><strong>revisão</strong> do valor, quando muda a situação financeira de quem paga ou as necessidades de quem recebe;</li>
  <li><strong>exoneração</strong>, quando a obrigação deixa de ser devida;</li>
  <li><strong>cobrança de pensão atrasada</strong>, com medidas como desconto em folha, penhora de bens, protesto e prisão civil.</li>
</ul>
<p>Não existe percentual fixo na lei: o valor considera a necessidade de quem recebe, a possibilidade de quem paga e a proporcionalidade entre as duas. Veja o passo a passo completo no artigo <a href="${c.url('post-pensao')}">“Como pedir pensão alimentícia”</a>.</p>

<h2 id="guarda">Guarda dos filhos e convivência</h2>
<p>A <strong>guarda compartilhada</strong> é a regra no Brasil, mesmo quando os pais não chegam a um acordo — salvo se um deles declarar que não deseja a guarda ou se houver motivo que a desaconselhe. Nela, pai e mãe dividem as responsabilidades e as decisões importantes sobre a vida dos filhos, como escola, saúde e religião. Isso não significa, necessariamente, dividir o tempo em partes iguais: define-se uma residência de referência e um regime de convivência equilibrado.</p>
<p>O regime de convivência (antigamente chamado de “visitas”) deve ser detalhado — dias da semana, fins de semana, férias escolares, datas comemorativas —, para evitar conflitos. Quando há risco de violência doméstica ou familiar, a guarda compartilhada não é aplicada. Em todas as decisões, o critério central é o <strong>melhor interesse da criança</strong>.</p>

<h2 id="partilha">Partilha de bens</h2>
<p>A divisão do patrimônio depende do <strong>regime de bens</strong> escolhido no casamento ou na união estável:</p>
<ul>
  <li><strong>comunhão parcial</strong> (o mais comum): dividem-se os bens adquiridos de forma onerosa durante a união; ficam de fora os bens anteriores e os recebidos por herança ou doação;</li>
  <li><strong>comunhão universal</strong>: em regra, todo o patrimônio é comum, com algumas exceções legais;</li>
  <li><strong>separação de bens</strong>: cada um mantém seus bens, conforme o pacto antenupcial;</li>
  <li><strong>participação final nos aquestos</strong>: regime pouco usado, com regras próprias de apuração.</li>
</ul>
<p>Imóveis financiados, empresas e quotas societárias, veículos, investimentos e dívidas exigem atenção especial. A partilha pode ser feita junto com o divórcio ou depois dele.</p>

<h2 id="contratos">Contratos: elaboração, análise e revisão</h2>
<p>Na atuação como advogado de contratos, o objetivo é que os acordos firmados sejam claros, equilibrados e adequados à legislação. O trabalho inclui:</p>
<ul>
  <li><strong>elaboração e revisão</strong> de contratos de compra e venda de imóveis e veículos, locação residencial e comercial, prestação de serviços, parcerias, confissão de dívida e distratos;</li>
  <li><strong>análise antes da assinatura</strong>, com atenção a multas, prazos, reajustes, garantias e cláusulas que possam ser desequilibradas;</li>
  <li><strong>pacto antenupcial e contrato de convivência</strong>, para definir o regime de bens do casal;</li>
  <li><strong>descumprimento de contrato</strong>: notificação extrajudicial, renegociação, cobrança, rescisão e pedido de indenização, quando cabível.</li>
</ul>

<h2 id="solucoes-consensuais">Mediação e soluções consensuais</h2>
<p>Sempre que possível, o escritório busca acordos construídos com diálogo. Soluções consensuais costumam ser mais rápidas, menos custosas e preservam as relações — algo especialmente importante quando os ex-cônjuges continuarão convivendo como pais. Quando o acordo não é possível, a atuação judicial é conduzida com firmeza e respeito.</p>

<h2 id="documentos">Documentos para o primeiro atendimento</h2>
<ul class="checklist">
  <li>documentos pessoais e certidão de casamento ou comprovantes da união estável;</li>
  <li>certidões de nascimento dos filhos;</li>
  <li>pacto antenupcial ou contrato de convivência, se houver;</li>
  <li>documentos dos bens: matrículas de imóveis, documentos de veículos, extratos e contratos de financiamento;</li>
  <li>comprovantes de renda e das despesas dos filhos (escola, saúde, atividades);</li>
  <li>o contrato a ser analisado e as comunicações trocadas entre as partes, em questões contratuais.</li>
</ul>

<h2 id="atendimento">Como funciona o atendimento</h2>
<p>Assuntos de família envolvem aspectos pessoais delicados. Por isso, o atendimento é reservado, sem pressa e com sigilo profissional. Ouvimos a sua história, explicamos as alternativas, os prazos e os possíveis desdobramentos de cada caminho, para que você decida com tranquilidade. Os honorários são combinados com transparência e formalizados em contrato.</p>
`,
  });
