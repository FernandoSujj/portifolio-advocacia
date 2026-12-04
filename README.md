# Site institucional — escritório de advocacia

Site estático, rápido e responsivo para advocacia trabalhista, previdenciária, cível e de
família. Feito em HTML, CSS e JavaScript puros, com um gerador em Node.js **sem
dependências** (nada de `npm install`).

- 13 páginas: Início, Sobre, 4 páginas de área, 3 artigos, Perguntas frequentes, Contato, Política de Privacidade e 404. Não há página de listagem de artigos: eles aparecem na home (os 3 mais recentes) e no "Leia também" de cada área.
- SEO local: título, description, canônica, Open Graph e JSON-LD em todas as páginas (LegalService, Person, WebSite, BreadcrumbList, Service, BlogPosting, FAQPage); `sitemap.xml` e `robots.txt`.
- Mobile-first, fontes auto-hospedadas (84 KB), um único CSS (8 KB compactado) e 8 KB de JavaScript (2,6 KB compactado), sem bibliotecas.
- Aviso de cookies (LGPD): o mapa do Google e o Analytics só carregam depois do aceite.
- Verificação automática a cada build: tamanho de títulos e descriptions, um H1 por página, `alt` em imagens, links e âncoras quebrados, quantidade de palavras das páginas de área e **termos vedados pelo Código de Ética da OAB** (promessas, preços, gratuidade, depoimentos etc.).

## Comandos

| Comando | O que faz |
|---------|-----------|
| `npm run dev` | Gera o site e abre um servidor em http://localhost:4321, regenerando a cada alteração |
| `npm run build` | Gera a pasta `dist/` (é ela que vai para a hospedagem) e mostra o relatório |
| `npm run check` | Igual ao build, mas falha se houver avisos — rode antes de publicar |
| `npm run images` | Gera a imagem de compartilhamento (WhatsApp/redes) e os ícones a partir dos dados do escritório (usa Chrome ou Edge) |

Requer Node.js 18 ou superior.

## 1. Preencher os dados do escritório

Tudo fica em **`site.config.js`**: nome, gênero (para "advogado/advogada"), OAB, endereço,
telefone, WhatsApp, e-mail, horário, regiões atendidas, redes sociais, domínio e URLs das
páginas. Os textos usam esses dados automaticamente — o nome, o endereço e o telefone
saem escritos do mesmo jeito em todo o site.

Depois de preencher:

```bash
npm run images   # refaz a imagem de compartilhamento e os ícones com o nome real
npm run build    # o relatório lista os placeholders [entre colchetes] que ainda faltam
```

Textos que ainda precisam ser escritos pelo escritório:

- **Trajetória** em `src/pages/sobre.js` (parágrafo entre colchetes).
- **Prazo de retenção** e **encarregado de dados** em `src/pages/privacidade.js`.

### Foto profissional

Salve a foto em `static/img/` em **WebP, 800×1000 px, até ~120 KB** (retrato 4:5) e
atualize `lawyer.photo` no config. O texto alternativo é gerado automaticamente.

### URLs com a cidade

Para incluir a cidade nas URLs, edite `slugs` no config (ex.: `advogado-trabalhista-campinas`).
Links internos, menu, sitemap e canônicas se atualizam sozinhos. Faça isso **antes** de
publicar — mudar URLs depois exige redirecionamentos 301.

## 2. Formulário de contato

