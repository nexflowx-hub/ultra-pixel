import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Truck, MapPin, Clock, Package, Search } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Envios e Entregas — Política de Envio | UltraPixel',
  description:
    'Política de envio: entrega 24h em Portugal Continental, grátis acima de €50. Entregas para Açores, Madeira e Europa. Rastreamento incluído.',
  keywords: [
    'envio Portugal',
    'entrega rápida Portugal',
    'entrega 24h',
    'envio grátis Portugal',
    'rastreamento encomenda',
    'envio Açores Madeira',
    'entrega Europa',
    'custo envio',
    'logística loja online',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/envios',
    title: 'Envios e Entregas — Política de Envio | UltraPixel',
    description:
      'Entrega 24h em Portugal Continental e grátis acima de €50. Envios para Açores, Madeira e toda a Europa.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'Política de Envio — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/envios',
  },
}

const shippingZones = [
  {
    zone: 'Portugal Continental',
    icon: MapPin,
    prazo: '24–48 horas úteis',
    custo: 'Grátis (≥ €50) / €3,99',
    details:
      'Entregas via transportadora nacional. Envios de segunda a sexta. Entregas ao domicílio ou em ponto de recolha.',
  },
  {
    zone: 'Açores e Madeira',
    icon: MapPin,
    prazo: '3–5 dias úteis',
    custo: '€7,99',
    details:
      'Transporte aéreo e marítimo. Prazos podem variar consoante a ilha de destino. Entregas ao domicílio.',
  },
  {
    zone: 'União Europeia',
    icon: MapPin,
    prazo: '3–7 dias úteis',
    custo: 'A partir de €9,99',
    details:
      'Entregas via transportadora internacional. O custo exato é calculado durante o checkout consoante o país de destino.',
  },
]

const shippingSteps = [
  {
    step: '01',
    title: 'Confirmação',
    description:
      'Após o pagamento, a encomenda é confirmada e preparada no nosso armazém. Receberá um email de confirmação.',
  },
  {
    step: '02',
    title: 'Expedição',
    description:
      'A encomenda é entregue ao transportador no mesmo dia ou no dia útil seguinte à confirmação (corte às 14h).',
  },
  {
    step: '03',
    title: 'Rastreamento',
    description:
      'Receberá um email com o número de rastreamento para acompanhar a entrega em tempo real.',
  },
  {
    step: '04',
    title: 'Entrega',
    description:
      'O transportador efetuará a entrega no endereço indicado. Se não encontrar ninguém, deixará um aviso de passagem.',
  },
]

