import { CheckCircle2 } from 'lucide-react'

export function Toast({ message }) {
  if (!message) return null
  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-20 right-4 sm:right-6 z-50 animate-view-enter"
    >
      <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-surface border border-accent-line text-ink shadow-editorial-lift text-[0.86rem] font-medium">
        <CheckCircle2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
        <span>{message}</span>
      </div>
    </div>
  )
}
