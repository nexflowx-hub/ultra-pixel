import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Shield, Clock, CheckCircle2, XCircle, Wrench, RefreshCw } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Garantia de 3 Anos — Produtos | UltraPixel.digital',
  description:
    'Garantia alargada de 3 anos em todos os produtos. Reparação ou substituição gratuita, transferível e sem custos ocultos. Compra com confiança.',
  keywords: [
    'garantia 3 anos',
    'garantia alargada',
    'garantia produtos tecnologia',
    'garantia gaming',
    'reparação gratuita',
    'garantia transferível',
    'compra com garantia',
    'garantia Portugal',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/garantia',
    title: 'Garantia de 3 Anos — Produtos | UltraPixel.digital',
    description:
      'Garantia alargada de 3 anos em todos os produtos. Reparação ou substituição gratuita, transferível. Compre com confiança na UltraPixel.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'Garantia 3 Anos — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/garantia',
  },
}

const warrantyBenefits = [
  {
    icon: Clock,
    title: '3 Anos Completos',
    description: 'Garantia de 36 meses em todos os produtos, muito acima da garantia legal de 2 anos.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: Wrench,
    title: 'Reparação ou Substituição',
    description: 'Reparamos ou substituímos o produto sem custos adicionais para o cliente.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-500/10',
  },
  {
    icon: RefreshCw,
    title: 'Transferível',
    description: 'A garantia está associada ao produto. Se o vender, o novo proprietário beneficia do restante período.',
    color: 'text-green-400',
    bg: 'bg-green-500/10',
  },
  {
    icon: Shield,
    title: 'Sem Custos Ocultos',
    description: 'Não há taxas de assistência, portes de envio para reparação ou outros custos durante o período de garantia.',
    color: 'text-orange-400',
    bg: 'bg-orange-500/10',
  },
]

