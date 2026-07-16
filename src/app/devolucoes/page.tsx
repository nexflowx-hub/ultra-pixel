import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, RotateCcw, ShieldCheck, Ban, ArrowRight, RefreshCw, CreditCard } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Devoluções e Reembolsos — 14 Dias | UltraPixel',
  description:
    'Direito de resolução em 14 dias. Política de devoluções e reembolsos da UltraPixel.digital: condições, processo de troca e reembolso em 5 a 10 dias.',
  keywords: [
    'devolução 14 dias',
    'reembolso online',
    'troca produto',
    'direito de resolução',
    'devolver produto online',
    'política devoluções Portugal',
    'cancelar encomenda',
    'garantia de reembolso',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/devolucoes',
    title: 'Devoluções e Reembolsos — 14 Dias | UltraPixel',
    description:
      'Direito de resolução em 14 dias. Devolva facilmente na UltraPixel.digital — reembolso em 5 a 10 dias úteis.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'Devoluções e Reembolsos — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/devolucoes',
  },
}

const returnSteps = [
  {
    step: '1',
    title: 'Contacte-nos',
    description:
      'Envie um email para contato@ultrapixel.digital com o número da encomenda, o produto a devolver e o motivo da devolução.',
  },
  {
    step: '2',
    title: 'Aguarde a aprovação',
    description:
      'A nossa equipa analisará o pedido e enviará as instruções de devolução, incluindo a etiqueta de envio (quando aplicável).',
  },
  {
    step: '3',
    title: 'Prepare o produto',
    description:
      'Embale o produto na embalagem original, com todos os acessórios, manuais e documentação incluídos.',
  },
  {
    step: '4',
    title: 'Envie a devolução',
    description:
      'Entregue a encomenda no ponto de envio indicado nas instruções. Guarde o comprovativo de envio.',
  },
  {
    step: '5',
    title: 'Receba o reembolso',
    description:
      'Após a receção e verificação do produto, o reembolso será processado em 5 a 10 dias úteis para o mesmo método de pagamento.',
  },
]

