'use strict';

/**
 * Perguntas frequentes por área. Usadas na página de FAQ (acordeão + schema FAQPage)
 * e, em parte, nas páginas de cada área. As respostas aceitam HTML simples.
 */
module.exports = (c) => [
  {
    key: 'atendimento',
    title: 'Atendimento',
    items: [
      {
        q: 'Como funciona o primeiro atendimento?',
        a: `<p>Você entra em contato por telefone, WhatsApp ou pelo formulário do site e conta, em poucas palavras, qual é a sua situação. Em seguida, agendamos um horário${c.office.online ? ', presencial ou on-line' : ''}. No atendimento, ouvimos o seu relato, analisamos os documentos disponíveis e explicamos com clareza quais são os caminhos possíveis.</p>`,
      },
      {
        q: 'O escritório faz atendimento on-line?',
        a: c.office.online
          ? `<p>Sim. Além do atendimento presencial em ${c.city}, é possível conversar por videochamada. Os documentos podem ser enviados em formato digital, com o mesmo cuidado e sigilo do atendimento presencial.</p>`
          : `<p>O atendimento é feito presencialmente no escritório, em ${c.city}, com horário agendado.</p>`,
      },
      {
        q: 'Como são definidos os honorários?',
        a: `<p>Os honorários são definidos depois da análise do caso, de acordo com a complexidade do trabalho e observando a Tabela de Honorários da OAB/${c.lawyer.oabState}. Tudo é combinado com transparência e formalizado em contrato antes de qualquer providência.</p>`,
      },
      {
        q: 'As informações que eu passar ficam em sigilo?',
        a: '<p>Sim. O sigilo profissional é um dever do advogado, previsto no Estatuto da Advocacia e no Código de Ética e Disciplina da OAB. Tudo o que você relatar e os documentos que apresentar são tratados de forma confidencial.</p>',
      },
      {
        q: 'Quais documentos devo levar ao atendimento?',
        a: `<p>Leve um documento de identificação e tudo o que tiver relação com o assunto: contratos, comprovantes, mensagens, laudos ou cartas recebidas. Se não tiver tudo em mãos, não há problema — no atendimento indicamos o que é necessário. As páginas de cada <a href="${c.url('home', 'areas')}">área de atuação</a> trazem listas de documentos úteis.</p>`,
      },
    ],
  },
  {
    key: 'trabalhista',
    title: 'Direito Trabalhista – trabalhadores',
    items: [
      {
        q: 'Quanto tempo tenho para entrar com uma ação trabalhista?',
        a: '<p>O prazo é de até <strong>2 anos após o fim do contrato de trabalho</strong>. Dentro desse prazo, é possível cobrar direitos referentes aos <strong>últimos 5 anos</strong>, contados da data em que a ação é proposta. Por isso, quanto antes você buscar orientação, menor o risco de perder parte dos valores.</p>',
      },
      {
        q: 'Posso entrar com uma ação trabalhista ainda trabalhando na empresa?',
        a: '<p>Sim, a lei não proíbe. Mas cada situação precisa ser avaliada com cuidado: em alguns casos, as irregularidades são graves o bastante para justificar a <strong>rescisão indireta</strong> do contrato, que é quando o trabalhador encerra o vínculo por falta grave do empregador e mantém os direitos de uma demissão sem justa causa.</p>',
      },
      {
        q: 'Trabalhei sem carteira assinada. Tenho direitos?',
        a: '<p>Sim. Se havia trabalho pessoal, habitual, com salário e subordinação, a Justiça do Trabalho pode reconhecer o vínculo de emprego mesmo sem registro. Com isso, podem ser devidos o registro na carteira, FGTS, férias com 1/3, 13º salário e verbas rescisórias, além do tempo de contribuição para o INSS. Mensagens, comprovantes de pagamento e testemunhas ajudam a comprovar a relação de trabalho.</p>',
      },
      {
        q: 'O que é rescisão indireta?',
        a: '<p>É o encerramento do contrato por iniciativa do trabalhador quando o empregador comete falta grave — por exemplo, atrasar salários repetidamente, não depositar o FGTS, exigir serviços além do contrato ou tratar o empregado com rigor excessivo. Reconhecida a rescisão indireta, o trabalhador recebe as mesmas verbas da demissão sem justa causa.</p>',
      },
      {
        q: 'Sofri um acidente de trabalho. O que devo fazer?',
        a: '<p>Procure atendimento médico e guarde todos os documentos (atestados, exames, receitas). A empresa deve emitir a <strong>Comunicação de Acidente de Trabalho (CAT)</strong>; se não o fizer, o próprio trabalhador, o sindicato ou o médico podem emiti-la. Se o afastamento passar de 15 dias, o INSS avalia o benefício. Depois do retorno, pode haver estabilidade de 12 meses no emprego.</p>',
      },
    ],
  },
  {
    key: 'empresas',
    title: 'Direito Trabalhista – empresas',
    items: [
      {
        q: 'Minha empresa recebeu uma notificação da Justiça do Trabalho. Qual o primeiro passo?',
        a: '<p>Não ignore a notificação. Verifique a data da audiência e o prazo indicado, reúna os documentos do empregado (contrato, controles de ponto, holerites, recibos de férias, termo de rescisão, comprovantes de FGTS) e procure orientação jurídica o quanto antes. Uma defesa bem preparada depende de tempo para analisar documentos e testemunhas.</p>',
      },
      {
        q: 'O que acontece se a empresa não comparecer à audiência?',
        a: '<p>A ausência da empresa na audiência pode levar à <strong>revelia</strong>, com presunção de que os fatos alegados pelo trabalhador são verdadeiros. Por isso, é essencial comparecer — por meio do sócio ou de um preposto — acompanhado de advogado.</p>',
      },
      {
        q: 'Quem pode ser preposto da empresa na audiência?',
        a: '<p>Desde a Reforma Trabalhista de 2017, o preposto não precisa ser empregado da empresa. O mais importante é que ele conheça bem os fatos discutidos no processo, porque suas declarações vinculam a empresa.</p>',
      },
      {
        q: 'Vale a pena fazer acordo em uma reclamação trabalhista?',
        a: '<p>Depende. A decisão deve considerar as provas disponíveis, os pedidos feitos, os riscos de cada tese e os custos de prosseguir com o processo. O papel do advogado é apresentar esse cenário com clareza para que a empresa decida de forma consciente.</p>',
      },
      {
        q: 'Consultoria trabalhista preventiva serve para pequenas empresas?',
        a: '<p>Sim. Pequenas empresas costumam ter equipes enxutas e pouco tempo para acompanhar mudanças na legislação. Ajustar contratos, rotinas de jornada e procedimentos de desligamento ajuda a prevenir problemas e a organizar a documentação que será necessária em caso de questionamento.</p>',
      },
    ],
  },
  {
    key: 'previdenciario',
    title: 'Direito Previdenciário (INSS)',
    items: [
      {
        q: 'O INSS negou meu benefício. Posso recorrer?',
        a: '<p>Sim. É possível apresentar <strong>recurso administrativo</strong> no prazo de 30 dias contados da ciência da decisão, pelo Meu INSS, ou levar o caso à Justiça. Antes de escolher o caminho, vale entender o motivo da negativa, que consta na carta de indeferimento e no processo administrativo.</p>',
      },
      {
        q: 'Como consulto meu tempo de contribuição?',
        a: '<p>Pelo site ou aplicativo <strong>Meu INSS</strong>, no extrato do CNIS (Cadastro Nacional de Informações Sociais). Confira se todos os vínculos e salários aparecem corretamente: períodos faltando ou com dados errados são uma causa comum de benefícios negados ou com valor menor.</p>',
      },
      {
        q: 'Quem tem direito ao BPC/LOAS?',
        a: '<p>O Benefício de Prestação Continuada é pago a <strong>pessoas idosas com 65 anos ou mais</strong> e a <strong>pessoas com deficiência</strong> de qualquer idade que estejam em situação de baixa renda familiar, conforme os critérios da lei. Não exige contribuição ao INSS, mas exige inscrição atualizada no CadÚnico.</p>',
      },
      {
        q: 'Qual a diferença entre aposentadoria e BPC/LOAS?',
        a: '<p>A aposentadoria depende de contribuições ao INSS, inclui o 13º salário e pode gerar pensão por morte aos dependentes. O BPC é um benefício assistencial: não exige contribuição, mas não paga 13º e não gera pensão por morte.</p>',
      },
      {
        q: 'Até quando posso pedir a revisão da aposentadoria?',
        a: '<p>Em regra, o prazo é de <strong>10 anos</strong>, contados a partir do mês seguinte ao recebimento do primeiro pagamento. Nem toda revisão é vantajosa, por isso a análise dos cálculos deve vir antes do pedido.</p>',
      },
      {
        q: 'Preciso de advogado para pedir um benefício ao INSS?',
        a: '<p>Não é obrigatório: o pedido pode ser feito diretamente pelo Meu INSS ou pelo telefone 135. A orientação de um advogado ajuda a identificar a regra mais adequada, reunir as provas necessárias e evitar erros que levam a negativas ou a valores menores.</p>',
      },
    ],
  },
  {
    key: 'familia',
    title: 'Direito de Família e Cível',
    items: [
      {
        q: 'Posso me divorciar se a outra pessoa não quiser?',
        a: '<p>Sim. Desde 2010, o divórcio não depende de separação prévia nem de prazo mínimo de casamento, e também não depende da concordância do outro cônjuge. Quando não há acordo, o divórcio é pedido na Justiça, onde também são discutidos guarda, pensão e partilha de bens.</p>',
      },
      {
        q: 'Preciso de advogado para fazer o divórcio em cartório?',
        a: '<p>Sim. No divórcio extrajudicial, a presença de advogado é obrigatória — pode ser um único profissional para o casal ou um para cada parte. O advogado redige o acordo e acompanha a lavratura da escritura no cartório.</p>',
      },
      {
        q: 'Quanto tempo demora um divórcio?',
        a: '<p>Varia bastante. Um divórcio consensual em cartório, com a documentação completa, costuma ser concluído com mais rapidez. Já o divórcio litigioso depende da complexidade das questões em discussão e do andamento do processo na Justiça.</p>',
      },
      {
        q: 'A pensão alimentícia acaba automaticamente aos 18 anos?',
        a: '<p>Não. A maioridade não encerra a pensão automaticamente: é preciso uma decisão judicial (ação de exoneração), na qual o filho pode demonstrar que ainda precisa dos alimentos — por exemplo, por estar cursando faculdade ou ensino técnico.</p>',
      },
      {
        q: 'Guarda compartilhada significa dividir o tempo igualmente?',
        a: '<p>Não necessariamente. Na guarda compartilhada, os pais dividem as <strong>responsabilidades e decisões</strong> sobre a vida dos filhos. O tempo de convivência é definido de forma equilibrada, considerando a rotina e o melhor interesse da criança.</p>',
      },
      {
        q: 'Vale a pena pedir a análise de um contrato antes de assinar?',
        a: '<p>A análise prévia ajuda a entender as obrigações assumidas, identificar cláusulas desequilibradas (multas, prazos, reajustes, garantias) e negociar ajustes antes da assinatura, quando ainda é mais simples corrigir pontos que poderiam gerar conflitos no futuro.</p>',
      },
    ],
  },
];
