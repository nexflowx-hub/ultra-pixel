import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, HelpCircle } from 'lucide-react'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

export const metadata: Metadata = {
  title: 'FAQ — Perguntas Frequentes | UltraPixel.digital',
  description:
    'Respostas às perguntas frequentes sobre encomendas, pagamentos, envios, devoluções, garantia e workflows N8N na UltraPixel.digital.',
  keywords: [
    'FAQ UltraPixel',
    'perguntas frequentes',
    'ajuda loja online',
    'suporte cliente Portugal',
    'dúvidas encomenda',
    'dúvidas N8N',
    'como comprar online',
    'garantia 3 anos',
    'envio 24h Portugal',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/faq',
    title: 'FAQ — Perguntas Frequentes | UltraPixel.digital',
    description:
      'Encontre respostas rápidas sobre encomendas, pagamentos, envios, garantia 3 anos e workflows N8N na UltraPixel.digital.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'FAQ — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/faq',
  },
}

const faqCategories = [
  {
    id: 'encomendas',
    title: 'Encomendas',
    questions: [
      {
        q: 'Como posso fazer uma encomenda?',
        a: 'Fazer uma encomenda na UltraPixel.digital é simples: navegue pela nossa loja, adicione os produtos desejados ao carrinho, clique em "Finalizar Compra" e siga os passos de checkout. Pode pagar com cartão de crédito/débito, MB Way ou PayPal. Receberá um email de confirmação assim que a encomenda for registada no nosso sistema.',
      },
      {
        q: 'Posso alterar ou cancelar a minha encomenda?',
        a: 'Pode solicitar o cancelamento ou alteração da sua encomenda até ao momento em que esta seja expedida. Após o envio, não será possível fazer alterações. Contacte-nos através do email contato@ultrapixel.digital o mais rapidamente possível. Se a encomenda já tiver sido enviada, poderá exercer o direito de livre resolução no prazo de 14 dias.',
      },
      {
        q: 'Existe um valor mínimo de encomenda?',
        a: 'Não, não existe valor mínimo de encomenda na UltraPixel.digital. No entanto, para encomendas acima de €50,00 com destino a Portugal Continental, o envio é gratuito.',
      },
      {
        q: 'Posso comprar como empresa/fatura com dados de empresa?',
        a: 'Sim, pode efetuar compras em nome da sua empresa. Durante o processo de checkout, introduza os dados da empresa (nome, NIPC, morada) no campo de faturação. A fatura será emitida com os dados da empresa.',
      },
      {
        q: 'Como sei se a minha encomenda foi confirmada?',
        a: 'Após finalizar a compra, receberá um email de confirmação da encomenda dentro de poucos minutos. Se não receber o email, verifique a caixa de spam ou contacte-nos. Quando a encomenda for expedida, receberá um segundo email com o número de rastreamento.',
      },
    ],
  },
  {
    id: 'pagamentos',
    title: 'Pagamentos',
    questions: [
      {
        q: 'Quais os métodos de pagamento aceites?',
        a: 'Aceitamos os seguintes métodos de pagamento: Cartão de Crédito (Visa, Mastercard), Cartão de Débito, MB Way e PayPal. Todos os pagamentos são processados de forma segura com encriptação SSL de 256 bits.',
      },
      {
        q: 'O pagamento é seguro?',
        a: 'Absolutamente. Utilizamos encriptação SSL de 256 bits e processamos os pagamentos através de gateways certificados PCI DSS. Nunca armazenamos os dados do seu cartão de crédito nos nossos servidores. O seu pagamento é sempre processado de forma segura.',
      },
      {
        q: 'Posso pagar com MB Way?',
        a: 'Sim, o MB Way é um dos nossos métodos de pagamento aceites. Basta selecionar esta opção no checkout e seguir as instruções no seu telemóvel para confirmar o pagamento. O MB Way é rápido, seguro e não adiciona custos adicionais.',
      },
      {
        q: 'Quando é que sou cobrado?',
        a: 'O débito na sua conta é efetuado no momento da confirmação do pagamento. Para pagamentos por cartão, isso acontece imediatamente. Para MB Way, o débito é feito assim que confirmar a transação no seu telemóvel.',
      },
      {
        q: 'Aceitam pagamentos à prestação?',
        a: 'Atualmente não oferecemos pagamentos parcelares. Todos os pagamentos são efetuados numa única prestação. Estamos a avaliar a introdução de pagamentos em prestações no futuro.',
      },
    ],
  },
  {
    id: 'envios',
    title: 'Envios',
    questions: [
      {
        q: 'Quanto tempo demora a entrega?',
        a: 'Para Portugal Continental, a entrega é efetuada em 24 a 48 horas úteis após o envio. Para as Ilhas (Açores e Madeira), o prazo é de 3 a 5 dias úteis. Para entregas na Europa, o prazo varia entre 3 a 7 dias úteis, dependendo do país de destino.',
      },
      {
        q: 'Quanto custa o envio?',
        a: 'Portugal Continental: envio gratuito para encomendas acima de €50,00; €3,99 para encomendas inferiores. Ilhas (Açores e Madeira): €7,99. Europa: a partir de €9,99, dependendo do país de destino. Os custos exatos são calculados durante o checkout.',
      },
      {
        q: 'Como posso rastrear a minha encomenda?',
        a: 'Após o envio da sua encomenda, receberá um email com o número de rastreamento e um link para acompanhar o estado da entrega em tempo real. Pode também consultar o estado da sua encomenda na sua conta UltraPixel.',
      },
      {
        q: 'Enviam para as Ilhas (Açores e Madeira)?',
        a: 'Sim, efetuamos entregas para os Açores e Madeira. O prazo de entrega é de 3 a 5 dias úteis e o custo de envio é de €7,99. Devido à natureza do transporte marítimo/aéreo, o prazo pode variar ligeiramente.',
      },
      {
        q: 'Enviam para fora de Portugal?',
        a: 'Sim, efetuamos entregas para a maioria dos países da União Europeia. O prazo e custo de envio variam consoante o país de destino e são calculados automaticamente durante o checkout. Para entregas fora da UE, contacte-nos para verificar disponibilidade.',
      },
    ],
  },
  {
    id: 'devolucoes',
    title: 'Devoluções',
    questions: [
      {
        q: 'Como posso devolver um produto?',
        a: 'Para devolver um produto, contacte-nos através de contato@ultrapixel.digital no prazo de 14 dias após a receção. Indique o número da encomenda e o motivo da devolução. Enviaremos as instruções de devolução, incluindo a etiqueta de envio. O produto deve ser devolvido na embalagem original, sem sinais de uso.',
      },
      {
        q: 'Qual é o prazo para devolver um produto?',
        a: 'O prazo legal para exercer o direito de livre resolução é de 14 dias corridos a contar da data de receção do produto. O produto deve ser enviado de volta dentro desse prazo. Recomendamos que inicie o processo de devolução o mais cedo possível.',
      },
      {
        q: 'Quando recebo o reembolso?',
        a: 'O reembolso é processado no prazo de 5 a 10 dias úteis após a receção e verificação do produto devolvido. O valor será creditado no mesmo método de pagamento utilizado na compra. Para pagamentos por cartão, pode demorar até 3 dias adicionais para aparecer no seu extrato.',
      },
      {
        q: 'Quem paga os custos de envio da devolução?',
        a: 'No exercício do direito de livre resolução (14 dias), os custos de envio da devolução são da responsabilidade do cliente, exceto se o produto estiver defeituoso ou não corresponder ao encomendado. Nesses casos, a UltraPixel assume todos os custos.',
      },
      {
        q: 'Posso trocar um produto por outro?',
        a: 'Sim, pode solicitar uma troca no prazo de 14 dias. Contacte-nos e indique o produto que deseja em substituição. Se houver diferença de preço, será cobrada ou reembolsada consoante o caso. A troca está sujeita à disponibilidade do produto pretendido.',
      },
    ],
  },
  {
    id: 'garantia',
    questions: [
      {
        q: 'Qual é o período de garantia dos produtos?',
        a: 'Na UltraPixel.digital, oferecemos uma garantia alargada de 3 anos em todos os produtos vendidos, contando a partir da data de receção. Esta garantia é um diferencial nosso e cobre defeitos de fabrico e materiais.',
      },
      {
        q: 'O que está coberto pela garantia?',
        a: 'A garantia cobre defeitos de fabrico e de materiais que se manifestem durante o período de garantia de 3 anos. Isto inclui mau funcionamento, falhas eletrónicas, defeitos nos materiais de construção e problemas que não resultem de uso indevido, acidentes ou desgaste normal.',
      },
      {
        q: 'O que NÃO está coberto pela garantia?',
        a: 'A garantia não cobre: danos causados por uso indevido, quedas, contacto com líquidos, modificações não autorizadas, desgaste normal (baterias, cabos, acessórios de consumo), uso comercial intensivo, e danos estéticos que não afetem o funcionamento.',
      },
      {
        q: 'Como posso exercer a garantia?',
        a: 'Para exercer a garantia, contacte-nos através de contato@ultrapixel.digital com o número da encomenda e uma descrição detalhada do problema. Enviaremos as instruções para o envio do produto à nossa equipa técnica. Após análise, procederemos à reparação ou substituição.',
      },
      {
        q: 'A garantia é transferível?',
        a: 'Sim, a garantia está associada ao produto e não ao comprador. Se vender ou ceder o produto a terceiros, estes poderão beneficiar do restante período de garantia, desde que apresentem a fatura de compra original.',
      },
    ],
  },
  {
    id: 'conta',
    title: 'Conta',
    questions: [
      {
        q: 'Preciso de criar uma conta para comprar?',
        a: 'Não é obrigatório criar uma conta para efetuar compras. Pode comprar como convidado. No entanto, criar uma conta oferece vantagens como: histórico de encomendas, rastreamento integrado, lista de desejos, checkout mais rápido e acesso a promoções exclusivas.',
      },
      {
        q: 'Como posso criar uma conta?',
        a: 'Pode criar uma conta durante o processo de checkout ou clicando em "Criar Conta" no topo da página. Basta introduzir o seu nome, email e definir uma palavra-passe. Receberá um email de verificação para ativar a conta.',
      },
      {
        q: 'Esqueci a minha palavra-passe. O que faço?',
        a: 'Na página de início de sessão, clique em "Esqueci a palavra-passe". Introduza o seu email e receberá um link para redefinir a sua palavra-passe. O link é válido por 24 horas. Se não receber o email, verifique a caixa de spam.',
      },
      {
        q: 'Posso eliminar a minha conta?',
        a: 'Sim, pode solicitar a eliminação da sua conta a qualquer momento, em conformidade com o RGPD. Contacte-nos através de contato@ultrapixel.digital e procederemos à eliminação dos seus dados pessoais no prazo de 30 dias, salvo obrigação legal de conservação.',
      },
      {
        q: 'Os meus dados pessoais estão seguros?',
        a: 'Sim, a segurança dos seus dados é uma prioridade para nós. Utilizamos encriptação SSL, cumprimos o RGPD (Regulamento Geral sobre a Proteção de Dados), e nunca partilhamos os seus dados com terceiros sem o seu consentimento. Consulte a nossa Política de Privacidade para mais detalhes.',
      },
    ],
  },
]