export default function DevolucoesPage() {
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
            <RotateCcw className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Políticas
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Política de Devoluções e Reembolsos
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Informações claras sobre o seu direito de devolução, condições,
            processos e prazos de reembolso. A sua satisfação é a nossa
            prioridade.
          </p>
        </header>

        <article className="space-y-8">
          {/* Direito de Resolução */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-400" />
              Direito de Resolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                De acordo com o Decreto-Lei n.º 24/2014, de 14 de fevereiro, e
                a Diretiva Europeia 2011/83/UE sobre os direitos dos
                consumidores, o cliente tem o direito de resolver o contrato de
                compra à distância no prazo de <strong className="text-white">14 dias corridos</strong> a
                contar da data de receção do produto, sem necessidade de
                apresentar qualquer justificação.
              </p>
              <p>
                Para exercer este direito, o cliente deve notificar a
                UltraPixel.digital da sua decisão de resolução, através de
                declaração clara (por email para{' '}
                <a
                  href="mailto:contato@ultrapixel.digital"
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  contato@ultrapixel.digital
                </a>
                ), indicando o número da encomenda e o(s) produto(s) a
                devolver.
              </p>
              <div className="rounded-xl bg-green-500/[0.06] border border-green-500/20 p-4">
                <p className="text-sm text-green-400 font-medium mb-1">
                  Prazo de 14 dias
                </p>
                <p className="text-sm text-zinc-400">
                  O produto deve ser enviado de volta dentro do prazo de 14 dias
                  corridos a contar da data em que comunicou a sua decisão de
                  resolução.
                </p>
              </div>
            </div>
          </section>

          {/* Condições de Devolução */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Condições de Devolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Para que a devolução seja aceite e o reembolso processado, o
                produto deve cumprir os seguintes requisitos:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O produto deve estar na <strong className="text-white">embalagem original</strong>, completa e
                    em bom estado, com todos os selos e lacres intactos.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Todos os <strong className="text-white">acessórios, manuais, cabos e documentação</strong>{' '}
                    incluídos devem ser devolvidos.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O produto não deve apresentar <strong className="text-white">sinais de uso</strong>, danos,
                    arranhões ou alterações.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    A <strong className="text-white">fatura ou prova de compra</strong> deve acompanhar a
                    devolução.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Para produtos eletrónicos, os <strong className="text-white">dados pessoais</strong> devem ser
                    apagados do dispositivo antes da devolução.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Produtos Excluídos */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Ban className="w-5 h-5 text-red-400" />
              Produtos Excluídos do Direito de Resolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Nos termos do artigo 10.º do Decreto-Lei n.º 24/2014, o direito
                de resolução não se aplica aos seguintes casos:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Gift cards e códigos digitais</strong> — por serem bens
                    digitais cujo fornecimento começa imediatamente com o consentimento.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Produtos selados</strong> que por razões de proteção da saúde
                    ou higiene não sejam adequados a serem devolvidos (ex.: auscultadores intra-auriculares
                    selados).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Produtos personalizados</strong> ou feitos por medida, de
                    acordo com as especificações do cliente.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Software</strong> selado que tenha sido aberto (licença de
                    software ativada).
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Processo de Devolução */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-6">
              Processo de Devolução — Passo a Passo
            </h2>
            <div className="space-y-4">
              {returnSteps.map((item, index) => (
                <div
                  key={item.step}
                  className="flex gap-4"
                >
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-xs font-mono text-purple-400 flex-shrink-0">
                      {item.step}
                    </div>
                    {index < returnSteps.length - 1 && (
                      <div className="w-px flex-1 bg-white/[0.06] mt-2" />
                    )}
                  </div>
                  <div className="pb-6">
                    <h3 className="text-sm font-semibold text-white mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Reembolso */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-cyan-400" />
              Reembolso
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                O reembolso será processado no prazo de{' '}
                <strong className="text-white">5 a 10 dias úteis</strong> após a
                receção e verificação do produto devolvido. O reembolso é
                efetuado através do mesmo método de pagamento utilizado na
                compra.
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Cartão de crédito/débito:</strong> o reembolso é
                    creditado na conta associada ao cartão. Pode demorar até 3
                    dias úteis adicionais para aparecer no seu extrato.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">MB Way:</strong> o reembolso é devolvido à
                    conta MB Way associada.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">PayPal:</strong> o reembolso é creditado na conta
                    PayPal do comprador.
                  </span>
                </li>
              </ul>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 mt-4">
                <p className="text-sm text-zinc-400">
                  <strong className="text-white">Custos de devolução:</strong> No exercício do direito
                  de livre resolução, os custos de envio da devolução são da
                  responsabilidade do cliente. Se a devolução se dever a produto
                  defeituoso ou não conforme com o encomendado, a UltraPixel
                  assumirá todos os custos de envio.
                </p>
              </div>
            </div>
          </section>

          {/* Trocas */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <RefreshCw className="w-5 h-5 text-orange-400" />
              Trocas
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                A UltraPixel.digital aceita pedidos de troca no prazo de 14 dias
                após a receção do produto. O processo é semelhante ao da
                devolução:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Contacte-nos indicando o produto que deseja trocar e o
                    produto pretendido em substituição.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Se houver <strong className="text-white">diferença de preço</strong>, será cobrada ou
                    reembolsada consoante o caso.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    A troca está sujeita à <strong className="text-white">disponibilidade do produto</strong> pretendido.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-orange-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O produto enviado em troca deve cumprir as mesmas condições
                    de uma devolução (embalagem original, sem sinais de uso, com
                    todos os acessórios).
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* CTA */}
          <section className="glass rounded-2xl p-6 md:p-8 text-center">
            <h2 className="text-lg font-semibold text-white mb-2">
              Precisa de iniciar uma devolução?
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed mb-6">
              Contacte a nossa equipa e responderemos no mais curto prazo com as
              instruções de devolução.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 text-white text-sm font-medium hover:from-purple-500 hover:to-pink-500 transition-all"
            >
              Contactar Suporte
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        </article>
      </div>
    </main>
  )
}