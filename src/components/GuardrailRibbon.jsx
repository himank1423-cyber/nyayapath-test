import { Scale } from 'lucide-react'

export function GuardrailRibbon({ text }) {
  return (
    <div
      role="note"
      className="no-print bg-caution-soft border-b border-caution-line text-caution-ink"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-center gap-2 text-[0.78rem] sm:text-[0.82rem] leading-snug text-center font-medium">
        <Scale className="w-3.5 h-3.5 shrink-0 text-caution" aria-hidden="true" />
        <span>{text}</span>
      </div>
    </div>
  )
}
