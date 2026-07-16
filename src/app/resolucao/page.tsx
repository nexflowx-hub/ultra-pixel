import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft, Scale, Clock, FileText, AlertTriangle, Ban } from 'lucide-react'
import { PrintButton } from '@/components/store/PrintButton'

export const metadata: Metadata = {
  title: 'Direito de Livre Resolução (14 Dias) — UltraPixel',
  description:
    'Direito de livre resolução em 14 dias ao abrigo do DL 24/2014 e Diretiva Europeia 2011/83/UE. Formulário de resolução incluído. Greenpocket, NIPC PT516259342.',
  keywords: [
    'direito de resolução',
    'livre resolução 14 dias',
    'DL 24/2014',
    'Diretiva 2011/83/UE',
    'formulário resolução',
    'desistir compra online',
    'direitos do consumidor',
    'resolução contrato online',
    'reembolso 14 dias',
  ],
  openGraph: {
    type: 'website',
    locale: 'pt_PT',
    url: 'https://ultrapixel.digital/resolucao',
    title: 'Direito de Livre Resolução (14 Dias) — UltraPixel',
    description:
      'Informação sobre o direito de livre resolução em 14 dias. Formulário e instruções ao abrigo do DL 24/2014.',
    siteName: 'UltraPixel.digital',
    images: [
      {
        url: '/images/hero/hero-bg.png',
        width: 1152,
        height: 864,
        alt: 'Direito de Livre Resolução — UltraPixel.digital',
      },
    ],
  },
  alternates: {
    canonical: 'https://ultrapixel.digital/resolucao',
  },
}

