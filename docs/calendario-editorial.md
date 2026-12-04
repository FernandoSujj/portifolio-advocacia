# Calendário editorial inicial — 12 pautas

Ritmo sugerido: **um artigo a cada 15 dias**, de janeiro a junho de 2027, alternando as áreas.
Os títulos são perguntas reais que as pessoas digitam no Google. Cada artigo deve linkar
para a página da área correspondente — e a página da área passa a exibir o artigo em
"Leia também" automaticamente (pela categoria).

| # | Data | Área | Título (pergunta) | Palavra-chave principal | Link interno |
|---|------|------|-------------------|-------------------------|--------------|
| 1 | 12/01/2027 | Trabalhista | Quanto tempo tenho para entrar com processo trabalhista? | prazo para entrar com processo trabalhista | /advogado-trabalhista/ |
| 2 | 26/01/2027 | Previdenciário | Aposentadoria negada pelo INSS: o que fazer? | aposentadoria negada | /advogado-previdenciario/ |
| 3 | 09/02/2027 | Família | Divórcio consensual em cartório: como funciona? | divórcio em cartório | /divorcio-e-pensao/ |
| 4 | 23/02/2027 | Trabalhista | Horas extras não pagas: como calcular e o que fazer? | horas extras não pagas | /advogado-trabalhista/ |
| 5 | 09/03/2027 | Previdenciário | Quem tem direito ao BPC/LOAS? Requisitos e como pedir | BPC LOAS quem tem direito | /advogado-previdenciario/ |
| 6 | 23/03/2027 | Família | Pensão alimentícia: até quando o pai deve pagar? | até quando paga pensão alimentícia | /divorcio-e-pensao/ |
| 7 | 06/04/2027 | Trabalhista (empresas) | Minha empresa foi processada na Justiça do Trabalho: o que fazer? | reclamação trabalhista contra empresa | /advogado-trabalhista-para-empresas/ |
| 8 | 20/04/2027 | Previdenciário | Auxílio-doença negado: como recorrer? | auxílio-doença negado | /advogado-previdenciario/ |
| 9 | 04/05/2027 | Família | Guarda compartilhada: como funciona na prática? | guarda compartilhada como funciona | /divorcio-e-pensao/ |
| 10 | 18/05/2027 | Trabalhista | Assédio moral no trabalho: o que é e como provar? | assédio moral no trabalho | /advogado-trabalhista/ |
| 11 | 01/06/2027 | Previdenciário | Revisão da aposentadoria: quem tem direito e qual o prazo? | revisão de aposentadoria | /advogado-previdenciario/ |
| 12 | 15/06/2027 | Cível | Contrato de aluguel: o que verificar antes de assinar? | contrato de aluguel o que verificar | /divorcio-e-pensao/#contratos |

> Se as URLs das páginas forem alteradas em `site.config.js` (por exemplo, para incluir a
> cidade), use sempre `${c.url('chave')}` dentro dos artigos: os links se ajustam sozinhos.

---

## Briefing de cada pauta

### 1. Quanto tempo tenho para entrar com processo trabalhista?
- **Variações:** prescrição trabalhista; processo trabalhista depois de 2 anos; prazo para reclamar direitos trabalhistas.
- **Intenção:** trabalhador desligado há algum tempo, com receio de ter perdido o direito.
- **Estrutura (H2):** resposta direta (2 anos / últimos 5 anos) · como contar o prazo na prática (exemplos com datas) · o aviso prévio indenizado conta? · o que acontece se o prazo passar · situações especiais (FGTS, menores de idade) · documentos para não perder tempo.
- **FAQ:** o prazo para de correr se eu fizer acordo? · posso cobrar o FGTS de 10 anos atrás? · o prazo vale para quem ainda trabalha?
- **Cuidados:** conferir as regras atuais de prescrição do FGTS antes de publicar.

### 2. Aposentadoria negada pelo INSS: o que fazer?
- **Variações:** recurso INSS aposentadoria negada; indeferimento INSS; como recorrer no INSS.
- **Intenção:** segurado com carta de indeferimento em mãos.
- **Estrutura:** os motivos mais comuns de negativa · como ler a carta de indeferimento e baixar o processo no Meu INSS · recurso administrativo (prazo de 30 dias) · novo pedido x ação judicial · documentos que costumam faltar (CNIS, PPP, provas de atividade rural).
- **FAQ:** quanto tempo demora o recurso? · posso trabalhar enquanto recorro? · perco os atrasados se fizer novo pedido?

### 3. Divórcio consensual em cartório: como funciona?
- **Variações:** divórcio extrajudicial; divórcio em cartório com filhos; documentos para divórcio em cartório.
- **Intenção:** casal que já decidiu se separar e busca o caminho mais simples.
- **Estrutura:** requisitos · e quando há filhos menores (regras do CNJ) · documentos necessários · passo a passo no cartório · partilha de bens e uso do nome · quando o divórcio judicial é necessário.
- **FAQ:** precisa de advogado? · um advogado pode atender os dois? · dá para fazer on-line?
- **Cuidados:** não citar valores de emolumentos (variam por estado e mudam todo ano).

### 4. Horas extras não pagas: como calcular e o que fazer?
- **Variações:** como calcular hora extra; adicional de hora extra; banco de horas irregular.
- **Estrutura:** jornada padrão · adicional mínimo de 50% · exemplo de cálculo com valores fictícios (sem R$, use "salário de referência") · reflexos em férias, 13º e FGTS · intervalo não concedido · como provar · prazo para cobrar.
- **FAQ:** cargo de confiança recebe hora extra? · home office tem hora extra? · banco de horas vence?

