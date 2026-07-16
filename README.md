<p align="center">
  <strong>UltraPixel.digital</strong>
</p>

<p align="center">
  Loja de tecnologia e gaming premium com tema dark glassmorphism e neon gradients. E-commerce headless com checkout via Atlas CaaS, 36 produtos fisicos em 6 categorias e 8 workflows N8N de automacao digital.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16-black?logo=next.js" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  <img src="https://img.shields.io/badge/License-Private-6D28D9" alt="Private License" />
</p>

---

## Tech Stack

| Tecnologia | Versao | Uso |
|---|---|---|
| Next.js (App Router) | 16.x | Framework principal, SSR, API Routes |
| TypeScript | 5.x | Tipagem estatica em todo o projeto |
| Tailwind CSS | 4.x | Estilizacao utility-first |
| shadcn/ui (New York) | latest | Componentes UI (Radix primitives) |
| Framer Motion | 12.x | Animacoes e transicoes de pagina/componentes |
| Zustand | 5.x | Estado do carrinho (persistido em localStorage) |
| Prisma ORM | 6.x | ORM com SQLite (schema User/Post) |
| Lucide React | latest | Icones vetoriais |
| Atlas Core Banking API | CaaS | Checkout headless, catalogo, pagamentos |
| Urbanist | Google Fonts | Fonte principal (headings e body) |
| JetBrains Mono | Google Fonts | Fonte monospace (precos, codigos) |

Bibliotecas adicionais: `next-themes` (dark mode), `sonner` (toasts), `zod` (validacao), `react-hook-form` (formularios), `embla-carousel-react` (carrosseis), `sharp` (otimizacao de imagens), `next-intl` (i18n), `socket.io-client` (real-time), `@tanstack/react-query` (server state), `@tanstack/react-table` (tabelas), `recharts` (graficos), `react-markdown` (renderizacao MD).

---

## Funcionalidades

- **36 produtos fisicos** distribuidos por 6 categorias: Gaming, Travel Tech, Vibe Tech, PC Store, Office, Gift Cards
- **8 workflows N8N digitais**: Clini360, Ecom360, Imob360, Edu360, Fit360, Fin360, RH360, Dev360
- **Checkout headless** via Atlas CaaS (Commerce-as-a-Service) com redirecionamento para pagina de pagamento segura
- **Carrinho persistido** com Zustand (`localStorage`, chave `ultrapixel-cart`), com suporte a adicionar, remover, atualizar quantidade e limpar
- **Chatbot AI** integrado (componente `ChatWidget` flutuante)
- **Animacoes** com Framer Motion (hero, bento grid, cards, transicoes)
- **Design dark glassmorphism** com neon gradients, background `#050505`, efeitos glass (`bg-white/[0.04]`, `backdrop-blur`)
- **Splash screen** com animacao de carregamento (`SplashWrapper` + `SplashLoader`)
- **Paginas legais PT/EU**: FAQ, Envios, Devolucoes, Garantia, Livre Resolucao (14 dias), Contacto
- **SEO completo**: JSON-LD (OnlineStore), Open Graph, Twitter Cards, metadados completos
- **Responsivo mobile-first** com breakpoints `sm:`, `md:`, `lg:`, `xl:`
- **Footer completo** com dados da empresa, logos de pagamento (Visa, Mastercard, MB WAY, Apple Pay, Bizum, PIX), Livro de Reclamacoes badge e info de RAL

---

## Estrutura do Projeto

```
src/
  app/
    layout.tsx                    # Root layout (fonts, metadata, JSON-LD, ChatWidget, Toaster)
    page.tsx                      # Pagina principal (Header, Hero, DigitalProducts, BentoGrid, Trust, Footer)
    globals.css                   # Estilos globais, glass utilities, neon gradients
    faq/page.tsx                  # Perguntas frequentes
    envios/page.tsx               # Politica de envios
    devolucoes/page.tsx           # Politica de devolucoes
    garantia/page.tsx             # Garantia de 3 anos
    resolucao/page.tsx            # Direito de livre resolucao (14 dias)
    contacto/
      layout.tsx                  # Layout da pagina de contacto
      page.tsx                    # Formulario de contacto
    order/
      success/page.tsx            # Pagina de pos-checkout (sucesso)
    api/
      route.ts                    # API root
      products/route.ts           # GET /api/products
      checkout/route.ts           # POST /api/checkout
      webhooks/atlas/route.ts     # POST /api/webhooks/atlas
  components/
    store/
      Header.tsx                  # Navegacao principal com carrinho
      Hero.tsx                    # Secao hero com CTA
      PromoBanner.tsx             # Banner promocional
      BentoGrid.tsx               # Grid responsivo de produtos
      DigitalProducts.tsx         # Secao de produtos digitais N8N
      TrustSection.tsx            # Secao de confianca (garantia, envio)
      ContentSection.tsx          # Secao de conteudo/marketing
      ProductCard.tsx             # Card individual de produto
      ChatWidget.tsx              # Chatbot AI flutuante
      SplashWrapper.tsx           # Wrapper de splash screen
      SplashLoader.tsx            # Animacao de loading
      PromoBanner.tsx             # Banner de promocoes
      PrintButton.tsx             # Botao de impressao
      PageLayout.tsx              # Layout reutilizavel para paginas legais
      Logo.tsx                    # Logo component
      Footer.tsx                  # Footer com empresa, pagamentos, legal
    ui/                           # Componentes shadcn/ui (40+ componentes)
  data/
    products.ts                   # Catalogo de 36 produtos fisicos
    digitalProducts.ts            # 8 workflows N8N digitais
  hooks/
    use-toast.ts                  # Hook de toasts
    use-mobile.ts                 # Hook de deteccao mobile
  lib/
    api.ts                        # Atlas Core Banking API service layer
    db.ts                         # Prisma client singleton
    utils.ts                      # Utilitarios (cn, class-variance-authority)
  store/
    cart.ts                       # Zustand store (carrinho persistido)
prisma/
  schema.prisma                   # Schema SQLite (User, Post)
public/
  images/                         # Assets estaticos (hero, payments, cases)
```

