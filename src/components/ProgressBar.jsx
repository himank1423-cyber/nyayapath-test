export function ProgressBar({ value = 0, max = 100, label, className = '' }) {
  const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((value / max) * 100))) : 0

  return (
    <div className={className}>
      {label && (
        <div className="flex items-center justify-between gap-3 mb-2 text-[0.85rem]">
          <span className="font-medium text-ink-muted">{label}</span>
          <span className="font-semibold text-ink tabular-nums">{pct}%</span>
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        className="h-2 w-full rounded-full bg-canvas-alt border border-line overflow-hidden"
      >
        <div
          className="h-full rounded-full bg-accent transition-all duration-300 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
