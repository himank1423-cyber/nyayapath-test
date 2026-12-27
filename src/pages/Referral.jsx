import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  PenLine,
  Phone,
  Printer,
  Trash2,
} from 'lucide-react'
import districtsData from '../data/districts.json'
import pathwaysData from '../data/pathways.json'
import { i18n, tText } from '../data/i18n'
import { StatusBadge } from '../components/StatusBadge'
import { BrandMark } from '../components/BrandMark'

export function Referral({
  lang,
  state,
  activeDemo,
  status,
  onOpenClearModal,
  onNotify,
}) {
  const t = i18n[lang]
  const [copied, setCopied] = useState(false)
  const [now] = useState(() => new Date())

  const selectedOffice =
    districtsData.find((d) => d.id === state.selectedDistrictId) || null
  const selectedSituation =
    pathwaysData.situations.find((s) => s.id === state.answers.situation) || null
  const selectedCategoryIds =
    Array.isArray(state.answers.categories) && state.answers.categories.length > 0
      ? state.answers.categories
      : state.answers.category
        ? [state.answers.category]
        : []
  const selectedCategories = pathwaysData.categories.filter((c) =>
    selectedCategoryIds.includes(c.id)
  )

  const visibleItems = state.checklist.filter((i) => !i.hidden)
  const readyItems = visibleItems.filter((i) => i.checked)
  const pendingItems = visibleItems.filter((i) => !i.checked)

  const preparedDate = new Intl.DateTimeFormat(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(now)

  const statusText =
    status === 'needs_verification'
      ? t.status.needs_verification
      : status === 'aligned_authority'
        ? t.status.aligned_authority
        : t.status.aligned

  const pathwayText = activeDemo
    ? tText(activeDemo.pathwayNote, lang)
    : selectedCategories.length > 0
      ? selectedCategories
          .map((c) => `${tText(c.label, lang)} (${c.sectionClause})`)
          .join(' · ')
      : t.eligibility.notSelected

  const buildSummaryText = () => {
    const lines = [
      t.referral.sheetTitle,
      t.referral.sheetSubtitle,
      activeDemo ? `[${t.demo.stamp} — ${activeDemo.name}]` : '',
      `${t.referral.generatedOn}: ${preparedDate}`,
      '',
      `${t.referral.pathwayLabel}: ${pathwayText}`,
      `Note: ${statusText}`,
      selectedSituation ? `${t.referral.situationLabel}: ${tText(selectedSituation.label, lang)}` : '',
      '',
      `${t.referral.officeLabel}: ${
        selectedOffice
          ? `${tText(selectedOffice.name, lang)} (${selectedOffice.portalLabel}, last verified ${selectedOffice.lastVerified})`
          : t.referral.noOffice
      }`,
      '',
      `${t.referral.readyHeading} (${readyItems.length}):`,
      ...(readyItems.length
        ? readyItems.map((i) => `- [x] ${tText(i.title, lang)}${i.note ? ` (Note: ${i.note})` : ''}`)
        : [`- ${t.referral.noneInList}`]),
      '',
      `${t.referral.pendingHeading} (${pendingItems.length}):`,
      ...(pendingItems.length
        ? pendingItems.map((i) => `- [ ] ${tText(i.title, lang)}${i.note ? ` (Note: ${i.note})` : ''}`)
        : [`- ${t.referral.noneInList}`]),
      '',
      'Official Portals: https://nalsa.gov.in/ | https://madhyapradesh.nalsa.gov.in/ | Helpline: 15100',
    ].filter((l, i, arr) => !(l === '' && arr[i - 1] === ''))

    return lines.join('\n')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummaryText())
      setCopied(true)
      onNotify(t.referral.copyToast)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      onNotify(t.referral.copyToast)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-view-enter">
      {/* Page header (hidden on print) */}
      <header className="no-print max-w-3xl space-y-2.5 mb-8">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-accent">
          {t.referral.eyebrow}
        </p>
        <h1 className="font-serif text-[2.1rem] sm:text-[2.6rem] font-medium text-ink leading-tight">
          {t.referral.title}
        </h1>
        <p className="text-[1rem] text-ink-muted leading-relaxed">
          {t.referral.lead}
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column (62%) — Paper-Ready Intake Prep Summary Sheet */}
        <div className="print-sheet-wrapper lg:col-span-8">
          <article className="print-sheet rounded-2xl bg-surface border border-line shadow-editorial overflow-hidden">
            {/* Subtle top accent stripe */}
            <div className="h-1.5 bg-accent" aria-hidden="true" />

            <div className="p-6 sm:p-8 lg:p-10 space-y-7">
              {/* Sheet Header */}
              <div className="print-avoid-break flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
                <div className="space-y-2">
                  <BrandMark className="w-6 h-6" wordmark={t.brand} />
                  <h2 className="font-serif text-[1.55rem] sm:text-[1.75rem] font-medium text-ink leading-snug">
                    {t.referral.sheetTitle}
                  </h2>
                  <p className="text-[0.84rem] text-ink-subtle leading-snug">
                    {t.referral.sheetSubtitle}
                  </p>
                </div>

                <div className="sm:text-right space-y-2 shrink-0">
                  <p className="text-[0.82rem] text-ink-subtle tabular-nums">
                    <span className="block font-semibold uppercase tracking-[0.05em] text-[0.7rem]">
                      {t.referral.generatedOn}
                    </span>
                    <span className="text-ink font-medium">{preparedDate}</span>
                  </p>
                  {activeDemo && (
                    <span className="inline-block px-2.5 py-1 rounded-md bg-caution-soft border border-caution-line text-caution-ink text-[0.72rem] font-bold tracking-[0.05em] uppercase">
                      {t.demo.stamp} · {activeDemo.name}
                    </span>
                  )}
                </div>
              </div>

              {/* Pathway & Office Metadata */}
              <div className="print-avoid-break grid grid-cols-1 sm:grid-cols-2 gap-6 pb-6 border-b border-line">
                <div className="space-y-2">
                  <h3 className="font-sans text-[0.74rem] font-semibold uppercase tracking-[0.07em] text-ink-subtle">
                    {t.referral.pathwayLabel}
                  </h3>
                  <StatusBadge status={status} lang={lang} size="sm" />
                  <p className="text-[0.92rem] text-ink font-medium leading-snug pt-0.5">
                    {pathwayText}
                  </p>
                  {selectedSituation && (
                    <p className="text-[0.84rem] text-ink-muted">
                      {t.referral.situationLabel}: {tText(selectedSituation.label, lang)}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans text-[0.74rem] font-semibold uppercase tracking-[0.07em] text-ink-subtle">
                    {t.referral.officeLabel}
                  </h3>
                  {selectedOffice ? (
                    <div className="space-y-1">
                      <p className="text-[0.95rem] font-semibold text-ink">
                        {tText(selectedOffice.name, lang)}
                      </p>
                      <p className="text-[0.84rem] text-ink-muted tabular-nums">
                        {selectedOffice.portalLabel} · {selectedOffice.phone || '15100'}
                      </p>
                      <p className="text-[0.78rem] text-ink-subtle tabular-nums">
                        {t.districts.lastVerified}: {selectedOffice.lastVerified}
                        {selectedOffice.isSample ? ` · ${t.districts.sampleBadge}` : ''}
                      </p>
                    </div>
                  ) : (
                    <p className="text-[0.9rem] text-ink-muted leading-snug">
                      {t.referral.noOffice}
                    </p>
                  )}
                </div>
              </div>

              {/* Two Tidy Lists: Marked Ready & Still to Prepare */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div className="print-avoid-break space-y-3">
                  <h3 className="font-serif text-[1.18rem] font-medium text-accent flex items-center justify-between border-b border-line pb-1.5">
                    <span>{t.referral.readyHeading}</span>
                    <span className="text-[0.86rem] tabular-nums">{readyItems.length}</span>
                  </h3>
                  {readyItems.length > 0 ? (
                    <ul className="space-y-2.5">
                      {readyItems.map((item) => (
                        <li key={item.id} className="text-[0.88rem] space-y-0.5">
                          <div className="flex items-start gap-2 text-ink font-medium">
                            <Check className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                            <span>{tText(item.title, lang)}</span>
                          </div>
                          {item.note && (
                            <p className="pl-6 text-[0.8rem] text-ink-muted italic">
                              {item.note}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[0.86rem] text-ink-subtle italic">
                      {t.referral.noneInList}
                    </p>
                  )}
                </div>

                <div className="print-avoid-break space-y-3">
                  <h3 className="font-serif text-[1.18rem] font-medium text-ink flex items-center justify-between border-b border-line pb-1.5">
                    <span>{t.referral.pendingHeading}</span>
                    <span className="text-[0.86rem] text-ink-subtle tabular-nums">{pendingItems.length}</span>
                  </h3>
                  {pendingItems.length > 0 ? (
                    <ul className="space-y-2.5">
                      {pendingItems.map((item) => (
                        <li key={item.id} className="text-[0.88rem] space-y-0.5">
                          <div className="flex items-start gap-2 text-ink">
                            <span
                              aria-hidden="true"
                              className="w-3.5 h-3.5 rounded-[3px] border border-line-strong mt-1 shrink-0"
                            />
                            <span>{tText(item.title, lang)}</span>
                          </div>
                          {item.note && (
                            <p className="pl-5.5 text-[0.8rem] text-ink-muted italic">
                              {item.note}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-[0.86rem] text-ink-subtle italic">
                      {t.referral.noneInList}
                    </p>
                  )}
                </div>
              </div>

              {/* Questions to ask the intake desk */}
              <div className="print-avoid-break pt-6 border-t border-line space-y-3">
                <h3 className="font-serif text-[1.18rem] font-medium text-ink">
                  {t.referral.questionsHeading}
                </h3>
                <ol className="list-decimal list-inside space-y-1.5 text-[0.88rem] text-ink-muted leading-relaxed">
                  {t.referral.defaultQuestions.map((q, idx) => (
                    <li key={idx}>{q}</li>
                  ))}
                </ol>
              </div>

              {/* Non-advice footer strip */}
              <footer className="print-avoid-break rounded-xl bg-caution-soft/75 border border-caution-line p-4 text-[0.8rem] text-caution-ink leading-relaxed">
                {t.referral.sheetFooter}
              </footer>
            </div>
          </article>
        </div>

        {/* Right Column (38%) — Calm Sticky Action Stack */}
        <aside className="no-print lg:col-span-4 lg:sticky lg:top-24 space-y-5">
          <div className="rounded-2xl bg-surface border border-line shadow-editorial p-5 space-y-3">
            <button
              type="button"
              id="referral-print-btn"
              onClick={handlePrint}
              className="w-full min-h-[48px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-[0.95rem] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>{t.referral.printBtn}</span>
            </button>

            <button
              type="button"
              id="referral-copy-btn"
              onClick={handleCopy}
              className="w-full min-h-[48px] px-5 rounded-xl bg-surface hover:bg-canvas-alt border border-line text-ink font-semibold text-[0.93rem] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-accent" aria-hidden="true" />
                  <span className="text-accent">{t.referral.copiedBtn}</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-ink-muted" aria-hidden="true" />
                  <span>{t.referral.copyBtn}</span>
                </>
              )}
            </button>
            <button
              type="button"
              id="referral-download-btn"
              onClick={() => {
                const blob = new Blob([buildSummaryText()], { type: 'text/plain;charset=utf-8' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = 'nyayapath-intake-summary.txt'
                document.body.appendChild(a)
                a.click()
                a.remove()
                URL.revokeObjectURL(url)
                onNotify(t.referral.downloadToast)
              }}
              className="w-full min-h-[48px] px-5 rounded-xl bg-caution-soft hover:bg-caution-line/40 border border-caution-line text-caution-ink font-semibold text-[0.93rem] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <Download className="w-4 h-4 text-caution" aria-hidden="true" />
              <span>{t.referral.downloadBtn}</span>
            </button>
          </div>

          {/* Direct Official Referrals Card */}
          <div className="rounded-2xl bg-surface border border-line shadow-editorial p-5 space-y-4">
            <div className="space-y-1">
              <h2 className="font-serif text-[1.22rem] font-medium text-ink">
                {t.referral.officialCardTitle}
              </h2>
              <p className="text-[0.83rem] text-ink-subtle leading-snug">
                {t.referral.officialCardSub}
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="https://nalsa.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-canvas hover:bg-accent-soft/60 border border-line hover:border-accent-line transition-colors"
              >
                <div>
                  <span className="block text-[0.9rem] font-semibold text-ink">nalsa.gov.in</span>
                  <span className="block text-[0.76rem] text-ink-subtle">National Legal Services Authority</span>
                </div>
                <ExternalLink className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              </a>

              <a
                href="https://madhyapradesh.nalsa.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-canvas hover:bg-accent-soft/60 border border-line hover:border-accent-line transition-colors"
              >
                <div>
                  <span className="block text-[0.9rem] font-semibold text-ink">madhyapradesh.nalsa.gov.in</span>
                  <span className="block text-[0.76rem] text-ink-subtle">MPSLSA Official Portal</span>
                </div>
                <ExternalLink className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              </a>

              <a
                href="tel:15100"
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-accent-soft border border-accent-line hover:bg-accent-line/40 transition-colors"
              >
                <div>
                  <span className="block text-[0.92rem] font-semibold text-accent tabular-nums">15100</span>
                  <span className="block text-[0.76rem] text-ink-muted">{t.footer.helplineLabel}</span>
                </div>
                <Phone className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-2 px-1 text-[0.88rem]">
            <Link
              to="/checklist"
              className="inline-flex items-center gap-2 text-ink-muted hover:text-accent font-medium py-1"
            >
              <PenLine className="w-4 h-4" aria-hidden="true" />
              <span>{t.referral.editChecklist}</span>
            </Link>
            <button
              type="button"
              onClick={onOpenClearModal}
              className="inline-flex items-center gap-2 text-caution-ink hover:text-caution font-medium py-1 text-left cursor-pointer"
            >
              <Trash2 className="w-4 h-4 text-caution" aria-hidden="true" />
              <span>{t.referral.startOverClear}</span>
            </button>
          </div>
        </aside>
      </div>
    </div>
  )
}
