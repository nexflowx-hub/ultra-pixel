'use client'

import { Printer } from 'lucide-react'

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-xs text-zinc-400 hover:text-white hover:bg-white/10 transition-all print:hidden"
    >
      <Printer className="w-3.5 h-3.5" />
      Imprimir
    </button>
  )
}