import { ArrowLeftRight, X } from 'lucide-react'
import demosData from '../data/demos.json'
import { i18n } from '../data/i18n'

export function DemoPill({ activeDemo, lang, onSwitchDemo, onExitDemo }) {
  if (!activeDemo) return null
  const t = i18n[lang]
  const otherDemo = demosData.find((d) => d.id !== activeDemo.id)

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-4 left-4 right-4 sm:right-auto sm:left-6 z-50 flex justify-center sm:justify-start pointer-events-none"
    >
      <div className="pointer-events-auto inline-flex flex-wrap items-center gap-2 pl-3.5 pr-2 py-2 rounded-full bg-canvas-alt/95 text-ink backdrop-blur-md shadow-floating-pill border border-line-strong/60 max-w-full">
        <span className="inline-flex items-center gap-2 text-[0.82rem] font-medium whitespace-nowrap">
          <span
            aria-hidden="true"
            className={`w-2 h-2 rounded-full ${
              activeDemo.status === 'needs_verification' ? 'bg-pink' : 'bg-accent'
            }`}
          />
          <span className="text-ink-subtle">{t.demo.activePrefix}</span>
          <strong className="font-semibold text-ink">{activeDemo.name}</strong>
        </span>

        {otherDemo && (
          <button
            type="button"
            id="demo-switch-btn"
            onClick={() => onSwitchDemo(otherDemo.id)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface hover:bg-line text-[0.76rem] font-medium text-ink transition-colors cursor-pointer whitespace-nowrap border border-line"
          >
            <ArrowLeftRight className="w-3 h-3" aria-hidden="true" />
            <span>{otherDemo.name}</span>
          </button>
        )}

        <button
          type="button"
          id="demo-exit-btn"
          onClick={onExitDemo}
          aria-label={t.demo.exit}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface hover:bg-caution-soft text-[0.76rem] font-medium text-ink-muted hover:text-caution-ink transition-colors cursor-pointer whitespace-nowrap border border-line"
        >
          <X className="w-3 h-3" aria-hidden="true" />
          <span className="hidden sm:inline">{t.demo.exit}</span>
        </button>
      </div>
    </div>
  )
}