### 5. Quem tem direito ao BPC/LOAS? Requisitos e como pedir
- **Variações:** BPC idoso; BPC para pessoa com deficiência; LOAS requisitos; BPC negado.
- **Estrutura:** o que é e quem pode receber · critério de renda (explicar o conceito, sem números que mudam) · CadÚnico · avaliação social e médica · como pedir no Meu INSS · BPC negado: o que fazer · diferenças em relação à aposentadoria.
- **FAQ:** quem recebe BPC pode trabalhar? · BPC dá direito a 13º? · o BPC gera pensão?
- **Cuidados:** as regras do BPC mudam com frequência — revisar a legislação vigente na data.

### 6. Pensão alimentícia: até quando o pai deve pagar?
- **Variações:** pensão alimentícia 18 anos; pensão até 24 anos; exoneração de alimentos.
- **Observação:** manter o título (é como as pessoas pesquisam), mas deixar claro logo no início que a regra vale igualmente para mãe ou pai.
- **Estrutura:** a maioridade não encerra automaticamente · filho estudante · ação de exoneração · e se o filho trabalha? · pensão entre ex-cônjuges · revisão do valor.
- **FAQ:** posso parar de pagar quando meu filho fizer 18? · e se o filho largar a faculdade? · a pensão pode ser vitalícia?

### 7. Minha empresa foi processada na Justiça do Trabalho: o que fazer?
- **Variações:** defesa em reclamação trabalhista; audiência trabalhista empresa; preposto na audiência.
- **Público:** empresários e gestores — linguagem de gestão, sem tom alarmista.
- **Estrutura:** primeiros passos ao receber a notificação · prazos e audiência · documentos que a empresa deve reunir · preposto e testemunhas · acordo: quando avaliar · como prevenir novas ações.
- **FAQ:** o sócio precisa ir à audiência? · e se a empresa estiver fechada? · o que é depósito recursal?

### 8. Auxílio-doença negado: como recorrer?
- **Variações:** perícia do INSS negada; auxílio por incapacidade temporária negado; pedido de prorrogação.
- **Estrutura:** por que o INSS nega · laudos e atestados que fazem diferença · pedido de prorrogação · recurso administrativo · ação judicial e perícia judicial · retorno ao trabalho após alta.
- **FAQ:** a empresa pode me demitir depois da alta? · posso pedir de novo? · o que é análise documental (sem perícia presencial)?

### 9. Guarda compartilhada: como funciona na prática?
- **Variações:** guarda compartilhada e pensão; guarda unilateral; regime de convivência.
- **Estrutura:** guarda compartilhada x tempo dividido · residência de referência · decisões do dia a dia · pensão continua sendo devida? · quando não se aplica (violência doméstica) · mudança de cidade.
- **FAQ:** a criança pode escolher com quem morar? · dá para mudar a guarda depois? · e se um dos pais não cumprir os dias de convivência?

### 10. Assédio moral no trabalho: o que é e como provar?
- **Variações:** como provar assédio moral; assédio moral indenização; cobrança abusiva de metas.
- **Estrutura:** o que caracteriza (e o que não caracteriza) · exemplos · como reunir provas · canais internos · indenização e rescisão indireta · cuidados com a saúde.
- **FAQ:** gravação escondida vale como prova? · um episódio só é assédio? · posso pedir demissão e depois processar?
- **Cuidados:** tom acolhedor; não incentivar conflito, informar caminhos.

### 11. Revisão da aposentadoria: quem tem direito e qual o prazo?
- **Variações:** prazo para revisão de aposentadoria; erro no cálculo da aposentadoria; revisão do INSS.
- **Estrutura:** quando a revisão faz sentido · erros mais comuns · prazo de 10 anos · como conferir a carta de concessão · riscos de uma revisão mal avaliada.
- **Cuidados:** não mencionar teses já rejeitadas pelos tribunais superiores como se fossem viáveis; revisar a jurisprudência atual antes de publicar.

### 12. Contrato de aluguel: o que verificar antes de assinar?
- **Variações:** cláusulas do contrato de locação; multa por rescisão do aluguel; garantias locatícias.
- **Estrutura:** prazo e renovação · reajuste e índice · garantias (fiador, caução, seguro-fiança) · multa por saída antecipada · vistoria · benfeitorias · despesas (IPTU, condomínio).
- **FAQ:** posso sair antes do prazo? · o proprietário pode pedir o imóvel a qualquer momento? · quem paga reformas?

---

## Checklist de cada artigo (antes de publicar)

- [ ] Título em forma de pergunta, com até 60 caracteres (o build avisa se passar).
- [ ] Meta description entre 120 e 155 caracteres, respondendo à pergunta.
- [ ] Introdução com a **resposta direta** nos dois primeiros parágrafos.
- [ ] Subtítulos (H2) claros — o sumário é gerado automaticamente.
- [ ] Ao menos um link para a página da área correspondente.
- [ ] FAQ com 3 a 5 perguntas no final.
- [ ] Datas de publicação e atualização preenchidas; ao revisar, atualize `dateModified`.
- [ ] Revisão jurídica: legislação e jurisprudência vigentes na data.
- [ ] Sem promessa de resultado, preços, depoimentos, comparações ou linguagem comercial (o build alerta termos sensíveis, mas a revisão humana é indispensável).
- [ ] `npm run check` sem avisos.

## Como adicionar um artigo

1. Copie um arquivo de `src/posts/` e renomeie (ex.: `prazo-processo-trabalhista.js`).
2. Altere `key` (único, ex.: `post-prazo-trabalhista`), `slug`, `category` (`trabalhista`, `previdenciario` ou `familia`), `area`, títulos, datas, `intro`, `content` e `faq`.
3. Rode `npm run build`. O artigo entra no sitemap, na home (se estiver entre os 3 mais recentes) e no "Leia também" da área.