- **Padrão (sem configuração):** ao enviar, o WhatsApp abre com a mensagem preenchida.
- **Para receber por e-mail:** crie um formulário gratuito no [Formspree](https://formspree.io)
  (ou serviço similar) e cole a URL em `contactForm.endpoint`. O envio passa a ser feito
  na própria página, com mensagem de confirmação. O campo anti-spam já segue o padrão
  do Formspree (`_gotcha`).

## 3. Publicar

Envie **o conteúdo da pasta `dist/`** para a hospedagem.

- **Hostinger, HostGator, Locaweb (Apache):** envie por FTP ou gerenciador de arquivos
  para `public_html/`. O `.htaccess` incluído cuida de cache, compressão, página 404 e
  cabeçalhos de segurança. Ative o SSL (HTTPS) no painel.
- **Netlify / Cloudflare Pages:** arraste a pasta `dist/` ou conecte o repositório com o
  comando de build `node build.js` e a pasta de publicação `dist`. O arquivo `_headers`
  é aplicado automaticamente.
- **Vercel:** comando de build `node build.js`, diretório de saída `dist`.

Use o mesmo domínio (com ou sem `www`) no `siteUrl` e na hospedagem.

## 4. Depois de publicar

1. **Google Search Console:** verifique o domínio e envie `https://seudominio.com.br/sitemap.xml`.
2. **Perfil da Empresa no Google:** siga `docs/perfil-da-empresa-no-google.md` e depois
   cole o link do perfil no config (`social.googleBusinessProfile` e `office.googleMapsUrl`).
3. **Teste os dados estruturados** em https://search.google.com/test/rich-results.
4. **PageSpeed Insights** (https://pagespeed.web.dev): a meta é 90+ no celular. O ponto que
   mais pesa costuma ser a foto — mantenha-a em WebP e no tamanho indicado.
5. **Prévia no WhatsApp:** envie o link para você mesmo. O WhatsApp guarda a prévia em
   cache; se ela mudar, pode levar algum tempo para atualizar.
6. **Conteúdo:** publique um artigo a cada 15 dias seguindo `docs/calendario-editorial.md`.

## 5. Checklist de ética (Código de Ética da OAB e Provimento nº 205/2021)

O build alerta termos sensíveis, mas a revisão humana é indispensável:

- [ ] Nenhuma promessa de resultado ("garantimos", "ganhe sua causa", "100% de sucesso").
- [ ] Nenhum preço, valor de honorários, desconto, promoção ou oferta de consulta gratuita.
- [ ] Nenhuma linguagem de venda ("aproveite", "oferta", "não perca").
- [ ] Nenhum depoimento de cliente, número de casos ganhos ou menção a clientes.
- [ ] Nenhuma comparação com outros advogados ("o melhor", "líder").
- [ ] "Especialista" só com título de especialização — por cautela, os textos usam "atuação em".
- [ ] Nome completo e número da OAB visíveis (cabeçalho, rodapé, Sobre e artigos).
- [ ] Chamadas neutras: "Fale com o escritório", "Agende um atendimento", "Tire suas dúvidas".
- [ ] Fotos sem ostentação e sem símbolos oficiais da OAB.

## 6. Revisão jurídica do conteúdo

Os textos foram escritos com base na legislação vigente em dezembro de 2026 (CLT após a
Reforma Trabalhista, EC 103/2019, Lei 8.213/1991, Código Civil, CPC, LGPD). **O advogado
responsável deve revisar todo o conteúdo antes da publicação** e manter os artigos
atualizados: ao revisar um artigo, altere `dateModified` — a data aparece na página e no
schema. Pontos que mudam com frequência e merecem atenção: regras de transição da
aposentadoria (os valores mudam a cada ano), critérios do BPC/LOAS e regras do FGTS.

## Estrutura

```
site.config.js        dados do escritório (edite aqui)
build.js              gerador + verificações + servidor local
src/
  pages/              uma página por arquivo (home, sobre, áreas, faq, contato…)
  posts/              artigos (um arquivo por artigo, publicados em /blog/nome-do-artigo/)
  data/areas.js       áreas de atuação (menu, cards, rodapé)
  data/faq.js         perguntas frequentes por área
  lib/                layout, componentes, schema e utilitários
static/               CSS, JS, fontes, imagens, .htaccess (copiados para dist/)
scripts/images.js     gera og-image.png e ícones
docs/                 calendário editorial e conteúdo do Perfil da Empresa no Google
dist/                 site pronto para publicar (gerado — não edite à mão)
```