---

## Variaveis de Ambiente

Criar um ficheiro `.env.local` na raiz do projeto com as seguintes variaveis:

```env
# Atlas Core Banking API
NEXT_PUBLIC_API_URL              # URL base da API Atlas (ex: https://api.atlasglobal.digital/api/v1)
NEXT_PUBLIC_STORE_SLUG           # Slug da loja na plataforma Atlas
NEXT_PUBLIC_ATLAS_PUBLIC_KEY     # Chave publica para autenticacao da API

# Webhook
ATLAS_WEBHOOK_SECRET             # Segredo para verificacao de assinatura de webhooks Atlas

# Database
DATABASE_URL                     # URL de conexao Prisma SQLite (ex: file:./dev.db)
```

---

## Instalacao e Execucao

```bash
# Clonar o repositorio
git clone <repo-url>
cd my-project

# Instalar dependencias
bun install

# Gerar cliente Prisma
bun run db:generate

# Push do schema para a base de dados
bun run db:push

# Iniciar o servidor de desenvolvimento
bun run dev
```

O servidor arranca em `http://localhost:3000`.

Para verificar a qualidade do codigo:

```bash
bun run lint
```

---

## API Routes

### `GET /api/products`

Retorna produtos do catalogo local com filtros opcionais.

**Query Parameters:**

| Parametro | Tipo | Descricao |
|---|---|---|
| `category` | `string` | Filtrar por categoria: `gaming`, `travel-tech`, `vibe-tech`, `pc-store`, `office`, `gift-cards` |
| `tag` | `string` | Filtrar por tag (ex: `destaque`) |
| `search` | `string` | Pesquisa por nome, marca ou descricao |
| `limit` | `number` | Limitar numero de resultados |

**Response (200):**

```json
{
  "products": [...],
  "total": 36,
  "category": "gaming"
}
```

---

### `POST /api/checkout`

Cria uma sessao de checkout no Atlas Core Banking. Redireciona o utilizador para a pagina de pagamento segura.

**Request Body:**

```json
{
  "items": [
    { "productId": "gam-001", "quantity": 1 },
    { "productId": "gcc-002", "quantity": 2 }
  ]
}
```

**Response (200):**

```json
{
  "checkoutUrl": "https://checkout.atlasglobal.digital/...",
  "sessionId": "cs_live_..."
}
```

**Errors:**

| Status | Condicao |
|---|---|
| `400` | Carrinho vazio, item sem `productId` ou `quantity` invalida |
| `502` | Falha na comunicacao com a API Atlas |

---

### `POST /api/webhooks/atlas`

Endpoint de rececao de webhooks do Atlas Core para eventos de pagamento.

**Eventos suportados:**

| Evento | Descricao |
|---|---|
| `payment.success` | Pagamento concluido com sucesso |
| `payment.failed` | Pagamento recusado ou falhou |
| `payment.pending` | Pagamento pendente de confirmacao |
| `payment.refunded` | Pagamento reembolsado na totalidade |
| `payment.partially_refunded` | Reembolso parcial do pagamento |

**Headers:**

| Header | Descricao |
|---|---|
| `X-Atlas-Signature` | Assinatura HMAC-SHA256 para verificacao (quando `ATLAS_WEBHOOK_SECRET` configurado) |

**Response (200):**

```json
{ "received": true }
```

---

## Compliance Legal

O projeto cumpre os requisitos legais portugueses e europeus para comercio electronico:

- **RGPD (Regulamento Geral sobre a Protecao de Dados)** — Politica de Privacidade (`/privacidade`)
- **DL 24/2014** — Informacao pre-contratual e direito de livre resolucao em 14 dias (`/resolucao`)
- **DL 67/2003** — Garantia legal de conformidade de bens de consumo, complementada por garantia comercial de 3 anos (`/garantia`)
- **Livro de Reclamacoes** — Integrado no footer com link direto para `livroreclamacoes.pt`, entidade RAL: Centro de Arbitragem de Conflitos de Consumo de Lisboa

---

## Deploy

O projeto esta configurado para deploy na **Vercel** com output `standalone` (definido em `next.config.ts`).

```bash
# Build de producao
bun run build

# Execucao standalone
bun run start
```

**Requisitos para deploy:**

- Node.js 20+ (ou Bun runtime)
- Variaveis de ambiente configuradas na plataforma de deploy
- Imagens remotas permitidas: `images.unsplash.com` (configurado em `next.config.ts`)

---

## Empresa

| Campo | Valor |
|---|---|
| Denominacao | Greenpocket, Unipessoal Lda |
| NIPC | PT516259342 |
| Sede | Estrada do Cardal, No 21, Rdc, 3560-133 Satao, Viseu |
| Email | contato@ultrapixel.digital |
| Website | https://ultrapixel.digital |

---

## Licenca

Este projeto e propriedade privada da **Greenpocket, Unipessoal Lda**. Todos os direitos reservados. A reproducao, distribuicao ou utilizacao sem autorizacao expressa e estritamente proibida.