export default function ResolucaoPage() {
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
            <Scale className="w-6 h-6 text-purple-500" />
            <span className="text-xs font-mono uppercase tracking-widest text-zinc-500">
              Direitos do Consumidor
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gradient-ultra mb-4">
            Direito de Livre Resolução (14 Dias)
          </h1>
          <p className="text-sm text-zinc-400 leading-relaxed max-w-2xl">
            Informação pré-contratual sobre o direito de livre resolução, ao
            abrigo do Decreto-Lei n.º 24/2014, de 14 de fevereiro, e da
            Diretiva Europeia 2011/83/UE.
          </p>
        </header>

        <article className="space-y-8">
          {/* Informação Pré-contratual */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <FileText className="w-5 h-5 text-purple-400" />
              Informação Pré-contratual
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                A <strong className="text-white">Greenpocket, Unipessoal Lda.</strong>, com o NIPC{' '}
                <strong className="text-white">PT516259342</strong> (VIES: PT516259342), com sede na
                Estrada do Cardal, Nº 21, Rcd Sátão, 3560-133 Sátão, Viseu, capital social de
                € 5.000,00, informa o consumidor, nos termos do n.º 1 do artigo
                10.º do Decreto-Lei n.º 24/2014, de 14 de fevereiro, do
                seguinte:
              </p>
              <p>
                O consumidor tem o direito de resolver o contrato à distância no
                prazo de 14 dias a contar do dia em que o consumidor ou um
                terceiro por este indicado, que não seja o transportador,
                adquira a posse física dos bens.
              </p>
              <p>
                Para exercer o direito de resolução, o consumidor deve
                notificar a sua decisão à UltraPixel.digital através de uma
                declaração inequívoca (por exemplo, por carta enviada para a
                morada da empresa ou por email para{' '}
                <a
                  href="mailto:contato@ultrapixel.digital"
                  className="text-purple-400 hover:text-purple-300 transition-colors"
                >
                  contato@ultrapixel.digital
                </a>
                ). Pode utilizar o modelo de formulário de resolução abaixo.
              </p>
            </div>
          </section>

          {/* Prazo de 14 Dias */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Prazo de 14 Dias
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <div className="rounded-xl bg-purple-500/[0.06] border border-purple-500/20 p-5 text-center">
                <p className="text-4xl font-bold text-gradient-ultra mb-2">
                  14 DIAS
                </p>
                <p className="text-sm text-zinc-400">
                  Prazo legal para exercer o direito de livre resolução
                </p>
              </div>
              <p>
                O prazo de 14 dias conta-se a partir da data em que o consumidor
                (ou terceiro por este indicado) <strong className="text-white">adquire a posse física dos bens</strong>.
                O produto deve ser devolvido no prazo máximo de 14 dias a contar
                da data em que o consumidor comunicou a sua decisão de resolução.
              </p>
              <p>
                Se o consumidor receber vários bens encomendados numa só
                encomenda, mas os bens forem entregues separadamente, o prazo
                conta-se a partir do dia em que o consumidor adquirir a posse
                física do último bem.
              </p>
              <div className="rounded-xl bg-yellow-500/[0.06] border border-yellow-500/20 p-4">
                <p className="text-sm text-yellow-400 font-medium mb-1 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  Importante
                </p>
                <p className="text-sm text-zinc-400">
                  O consumidor é responsável pela diminuição do valor dos bens
                  resultante de uma manipulação dos mesmos que não seja
                  estritamente necessária para verificar a natureza, as
                  características e o funcionamento dos bens.
                </p>
              </div>
            </div>
          </section>

          {/* Como Exercer o Direito */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Como Exercer o Direito de Resolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Para exercer o direito de livre resolução, o consumidor deve:
              </p>
              <div className="space-y-4 mt-2">
                {[
                  {
                    step: '1',
                    title: 'Comunicar a decisão',
                    desc: 'Envie uma declaração inequívoca de resolução para contato@ultrapixel.digital ou utilize o modelo de formulário abaixo. Pode também enviar por correio registado para a morada da empresa.',
                  },
                  {
                    step: '2',
                    title: 'Enviar o produto',
                    desc: 'Proceda ao envio do produto dentro do prazo de 14 dias, na embalagem original, com todos os acessórios e documentação. Os custos de envio da devolução são da responsabilidade do consumidor.',
                  },
                  {
                    step: '3',
                    title: 'Aguardar o reembolso',
                    desc: 'O reembolso será processado no prazo de 14 dias após a receção do produto devolvido, incluindo os custos de entrega iniciais. O reembolso é efetuado pelo mesmo meio de pagamento utilizado na compra.',
                  },
                ].map((item, index) => (
                  <div key={item.step} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-purple-500/20 border border-purple-500/30 flex items-center justify-center text-xs font-mono text-purple-400 flex-shrink-0">
                        {item.step}
                      </div>
                      {index < 2 && (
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

          {/* Exceções */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
              <Ban className="w-5 h-5 text-red-400" />
              Exceções ao Direito de Resolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Nos termos do artigo 10.º do Decreto-Lei n.º 24/2014, o direito
                de livre resolução <strong className="text-white">não se aplica</strong> aos seguintes
                contratos:
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea a):</strong> A prestação de serviços quando estes
                    tenham sido completamente executados, após o consentimento
                    prévio do consumidor.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea c):</strong> O fornecimento de bens confeccionados
                    de acordo com as especificações do consumidor ou
                    claramente personalizados.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea d):</strong> O fornecimento de bens suscetíveis de
                    deterioração ou prazo de validade expirado.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea e):</strong> O fornecimento de bens selados que
                    não sejam adequados a serem devolvidos por razões de
                    proteção da saúde ou de higiene e que tenham sido abertos
                    após a entrega.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea f):</strong> O fornecimento de bens que, por
                    estarem misturados com outros bens, não possam ser separados.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Alínea i):</strong> O fornecimento de conteúdo digital que
                    não seja fornecido em suporte material, quando a execução
                    tenha começado com o consentimento prévio do consumidor.
                  </span>
                </li>
              </ul>
              <p className="text-xs text-zinc-500 mt-2">
                Na UltraPixel.digital, os gift cards e códigos digitais estão
                excluídos do direito de resolução ao abrigo da alínea i).
              </p>
            </div>
          </section>

          {/* Modelo de Formulário */}
          <section className="glass rounded-2xl p-6 md:p-8" id="formulario">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <FileText className="w-5 h-5 text-green-400" />
                Modelo de Formulário de Resolução
              </h2>
              <PrintButton />
            </div>

            <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] p-6 md:p-8 print:border print:border-black print:bg-white">
              <h3 className="text-center text-sm font-semibold text-white mb-6 print:text-black">
                FORMULÁRIO DE RESOLUÇÃO DO CONTRATO
              </h3>
              <p className="text-sm text-zinc-400 leading-relaxed mb-6 print:text-black">
                (Preencha e envie este formulário apenas se desejar resolver o
                contrato)
              </p>

              <div className="space-y-4 text-sm text-zinc-400 print:text-black">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-zinc-500 mb-1 print:text-gray-600">Para (empresa):</p>
                    <p className="text-white font-medium print:text-black">Greenpocket, Unipessoal Lda.</p>
                    <p>Estrada do Cardal, Nº 21, Rcd Sátão</p>
                    <p>3560-133 Sátão, Viseu</p>
                    <p>Email: contato@ultrapixel.digital</p>
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 mb-1 print:text-gray-600">De (consumidor):</p>
                    <div className="space-y-2">
                      <div className="border-b border-dashed border-white/[0.1] pb-1 print:border-gray-300">
                        <p className="text-xs text-zinc-600">Nome completo:</p>
                        <p className="h-5" />
                      </div>
                      <div className="border-b border-dashed border-white/[0.1] pb-1 print:border-gray-300">
                        <p className="text-xs text-zinc-600">Morada:</p>
                        <p className="h-5" />
                      </div>
                      <div className="border-b border-dashed border-white/[0.1] pb-1 print:border-gray-300">
                        <p className="text-xs text-zinc-600">Código Postal / Localidade:</p>
                        <p className="h-5" />
                      </div>
                      <div className="border-b border-dashed border-white/[0.1] pb-1 print:border-gray-300">
                        <p className="text-xs text-zinc-600">Email / Telefone:</p>
                        <p className="h-5" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-4 print:border-gray-300">
                  <p className="text-xs text-zinc-500 mb-2 print:text-gray-600">Declaração de resolução:</p>
                  <p className="leading-relaxed mb-3">
                    Pela presente, declaro que resolvo o meu contrato de compra
                    relativo à(às) seguinte(s) encomenda(s):
                  </p>
                  <div className="border-b border-dashed border-white/[0.1] pb-3 print:border-gray-300">
                    <p className="text-xs text-zinc-600">Número da encomenda:</p>
                    <p className="h-5" />
                  </div>
                  <div className="border-b border-dashed border-white/[0.1] pb-3 mt-2 print:border-gray-300">
                    <p className="text-xs text-zinc-600">Produto(s) devolvido(s):</p>
                    <p className="h-10" />
                  </div>
                  <div className="border-b border-dashed border-white/[0.1] pb-3 mt-2 print:border-gray-300">
                    <p className="text-xs text-zinc-600">Data da encomenda:</p>
                    <p className="h-5" />
                  </div>
                  <div className="border-b border-dashed border-white/[0.1] pb-3 mt-2 print:border-gray-300">
                    <p className="text-xs text-zinc-600">Data de receção do produto:</p>
                    <p className="h-5" />
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-4 print:border-gray-300">
                  <div className="border-b border-dashed border-white/[0.1] pb-3 print:border-gray-300">
                    <p className="text-xs text-zinc-600 mb-1">Motivo da devolução (opcional):</p>
                    <p className="h-12" />
                  </div>
                </div>

                <div className="border-t border-white/[0.06] pt-4 mt-4 print:border-gray-300">
                  <p className="text-sm leading-relaxed mb-4">
                    Data: ____ / ____ / ____________
                  </p>
                  <p className="text-sm leading-relaxed">
                    Assinatura do consumidor (se enviado em suporte de papel):
                  </p>
                  <div className="mt-2 mb-6 border-b border-dashed border-white/[0.1] pb-8 print:border-gray-300" />
                </div>

                <div className="rounded-xl bg-purple-500/[0.06] border border-purple-500/20 p-4 print:bg-purple-50 print:border-purple-300">
                  <p className="text-sm text-zinc-400 print:text-black">
                    <strong className="text-white print:text-black">Instruções:</strong> Preencha este
                    formulário e envie-o por email para{' '}
                    <a
                      href="mailto:contato@ultrapixel.digital"
                      className="text-purple-400 hover:text-purple-300 transition-colors print:text-purple-600 print:underline"
                    >
                      contato@ultrapixel.digital
                    </a>{' '}
                    ou por correio registado para a morada indicada acima.
                    Enviar o produto no prazo de 14 dias a contar da data desta
                    comunicação.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Consequências da Resolução */}
          <section className="glass rounded-2xl p-6 md:p-8">
            <h2 className="text-lg font-semibold text-white mb-4">
              Consequências da Resolução
            </h2>
            <div className="text-sm text-zinc-400 leading-relaxed space-y-4">
              <p>
                Em caso de resolução, as partes devem restituir-se mutuamente o
                que receberam (artigo 14.º do DL 24/2014):
              </p>
              <ul className="space-y-3 ml-4">
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Reembolso integral:</strong> a UltraPixel.digital
                    reembolsará todos os pagamentos recebidos, incluindo os
                    custos de entrega, no prazo de 14 dias a contar da data de
                    receção do produto devolvido.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Meio de reembolso:</strong> o reembolso é efetuado pelo
                    mesmo meio de pagamento utilizado pelo consumidor na compra
                    (cartão, MB Way, PayPal).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Custos de devolução:</strong> o consumidor é responsável
                    pelos custos diretos da devolução do bem, salvo se a
                    UltraPixel.digital tiver declarado que os assume.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-400 mt-1.5 text-[8px]">●</span>
                  <span>
                    <strong className="text-white">Responsabilidade pelo valor:</strong> o consumidor é
                    responsável pela diminuição do valor dos bens apenas se esta
                    resultar de uma manipulação que vá além do necessário para
                    verificar a natureza, características e funcionamento dos
                    bens.
                  </span>
                </li>
              </ul>
            </div>
          </section>
        </article>
      </div>
    </main>
  )
}