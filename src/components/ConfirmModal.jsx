import { useEffect, useRef } from 'react'
import { AlertTriangle } from 'lucide-react'

export function ConfirmModal({ open, title, body, confirmLabel, cancelLabel, onConfirm, onCancel }) {
  const cancelRef = useRef(null)

  useEffect(() => {
    if (!open) return
    cancelRef.current?.focus()
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onCancel()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open, onCancel])

  if (!open) return null

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px] animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-surface border border-line shadow-editorial-lift p-6 space-y-5">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-caution-soft border border-caution-line flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5 text-caution" aria-hidden="true" />
          </div>
          <div className="space-y-1.5">
            <h2 id="confirm-modal-title" className="font-serif text-[1.28rem] font-medium text-ink leading-snug">
              {title}
            </h2>
            <p className="text-[0.92rem] text-ink-muted leading-relaxed">
              {body}
            </p>
          </div>
        </div>

        <div className="flex flex-col-reverse sm:flex-row justify-end gap-2.5 pt-2 border-t border-line">
          <button
            ref={cancelRef}
            type="button"
            onClick={onCancel}
            className="min-h-[44px] px-4 rounded-xl border border-line bg-surface hover:bg-canvas-alt text-ink text-[0.9rem] font-medium transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            id="confirm-modal-submit"
            onClick={onConfirm}
            className="min-h-[44px] px-4 rounded-xl bg-caution hover:bg-accent text-on-caution text-[0.9rem] font-semibold transition-colors cursor-pointer"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
