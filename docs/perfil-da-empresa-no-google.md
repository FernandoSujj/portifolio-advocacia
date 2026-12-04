# Conteúdo para o Perfil da Empresa no Google (Google Meu Negócio)

O perfil do Google é, junto com o site, o principal canal de busca local
("advogado trabalhista perto de mim", "advogado INSS [cidade]"). Os dados abaixo
devem ser **idênticos** aos do site (`site.config.js`) — nome, endereço e telefone
escritos exatamente do mesmo jeito (NAP).

## 1. Dados básicos

| Campo | Preenchimento |
|-------|---------------|
| Nome da empresa | `[Nome Sobrenome] Advocacia` — use o nome real do escritório, **sem** acrescentar palavras-chave ("advogado trabalhista em…"). O Google proíbe e pode suspender o perfil. |
| Categoria principal | **Advogado** (ou "Escritório de advocacia") |
| Categorias secundárias | As mais próximas disponíveis na lista do Google para: advogado trabalhista, advogado previdenciário (INSS), advogado de família/divórcio e advogado civil. Os nomes exatos variam; digite "advogado" e escolha entre as opções sugeridas. |
| Endereço | `[Rua Exemplo, 000, sala 00] – [Bairro], [Cidade] – [UF], [00000-000]` |
| Área de atendimento | `[Cidade]` e as regiões listadas em `office.regions` |
| Telefone principal | `[(00) 0000-0000]` |
| Site | `https://www.seudominio.com.br/?utm_source=google&utm_medium=organic&utm_campaign=perfil-empresa` (os parâmetros UTM permitem identificar, no Analytics, as visitas vindas do perfil) |
| Horário | Segunda a sexta-feira, das 9h às 18h (igual ao site) |
| Atributos | "Atendimento com hora marcada", "Atendimento on-line" (se aplicável), acessibilidade do local (se houver) |

Depois de criado, copie o link público do perfil para `social.googleBusinessProfile` e
`office.googleMapsUrl` no `site.config.js` e rode `npm run build` — ele entra no schema
(`sameAs` e `hasMap`) e no botão "Abrir no Google Maps".

## 2. Descrição (até 750 caracteres)

> [Nome Sobrenome] Advocacia é o escritório de [Dr(a). Nome Sobrenome], inscrito(a) na OAB/[UF] sob o nº [000.000], em [Cidade] – [UF]. O escritório atua em Direito Trabalhista, orientando trabalhadores e empresas em questões como rescisão, horas extras, defesa em reclamações e consultoria preventiva; em Direito Previdenciário, com aposentadorias, BPC/LOAS, auxílios, pensão por morte, revisões e planejamento junto ao INSS; e em Direito Cível e de Família, com divórcio, pensão alimentícia, guarda, partilha de bens e contratos. O atendimento é feito com hora marcada, presencialmente ou on-line, com linguagem clara e sigilo profissional.

(≈ 690 caracteres. Revise o gênero de "inscrito(a)" e ajuste conforme os dados reais.)

## 3. Serviços (cada um com até 300 caracteres)

**Direito Trabalhista – trabalhadores**
Orientação sobre direitos na demissão, verbas rescisórias, horas extras, assédio no trabalho, FGTS e salários não pagos, trabalho sem registro e acidente de trabalho.

**Direito Trabalhista – empresas**
Defesa em reclamações trabalhistas, consultoria preventiva, elaboração de contratos de trabalho e documentos internos, orientação em desligamentos.

**Aposentadorias e benefícios do INSS**
Análise do tempo de contribuição, pedidos de aposentadoria, BPC/LOAS, auxílio por incapacidade, pensão por morte, recursos e ações contra negativas do INSS.

**Revisão e planejamento previdenciário**
Conferência de cálculos de benefícios já concedidos e estudo das regras de aposentadoria aplicáveis a cada caso.

**Divórcio e união estável**
Divórcio consensual (em cartório ou judicial) e litigioso, reconhecimento e dissolução de união estável, partilha de bens.

**Pensão alimentícia e guarda**
Ação de alimentos, revisão, exoneração e cobrança de pensão; guarda compartilhada e regime de convivência.

**Contratos**
Elaboração, análise e revisão de contratos de compra e venda, locação, prestação de serviços e outros; atuação em casos de descumprimento.

## 4. Primeiras postagens (uma por semana)

1. **Novo artigo:** "Fui demitido: quais são meus direitos?" — Entenda as verbas da demissão sem justa causa, do pedido de demissão, da justa causa e do acordo. Botão: *Saiba mais* → link do artigo.
2. **Novo artigo:** "Quando posso me aposentar? Entenda as regras atuais" — Regra geral, regra dos pontos e pedágios, com as exigências de 2026 e 2027. Botão: *Saiba mais*.
3. **Novo artigo:** "Como pedir pensão alimentícia: passo a passo" — Quem pode pedir, documentos e etapas da ação. Botão: *Saiba mais*.
4. **Atendimento:** "Atendimento presencial em [Cidade] e on-line, com hora marcada. Para agendar, fale com o escritório." Botão: *Ligar* ou *Saiba mais* → /contato/.

Mantenha o tom informativo das postagens, sem promoções nem promessas (as mesmas regras do site).

## 5. Fotos

- Fachada e entrada do prédio (ajuda o cliente a encontrar o escritório).
- Recepção e sala de atendimento.
- Foto profissional de [Dr(a). Nome Sobrenome] — a mesma do site.
- Logotipo (pode usar `static/img/icon-512.png`).

Evite fotos de bancos de imagem: o Google prioriza fotos reais do local.

## 6. Avaliações — cuidados éticos

- As avaliações do Google são espontâneas e ficam no perfil, **não** devem ser reproduzidas no site (o site não exibe depoimentos).
- Não ofereça nada em troca de avaliações.
- Ao responder, **nunca confirme que a pessoa é cliente** nem mencione detalhes do caso (sigilo profissional). Respostas curtas e cordiais, como: "Agradecemos o seu comentário. O escritório permanece à disposição."
- Diante de avaliação negativa, responda com serenidade e sem expor informações; se necessário, convide para contato pelos canais oficiais.

## 7. Checklist de consistência (NAP)

- [ ] Nome, endereço e telefone idênticos no site, no Google, no Instagram, no LinkedIn e em diretórios.
- [ ] Mesmo horário em todos os canais.
- [ ] Link do site no perfil com UTM.
- [ ] Link do perfil cadastrado no `site.config.js`.
- [ ] Coordenadas (`office.geo`) preenchidas com o ponto exato do escritório.