export default function EnviosPage() {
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
            <Truck className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Informações
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Política de Envio e Logística
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Consulte todas as informações sobre zonas de entrega, prazos,
            custos de envio e rastreamento das suas encomendas.
          </p>
        </header>

        <article className="space-y-8">
          {/* Zonas de Entrega */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-cyan-400" />
              Zonas de Entrega
            </h2>
            <div className="space-y-4">
              {shippingZones.map((zone) => (
                <div
                  key={zone.zone}
                  className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-5"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                      <zone.icon className="w-4 h-4 text-purple-400" />
                      {zone.zone}
                    </h3>
                    <span className="text-xs font-mono text-purple-400 bg-purple-500/10 px-2.5 py-1 rounded-full w-fit">
                      {zone.custo}
                    </span>
                  </div>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                      <Clock className="w-3.5 h-3.5" />
                      Prazo: {zone.prazo}
                    </span>
                  </div>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {zone.details}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Prazos de Entrega */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-magenta-400" />
              Prazos de Entrega
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Os prazos de entrega contam-se a partir da data de expedição da
                encomenda, não da data de compra. A expedição ocorre no mesmo dia
                útil (para encomendas confirmadas até às 14h) ou no dia útil
                seguinte.
              </p>
              <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] overflow-hidden">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      <th className="text-left text-xs font-mono uppercase tracking-wider text-zinc-500 px-5 py-3">
                        Zona
                      </th>
                      <th className="text-left text-xs font-mono uppercase tracking-wider text-zinc-500 px-5 py-3">
                        Prazo Estimado
                      </th>
                      <th className="text-left text-xs font-mono uppercase tracking-wider text-zinc-500 px-5 py-3 hidden sm:table-cell">
                        Custo
                      </th>
                    </tr>
                  </thead>
                  <tbody className="text-zinc-400">
                    <tr className="border-b border-white/[0.04]">
                      <td className="px-5 py-3 text-white font-medium">
                        Portugal Continental
                      </td>
                      <td className="px-5 py-3">24–48 horas úteis</td>
                      <td className="px-5 py-3 hidden sm:table-cell">
                        Grátis (≥ €50) / €3,99
                      </td>
                    </tr>
                    <tr className="border-b border-white/[0.04]">
                      <td className="px-5 py-3 text-white font-medium">
                        Açores e Madeira
                      </td>
                      <td className="px-5 py-3">3–5 dias úteis</td>
                      <td className="px-5 py-3 hidden sm:table-cell">€7,99</td>
                    </tr>
                    <tr>
                      <td className="px-5 py-3 text-white font-medium">
                        União Europeia
                      </td>
                      <td className="px-5 py-3">3–7 dias úteis</td>
                      <td className="px-5 py-3 hidden sm:table-cell">
                        A partir de €9,99
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-zinc-500">
                Os prazos indicados são estimativas e podem variar em períodos de
                alta procura (ex.: Black Friday, Natal, lançamentos de
                consolas).
              </p>
            </div>
          </section>

          {/* Custos de Envio */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-green-400" />
              Custos de Envio
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                <strong className="text-white">
                  Envio gratuito em Portugal Continental
                </strong>{' '}
                para encomendas com valor igual ou superior a €50,00. Esta
                condição aplica-se automaticamente no checkout.
              </p>
              <ul className="space-y-2 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Portugal Continental:</strong>{' '}
                    Grátis para encomendas ≥ €50,00 — €3,99 para encomendas
                    inferiores
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Açores e Madeira:</strong>{' '}
                    €7,99 (taxa fixa para todas as ilhas)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-magenta-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">União Europeia:</strong>{' '}
                    A partir de €9,99 (calculado consoante o país de destino no
                    checkout)
                  </span>
                </li>
              </ul>
              <p className="text-xs text-zinc-500">
                Os custos de envio incluem IVA à taxa legal em vigor. Não são
                cobrados custos adicionais por manuseamento.
              </p>
            </div>
          </section>

          {/* Rastreamento */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Search className="w-5 h-5 text-orange-400" />
              Rastreamento de Encomendas
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Após a expedição da sua encomenda, receberá um email com o
                número de rastreamento e um link direto para o site do
                transportador. Poderá acompanhar o estado da sua entrega em
                tempo real.
              </p>
              <p>
                O rastreamento é atualizado automaticamente pelo transportador e
                pode apresentar alguma demora entre cada atualização. O estado
                &quot;Em trânsito&quot; indica que a encomenda se encontra a caminho
                do seu destino.
              </p>
            </div>
          </section>

          {/* Entregas Perdidas */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Package className="w-5 h-5 text-red-400" />
              Entregas Perdidas ou Não Recebidas
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Se a entrega não for bem-sucedida (não encontra ninguém no
                endereço), o transportador deixará um aviso de passagem com
                instruções para agendar uma nova entrega ou para recolha num
                ponto de recolha.
              </p>
              <p>
                Se não receber a encomenda dentro do prazo esperado ou se o
                rastreamento não apresentar atualizações há mais de 48 horas,
                contacte-nos através de{' '}
                <a
                  href="mailto:contato@ultrapixel.digital"
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  contato@ultrapixel.digital
                </a>{' '}
                com o número da sua encomenda. Abriremos um inquérito junto do
                transportador e manteremos o cliente informado do progresso.
              </p>
              <p>
                Se a encomenda for confirmada como perdida, procederemos ao
                reenvio ou ao reembolso integral do valor pago, conforme a
                preferência do cliente.
              </p>
            </div>
          </section>

          {/* Processo de Envio */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-6 flex items-center gap-2">
              <Truck className="w-5 h-5 text-purple-400" />
              Como Funciona o Envio
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {shippingSteps.map((item) => (
                <div
                  key={item.step}
                  className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-5"
                >
                  <span className="text-xs font-mono text-purple-500 mb-2 block">
                    PASSO {item.step}
                  </span>
                  <h3 className="text-sm font-semibold text-white mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  )
}