export default function GarantiaPage() {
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
            <Shield className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Confiança
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Garantia de 3 Anos UltraPixel
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Na UltraPixel.digital, oferecemos uma garantia alargada de{' '}
            <strong className="text-white">3 anos</strong> em todos os produtos
            vendidos — porque acreditamos na qualidade do que vendemos e queremos
            que compre com total confiança.
          </p>
        </header>

        <article className="space-y-8">
          {/* Benefits Grid */}
          <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {warrantyBenefits.map((benefit) => (
              <div
                key={benefit.title}
                className="glass rounded-2xl p-5"
              >
                <div className={`w-10 h-10 rounded-xl ${benefit.bg} flex items-center justify-center mb-3`}>
                  <benefit.icon className={`w-5 h-5 ${benefit.color}`} />
                </div>
                <h3 className="text-sm font-semibold text-white mb-1.5">
                  {benefit.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            ))}
          </section>

          {/* Âmbito da Garantia */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Âmbito da Garantia
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                A Garantia UltraPixel de 3 anos cobre defeitos de fabrico e de
                materiais que se manifestem durante o período de garantia, contado
                a partir da data de receção do produto pelo cliente.
              </p>
              <p>
                Esta garantia complementa e amplia a garantia legal de
                conformidade prevista no artigo 12.º do Decreto-Lei n.º 67/2003,
                de 8 de abril, que estabelece um prazo mínimo de 2 anos.
              </p>
              <p>
                Durante o período de garantia, a UltraPixel.digital compromete-se
                a reparar ou substituir gratuitamente o produto, incluindo todos
                os custos de mão de obra, peças e transporte associados à
                reparação ou substituição.
              </p>
            </div>
          </section>

          {/* Duração */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Duração da Garantia
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <div className="rounded-xl bg-purple-500/[0.06] border border-purple-500/20 p-5 text-center">
                <p className="text-4xl font-bold text-gradient-ultra mb-2">
                  3 ANOS
                </p>
                <p className="text-sm text-zinc-400">
                  Garantia alargada em todos os produtos
                </p>
              </div>
              <p>
                A garantia tem início na <strong className="text-white">data de receção</strong> do produto
                pelo cliente, conforme registado no sistema de transporte, e
                termina ao fim de 36 meses (3 anos) após essa data.
              </p>
              <p>
                Em caso de reparação ou substituição ao abrigo da garantia, o
                período de garantia não é reiniciado, mas o tempo durante o qual
                o produto esteve indisponível para uso é adicionado ao período
                de garantia restante.
              </p>
            </div>
          </section>

          {/* Condições */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Condições da Garantia
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Para que a garantia seja válida, devem ser cumpridas as seguintes
                condições:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O defeito deve ser de <strong className="text-white">fabrico ou de materiais</strong>, não
                    resultante de uso indevido, acidente ou desgaste normal.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O cliente deve apresentar a <strong className="text-white">prova de compra</strong> (fatura
                    ou recibo) emitida pela UltraPixel.digital.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O produto não deve ter sido objeto de <strong className="text-white">reparações não autorizadas</strong>,
                    modificações ou intervenções por terceiros.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    O produto deve ser enviado devidamente <strong className="text-white">embalado</strong> para
                    evitar danos durante o transporte.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Exclusões */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <XCircle className="w-5 h-5 text-red-400" />
              Exclusões da Garantia
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                A garantia não cobre as seguintes situações:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Danos causados por <strong className="text-white">quedas, impactos, compressão</strong> ou
                    outros acidentes físicos.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Danos causados por <strong className="text-white">contacto com líquidos</strong>, humidade
                    excessiva ou submersão.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Modificações, alterações ou reparações</strong> efetuadas
                    por entidades não autorizadas pela UltraPixel.digital.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Desgaste normal</strong> de componentes consumíveis, como
                    baterias (degradação natural), cabos, borrachas e revestimentos.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Uso <strong className="text-white">incompatível com as instruções</strong> do fabricante
                    ou não respeitando as especificações técnicas do produto.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Danos <strong className="text-white">estéticos</strong> que não afetem o funcionamento do
                    produto (arranhões, marcas de uso).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Perda, roubo ou extravio</strong> do produto.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    Danos causados por <strong className="text-white">sobretensão elétrica</strong>, raios ou
                    falhas na rede elétrica.
                  </span>
                </li>
              </ul>
            </div>
          </section>

          {/* Como Exercer a Garantia */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Como Exercer a Garantia
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Para exercer a garantia, siga os seguintes passos:
              </p>
              <div className="space-y-4 mt-4">
                {[
                  {
                    step: '1',
                    title: 'Contacte-nos',
                    desc: 'Envie um email para contato@ultrapixel.digital com o número da encomenda/fatura, uma descrição detalhada do problema e, se possível, fotografias ou vídeos que demonstrem o defeito.',
                  },
                  {
                    step: '2',
                    title: 'Diagnóstico',
                    desc: 'A nossa equipa técnica analisará o relatório e poderá solicitar informações adicionais. Será informado sobre o diagnóstico e os próximos passos.',
                  },
                  {
                    step: '3',
                    title: 'Envio do produto',
                    desc: 'Após a aprovação do pedido de garantia, enviaremos as instruções de envio. O custo do transporte é suportado pela UltraPixel.digital.',
                  },
                  {
                    step: '4',
                    title: 'Reparação ou substituição',
                    desc: 'Após a receção do produto, a nossa equipa efetuará a reparação ou substituição. O prazo de reparação é de 10 a 15 dias úteis.',
                  },
                  {
                    step: '5',
                    title: 'Devolução ao cliente',
                    desc: 'O produto reparado ou substituído será enviado de volta ao cliente sem custos adicionais.',
                  },
                ].map((item, index) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-xs font-mono text-purple-400 flex-shrink-0">
                        {item.step}
                      </div>
                      {index < 4 && (
                        <div className="w-px flex-1 bg-white/[0.06] mt-2" />
                      )}
                    </div>
                    <div className="pb-4">
                      <h3 className="text-sm font-semibold text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Reparação / Substituição */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Wrench className="w-5 h-5 text-green-400" />
              Reparação e Substituição
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                A UltraPixel.digital reserva-se o direito de optar entre a
                reparação ou a substituição do produto, consoante a natureza do
                defeito e a disponibilidade:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-white">Reparação:</strong> o produto é reparado pela nossa equipa
                    técnica ou por um centro de assistência autorizado. As peças
                    substituídas serão novas ou em perfeitas condições.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>
                    <strong className="text-white">Substituição:</strong> se a reparação não for viável, o
                    produto será substituído por um idêntico ou por outro de
                    características equivalentes ou superiores.
                  </span>
                </li>
              </ul>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-4 mt-4">
                <p className="text-sm text-zinc-400">
                  <strong className="text-white">Nota:</strong> Em caso de substituição, o produto
                  substituído torna-se propriedade da UltraPixel.digital. Os
                  dados pessoais existentes no produto devolvido serão apagados
                  de forma segura antes da sua reciclagem ou reutilização.
                </p>
              </div>
            </div>
          </section>

          {/* Legal Info */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Informação Legal
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-3">
              <p>
                Esta garantia é oferecida pela <strong className="text-white">Greenpocket, Unipessoal Lda.</strong>,
                com o NIPC <strong className="text-white">PT516259342</strong>, e é regulada pela
                legislação portuguesa e europeia aplicável, nomeadamente o
                Decreto-Lei n.º 67/2003, de 8 de abril, na sua redação atual.
              </p>
              <p>
                Esta garantia não afeta os direitos legais do consumidor, que
                se mantêm integros. Para litígios, o cliente pode recorrer ao{' '}
                <strong className="text-white">Centro de Arbitragem de Conflitos de Consumo de Lisboa</strong>.
              </p>
            </div>
          </section>
        </article>
      </div>
    </main>
  )
}