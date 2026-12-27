import { AlertCircle, CheckCircle2 } from 'lucide-react'
import { i18n } from '../data/i18n'

export function StatusBadge({ status, lang = 'en', size = 'md' }) {
  const t = i18n[lang]
  const isVerify = status === 'needs_verification'
  const label = isVerify
    ? t.status.needs_verification
    : status === 'aligned_authority'
      ? t.status.aligned_authority
      : t.status.aligned

  const sizing =
    size === 'sm'
      ? 'px-2.5 py-1 text-[0.76rem] gap-1.5'
      : 'px-3.5 py-1.5 text-[0.86rem] gap-2'

  return (
    <span
      className={`inline-flex items-center font-semibold rounded-full border leading-snug whitespace-nowrap ${sizing} ${
        isVerify
          ? 'bg-caution-soft text-caution-ink border-caution-line'
          : 'status-badge-aligned bg-accent-soft text-accent border-accent-line'
      }`}
    >
      {isVerify ? (
        <AlertCircle className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0 text-caution`} aria-hidden="true" />
      ) : (
        <CheckCircle2 className={`${size === 'sm' ? 'w-3.5 h-3.5' : 'w-4 h-4'} shrink-0`} aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  )
}
