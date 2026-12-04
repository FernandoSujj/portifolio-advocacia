'use strict';

const { areaPage } = require('../lib/templates');

module.exports = (c) =>
  areaPage(c, {
    key: 'empresas',
    crumb: 'Trabalhista – para empresas',
    title: `${c.kw} Trabalhista para Empresas em ${c.city}`,
    description: `Assessoria trabalhista para empresas em ${c.city}: defesa em reclamação trabalhista, consultoria preventiva e contratos de trabalho.`,
    h1: `${c.kw} Trabalhista para Empresas em ${c.city}`,
    lead: `Assessoria trabalhista para empresas de ${c.city} e região, com foco em prevenção e em defesa técnica nas reclamações trabalhistas — para que a gestão de pessoas seja conduzida com segurança jurídica e previsibilidade.`,
    faqKey: 'empresas',
    faqTitle: 'Direito Trabalhista para empresas',
    relatedCategories: ['trabalhista'],
    service: {
      name: `Advocacia trabalhista empresarial em ${c.city}`,
      type: 'Direito do Trabalho empresarial',
      audience: 'Empresas e empregadores',
    },
    crossLink: {
      key: 'trabalhista',
      title: 'É trabalhador?',
      text: 'Se você é empregado e tem dúvidas sobre seus direitos,',
      label: 'veja a página de Direito Trabalhista para trabalhadores',
    },
    content: `
<p>O trabalho de um <strong>advogado trabalhista para empresas</strong> vai além de responder a processos. Envolve conhecer a rotina do negócio, identificar pontos de risco na relação com empregados e organizar a documentação que sustentará a empresa caso uma decisão seja questionada. O escritório atende pequenas e médias empresas, comércios, clínicas, prestadores de serviço e empregadores pessoas físicas — inclusive empregadores domésticos.</p>

<h2 id="prevencao-e-defesa">Advogado trabalhista para empresas: prevenção e defesa</h2>
<p>A atuação se organiza em duas frentes complementares:</p>
<ul>
  <li><strong>Consultivo (preventivo):</strong> orientação sobre contratações, jornada, desligamentos, políticas internas e adequação às normas trabalhistas, para reduzir a chance de conflitos.</li>
  <li><strong>Contencioso (defesa):</strong> atuação nas reclamações trabalhistas, desde a análise da notificação até audiências, recursos e eventual execução.</li>
</ul>
<p>As duas frentes se alimentam: o que aparece nos processos indica o que precisa ser ajustado na rotina, e uma rotina bem documentada fortalece a defesa.</p>

<h2 id="defesa">Defesa em reclamação trabalhista</h2>
<p>Quando a empresa recebe uma notificação da Justiça do Trabalho, o tempo até a audiência costuma ser curto. Uma defesa consistente depende de análise cuidadosa dos pedidos, dos documentos e das possíveis testemunhas. A atuação do escritório inclui:</p>
<ul>
  <li>análise da petição inicial e levantamento dos riscos de cada pedido;</li>
  <li>organização das provas documentais e orientação sobre testemunhas;</li>
  <li>preparação do preposto para a audiência;</li>
  <li>elaboração da contestação e acompanhamento das audiências e perícias (insalubridade, periculosidade, doença ocupacional);</li>
  <li>avaliação técnica de propostas de acordo;</li>
  <li>recursos, cálculos e acompanhamento da fase de execução.</li>
</ul>

<h3>Recebi uma notificação. E agora?</h3>
<ol>
  <li><strong>Não ignore</strong> a notificação: a ausência na audiência pode levar à revelia, com presunção de veracidade dos fatos alegados pelo trabalhador.</li>
  <li><strong>Anote a data da audiência</strong> e os prazos indicados.</li>
  <li><strong>Reúna os documentos</strong> do empregado: contrato, fichas de registro, controles de ponto, holerites, recibos de férias e de 13º, termo de rescisão, comprovantes de FGTS, advertências e comunicações internas.</li>
  <li><strong>Identifique quem conhece os fatos</strong> — gestores e colegas que possam ser testemunhas ou atuar como preposto.</li>
  <li><strong>Procure orientação jurídica</strong> o quanto antes, para que haja tempo de preparar a defesa.</li>
</ol>

<h3>Acordos trabalhistas</h3>
<p>Em alguns casos, um acordo pode ser a decisão mais adequada para a empresa. A avaliação considera as provas disponíveis, a jurisprudência sobre cada tema e os custos de prosseguir. Também é possível formalizar acordos extrajudiciais e submetê-los à homologação da Justiça do Trabalho, quando há consenso entre as partes.</p>

<h2 id="consultoria">Consultoria trabalhista preventiva</h2>
<p>Boa parte das reclamações trabalhistas nasce de rotinas que poderiam ser ajustadas com antecedência. A consultoria preventiva acompanha temas como:</p>
<ul>
  <li><strong>admissão e documentação</strong> — registro correto, exames ocupacionais e contratos adequados a cada função;</li>
  <li><strong>jornada e controle de ponto</strong> — obrigatório para empresas com mais de 20 empregados por estabelecimento —, banco de horas e intervalos;</li>
  <li><strong>férias, adicionais e remuneração variável</strong>, como comissões e prêmios;</li>
  <li><strong>advertências, suspensões e justa causa</strong>, com orientação sobre proporcionalidade e registro dos fatos;</li>
  <li><strong>desligamentos</strong> — cálculo das verbas, prazos de pagamento e atenção às estabilidades (gestante, acidente de trabalho, CIPA);</li>
  <li><strong>prevenção ao assédio</strong> — empresas obrigadas a manter CIPA devem adotar medidas de prevenção e canais de denúncia, conforme a Lei nº 14.457/2022;</li>
  <li><strong>saúde e segurança</strong> — inclusive a atualização da NR-1, que passou a incluir os riscos psicossociais no gerenciamento de riscos ocupacionais;</li>
  <li><strong>terceirização e contratação de prestadores PJ</strong>, com avaliação do risco de reconhecimento de vínculo de emprego;</li>
  <li><strong>teletrabalho e trabalho híbrido</strong>, com regras claras sobre jornada, equipamentos e despesas;</li>
  <li><strong>proteção de dados (LGPD)</strong> nas relações de trabalho, desde o processo seletivo até o desligamento.</li>
</ul>

<h3>Auditoria trabalhista</h3>
<p>Para empresas que desejam um diagnóstico mais completo, a auditoria trabalhista analisa contratos, folha de pagamento, controles de jornada e procedimentos internos, identificando pontos de risco e propondo um plano de ajustes por ordem de prioridade.</p>

<h2 id="contratos">Contratos de trabalho e documentos internos</h2>
<p>Contratos bem redigidos evitam dúvidas e dão segurança às duas partes. O escritório elabora e revisa:</p>
<ul>
  <li>contratos por prazo indeterminado, determinado e de experiência;</li>
  <li>contratos de trabalho intermitente, a tempo parcial e de teletrabalho;</li>
  <li>contratos de estágio e de aprendizagem;</li>
  <li>termos aditivos, acordos de compensação de jornada e de banco de horas;</li>
  <li>regulamentos internos, códigos de conduta e políticas de uso de equipamentos;</li>
  <li>termos de confidencialidade e cláusulas de não concorrência, com os limites exigidos pela jurisprudência.</li>
</ul>

<h2 id="convencoes">Convenções e acordos coletivos</h2>
<p>As convenções e os acordos coletivos da categoria trazem regras específicas sobre piso salarial, reajustes, jornada, benefícios e estabilidades. Conhecer e aplicar corretamente essas normas é parte essencial da gestão trabalhista. O escritório orienta sobre a interpretação das cláusulas e sobre a negociação de acordos coletivos com o sindicato, quando necessário.</p>

<h2 id="desligamentos">Desligamentos com segurança</h2>
<p>O momento da demissão concentra boa parte dos riscos. Alguns cuidados importantes:</p>
<ul class="checklist">
  <li>pagar as verbas rescisórias em até 10 dias após o fim do contrato, para evitar a multa legal;</li>
  <li>verificar se o empregado tem alguma estabilidade antes de dispensá-lo;</li>
  <li>na justa causa, reunir provas da falta e aplicar a penalidade logo após o fato;</li>
  <li>documentar a comunicação do desligamento e a entrega dos documentos rescisórios;</li>
  <li>observar as regras da convenção coletiva aplicável.</li>
</ul>
<p>Para entender o que o empregado deve receber em cada modalidade de desligamento, veja o artigo <a href="${c.url('post-demissao')}">“Fui demitido: quais são meus direitos?”</a>.</p>

<h2 id="atendimento">Como funciona o atendimento para empresas</h2>
<p>O atendimento começa com uma reunião para entender a atividade da empresa, o número de empregados, a rotina de gestão de pessoas e as demandas mais urgentes. A partir daí, o escritório propõe o formato de trabalho mais adequado — atuação por demanda, em casos específicos, ou acompanhamento contínuo. As condições são formalizadas em contrato, e todas as informações da empresa são tratadas com sigilo profissional.</p>
`,
  });
