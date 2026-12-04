/**
 * ============================================================
 *  CONFIGURAÇÃO DO SITE — preencha os dados do escritório aqui
 * ============================================================
 *
 * Tudo o que está entre [colchetes] é placeholder e precisa ser trocado antes
 * da publicação. Estes dados alimentam TODAS as páginas: cabeçalho, rodapé,
 * dados estruturados (schema.org), mapa, botão de WhatsApp e formulário.
 * Assim o nome, o endereço e o telefone (NAP) saem sempre escritos do mesmo jeito.
 *
 * Depois de editar:   npm run build      (gera a pasta dist/)
 * Para visualizar:    npm run dev        (abre em http://localhost:4321)
 * Imagens de compartilhamento e ícones:  npm run images
 */
module.exports = {
  // Endereço definitivo do site, com https e sem barra no final.
  siteUrl: 'https://www.seudominio.com.br',

  lawyer: {
    name: '[Nome Sobrenome]',
    // 'f' = advogada | 'm' = advogado | '' = forma neutra ("advogado(a)")
    gender: '',
    // 'auto' usa Dra. / Dr. / Dr(a). conforme o gênero; '' para não usar tratamento.
    honorific: 'auto',
    oabState: '[UF]',
    oabNumber: '[000.000]',
    // Ano de início da advocacia (usado no texto "Sobre").
    practiceSince: '[ano]',
    // Foto profissional. Recomendado: WebP 800×1000 px com até ~120 KB.
    // Ex.: { src: '/img/foto-advogada.webp', width: 800, height: 1000 }
    photo: { src: '/img/foto-advogado.svg', width: 800, height: 1000 },
    // Formação exibida na página Sobre (um item por linha).
    education: [
      'Bacharelado em Direito – [Instituição de ensino], [ano]',
      'Pós-graduação em [área do Direito] – [Instituição de ensino], [ano]',
      '[Curso de extensão ou atualização] – [Instituição], [ano]',
    ],
  },

  office: {
    // Use exatamente o mesmo nome do Perfil da Empresa no Google.
    name: '[Nome Sobrenome] Advocacia',
    phone: '[(00) 0000-0000]',
    whatsappDisplay: '[(00) 00000-0000]',
    // Somente números, com 55 + DDD. Ex.: '5511912345678'
    whatsappNumber: '5500000000000',
    email: 'contato@seudominio.com.br',
    address: {
      street: '[Rua Exemplo, 000, sala 00]',
      district: '[Bairro]',
      city: '[Cidade]',
      state: '[UF]',
      postalCode: '[00000-000]',
    },
    // Coordenadas do escritório (clique com o botão direito no Google Maps para copiar).
    geo: { latitude: '', longitude: '' },
    hours: [
      {
        days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        label: 'Segunda a sexta-feira',
        opens: '09:00',
        closes: '18:00',
      },
    ],
    hoursNote: 'Atendimento presencial com horário agendado.',
    // true = exibe "atendimento on-line" nas páginas.
    online: true,
    // Bairros e cidades vizinhas atendidos. Deixe [] para ocultar a seção.
    regions: [
      '[Bairro ou região 1]',
      '[Bairro ou região 2]',
      '[Bairro ou região 3]',
      '[Cidade vizinha 1]',
      '[Cidade vizinha 2]',
    ],
    // Opcional: link "Incorporar um mapa" do Google Maps (só o endereço do src do iframe).
    // Vazio = o mapa é montado automaticamente a partir do endereço acima.
    googleMapsEmbed: '',
    // Opcional: link do escritório no Google Maps / Perfil da Empresa.
    googleMapsUrl: '',
  },

  // Perfis oficiais (deixe '' para ocultar). Entram no rodapé e no schema (sameAs).
  social: {
    instagram: '',
    linkedin: '',
    facebook: '',
    googleBusinessProfile: '',
  },

  // Formulário de contato. Com endpoint vazio, o envio abre o WhatsApp com a
  // mensagem preenchida. Para receber por e-mail, crie um formulário no
  // Formspree (ou serviço similar) e cole a URL aqui: 'https://formspree.io/f/xxxx'
  contactForm: {
    endpoint: '',
  },

  // Google Analytics 4 (opcional). Só é carregado depois do aceite de cookies.
  analytics: {
    ga4: '', // ex.: 'G-XXXXXXXXXX'
  },

  seo: {
    // Termo usado nos títulos das páginas ("Advogado Trabalhista em ...").
    // "Advogado" tem mais buscas; use "Advogada" se preferir.
    keyword: 'Advogado',
    ogImage: '/img/og-image.png',
  },

  // Endereços (URLs) das páginas. Para incluir a cidade na URL, edite aqui,
  // por exemplo: trabalhista: 'advogado-trabalhista-campinas'.
  // Os links internos, o sitemap e as canônicas se atualizam sozinhos.
  slugs: {
    sobre: 'sobre',
    trabalhista: 'advogado-trabalhista',
    empresas: 'advogado-trabalhista-para-empresas',
    previdenciario: 'advogado-previdenciario',
    familia: 'divorcio-e-pensao',
    blog: 'blog', // prefixo das URLs dos artigos: /blog/nome-do-artigo/
    faq: 'perguntas-frequentes',
    contato: 'contato',
    privacidade: 'politica-de-privacidade',
  },
};