export default function FAQPage() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-16 md:py-24">
        {/* Back Link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-zinc-500 hover:text-white transition-colors mb-10"
        >
          <ArrowLeft className="w-4 h-4" />
          Voltar à página inicial
        </Link>

        {/* Page Header */}
        <header className="mb-12">
          <div className="flex items-center gap-3 mb-4">
            <HelpCircle className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Suporte
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Perguntas Frequentes
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Encontre respostas rápidas às questões mais comuns sobre a nossa loja,
            encomendas, envios e políticas. Se não encontrar o que procura,
            contacte-nos diretamente.
          </p>
        </header>

        {/* FAQ Categories */}
        <article className="space-y-8">
          {faqCategories.map((category) => (
            <section key={category.id} className="glass rounded-2xl p-6 md:p-8">
              <h2 className="text-lg font-semibold text-white mb-4">
                {category.title}
              </h2>
              <Accordion type="single" collapsible className="w-full">
                {category.questions.map((item, index) => (
                  <AccordionItem
                    key={index}
                    value={`${category.id}-${index}`}
                    className="border-white/[0.06]"
                  >
                    <AccordionTrigger className="text-sm text-zinc-300 hover:text-white hover:no-underline">
                      {item.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-zinc-400 leading-relaxed">
                      {item.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </section>
          ))}
        </article>

        {/* CTA */}
        <section className="mt-12 glass rounded-2xl p-6 md:p-8 text-center">
          <h2 className="text-lg font-semibold text-white mb-2">
            Não encontrou a resposta?
          </h2>
          <p className="text-sm text-zinc-400 leading-relaxed mb-6">
            A nossa equipa de suporte está disponível para ajudar. Envie-nos uma
            mensagem e responderemos no mais curto prazo.
          </p>
          <Link
            href="/contacto"
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:from-purple-500 hover:to-pink-500 transition-all"
          >
            Contactar Suporte
          </Link>
        </section>
      </div>
    </main>
  )
}