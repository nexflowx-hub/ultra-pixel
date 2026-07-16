// ──────────────────────────────────────────────
// Digital Products — N8N Workflow Automation Solutions
// Adapted from nexflowx project data (Portuguese)
// ──────────────────────────────────────────────

export interface DigitalProduct {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  benefits: string[];
  saasPack: string[];
  priceEur: number;
  category: string;
  accentColor: "purple" | "cyan" | "magenta" | "green" | "orange";
}

export const digitalProducts: DigitalProduct[] = [
  {
    id: "dp-clini360",
    slug: "clini360",
    title: "Clini360",
    subtitle: "Saúde & Clínicas",
    description:
      "Automatização completa para clínicas e consultórios médicos. Agendamento online, confirmações via WhatsApp e emissão de faturas — tudo num único workflow N8N.",
    image: "/images/cases/clini360.jpg",
    benefits: [
      "Agendamento online + confirmação WhatsApp",
      "Lembretes automáticos de consulta",
      "Emissão de faturas automática",
    ],
    saasPack: ["Google Agenda", "WhatsApp API", "Gateway Pagamento", "Notion"],
    priceEur: 297,
    category: "Saúde",
    accentColor: "cyan",
  },
  {
    id: "dp-ecom360",
    slug: "ecom360",
    title: "Ecom360",
    subtitle: "E-commerce",
    description:
      "Workflow de automação para lojas online Shopify e WooCommerce. Recuperação de carrinhos abandonados via WhatsApp e pós-venda totalmente automatizado.",
    image: "/images/cases/ecom360.jpg",
    benefits: [
      "Integração Shopify / WooCommerce",
      "Recuperação de carrinho WhatsApp",
      "Pós-venda automatizado",
    ],
    saasPack: [
      "Shopify/WooCommerce",
      "Notion/Hubspot",
      "WhatsApp API",
      "Google Sheets",
    ],
    priceEur: 247,
    category: "Comércio",
    accentColor: "purple",
  },
  {
    id: "dp-imob360",
    slug: "imob360",
    title: "Imob360",
    subtitle: "Imobiliárias",
    description:
      "Sistema de automação para imobiliárias com captura automática de leads, agendamento de visitas e envio de contratos digitais via DocuSign.",
    image: "/images/cases/imob360.jpg",
    benefits: [
      "Captura automática de leads",
      "Agendamento de visitas",
      "Contratos via DocuSign",
    ],
    saasPack: [
      "Website Forms",
      "Pipedrive",
      "Google Agenda",
      "WhatsApp API",
      "DocuSign",
    ],
    priceEur: 247,
    category: "Serviços",
    accentColor: "orange",
  },
  {
    id: "dp-edu360",
    slug: "edu360",
    title: "Edu360",
    subtitle: "Escolas & Cursos",
    description:
      "Automação educacional do processo de matrícula ao onboarding. Integração com CRM, contratos digitais e comunicação via WhatsApp.",
    image: "/images/cases/edu360.jpg",
    benefits: [
      "Matrícula → CRM + contrato",
      "Lembretes via WhatsApp",
      "Onboarding automatizado",
    ],
    saasPack: [
      "Google Forms",
      "Notion",
      "DocuSign",
      "WhatsApp API",
      "Gateway Pagamento",
    ],
    priceEur: 197,
    category: "Serviços",
    accentColor: "green",
  },
  {
    id: "dp-fit360",
    slug: "fit360",
    title: "Fit360",
    subtitle: "Academias",
    description:
      "Gestão automatizada de academias com cobranças recorrentes, alertas de vencimento e campanhas de retenção de clientes via WhatsApp.",
    image: "/images/cases/fit360.jpg",
    benefits: [
      "Cobrança recorrente automática",
      "Alertas de vencimento",
      "Campanhas de retenção",
    ],
    saasPack: [
      "Asaas/Vindi",
      "WhatsApp API",
      "Google Sheets",
      "ActiveCampaign",
    ],
    priceEur: 197,
    category: "Saúde",
    accentColor: "magenta",
  },
  {
    id: "dp-fin360",
    slug: "fin360",
    title: "Fin360",
    subtitle: "Financeiro",
    description:
      "Automação financeira com processamento de notas fiscais, lembretes de vencimento e dashboard financeiro em tempo real com Looker Studio.",
    image: "/images/cases/fin360.jpg",
    benefits: [
      "Processamento de notas fiscais",
      "Lembretes de vencimento",
      "Dashboard financeiro",
    ],
    saasPack: [
      "Google Sheets/Quickbooks",
      "WhatsApp API",
      "Looker Studio",
      "n8n",
    ],
    priceEur: 347,
    category: "Serviços",
    accentColor: "orange",
  },
  {
    id: "dp-rh360",
    slug: "rh360",
    title: "RH360",
    subtitle: "Recursos Humanos",
    description:
      "Pipeline de recrutamento automatizado com triagem de currículos, comunicação com candidatos e onboarding digital com contratos eletrónicos.",
    image: "/images/cases/rh360.jpg",
    benefits: [
      "Triagem automática de currículos",
      "Comunicação com candidatos",
      "Onboarding digital",
    ],
    saasPack: [
      "LinkedIn Recruiter",
      "Notion/Trello",
      "WhatsApp Business",
      "DocuSign",
      "Slack",
    ],
    priceEur: 247,
    category: "Serviços",
    accentColor: "purple",
  },
  {
    id: "dp-dev360",
    slug: "dev360",
    title: "Dev360",
    subtitle: "DevOps & Tech",
    description:
      "Automação DevOps com deploy automático, alertas em tempo real para Slack/Discord e gestão de leads da comunidade técnica.",
    image: "/images/cases/dev360.jpg",
    benefits: [
      "Deploy automático",
      "Alertas Slack/Discord",
      "Gestão de leads da comunidade",
    ],
    saasPack: [
      "GitHub Actions",
      "Jira/Notion",
      "Slack/Discord",
      "Sentry",
      "Hubspot",
    ],
    priceEur: 347,
    category: "Tech",
    accentColor: "cyan",
  },
];

export function formatDigitalPrice(price: number): string {
  return new Intl.NumberFormat("pt-PT", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}