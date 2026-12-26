import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Accessibility,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ClipboardCheck,
  FileText,
  HeartHandshake,
  HelpCircle,
  Home as HomeIcon,
  Info,
  LifeBuoy,
  Lock,
  MinusCircle,
  RotateCcw,
  Search,
  Shield,
  ShoppingBag,
  Users,
  Wrench,
} from 'lucide-react'
import pathwaysData from '../data/pathways.json'
import districtsData from '../data/districts.json'
import statutes from '../data/statutes.json'
import stateCeilings from '../data/stateCeilings.json'
import { i18n, tText } from '../data/i18n'
import { StatusBadge } from '../components/StatusBadge'

const ICONS = {
  Users,
  Briefcase,
  Home: HomeIcon,
  ShoppingBag,
  Shield,
  HelpCircle,
  HeartHandshake,
  BookOpen,
  Accessibility,
  Wrench,
  Lock,
  LifeBuoy,
  FileText,
  MinusCircle,
  Search,
  ClipboardCheck,
  Info,
}

function TileOption({ selected, onClick, icon, title, helper, tag }) {
  const Icon = ICONS[icon] || HelpCircle
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onClick}
      className={`w-full text-left p-4 sm:p-5 rounded-xl border transition-all duration-200 flex items-start gap-4 cursor-pointer min-h-[72px] ${
        selected
          ? 'bg-accent-soft/75 border-accent shadow-xs'
          : 'bg-surface border-line hover:border-line-strong hover:bg-canvas-alt/40'
      }`}
    >
      <span
        className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
          selected
            ? 'bg-accent text-on-accent border-accent'
            : 'bg-canvas-alt text-ink-muted border-line'
        }`}
      >
        <Icon className="w-5 h-5" aria-hidden="true" />
      </span>

      <span className="flex-1 min-w-0">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-semibold text-[0.98rem] text-ink leading-snug">
            {title}
          </span>
          {tag && (
            <span className="px-2 py-0.5 rounded-full bg-canvas-alt border border-line text-[0.72rem] font-semibold text-ink-subtle whitespace-nowrap">
              {tag}
            </span>
          )}
        </span>
        <span className="block text-[0.87rem] text-ink-muted mt-1 leading-relaxed">
          {helper}
        </span>
      </span>

      <span
        aria-hidden="true"
        className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 mt-1 transition-all ${
          selected
            ? 'bg-accent border-accent text-on-accent'
            : 'border-line-strong bg-surface'
        }`}
      >
        {selected && <Check className="w-3.5 h-3.5 animate-check-pop" />}
      </span>
    </button>
  )
}

export function Eligibility({
  lang,
  answers,
  completedCheck,
  status,
  onUpdateAnswer,
  onComplete,
}) {
  const t = i18n[lang]
  const [step, setStep] = useState(completedCheck ? 5 : 1)
  const [whyOpenStep, setWhyOpenStep] = useState(null)
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(false)
  const whyOpen = whyOpenStep === step
  const setWhyOpen = (updater) => {
    setWhyOpenStep((prev) => {
      const open = prev === step
      const next = typeof updater === 'function' ? updater(open) : updater
      return next ? step : null
    })
  }

  const selectedSituation = pathwaysData.situations.find((s) => s.id === answers.situation)
  const selectedCategory = pathwaysData.categories.find((c) => c.id === answers.category)
  const selectedIncome = pathwaysData.incomeOptions.find((o) => o.id === answers.income)
  const selectedDistrict = districtsData.find((d) => d.id === answers.districtId)

  const canProceed =
    (step === 1 && Boolean(answers.situation)) ||
    (step === 2 && Boolean(answers.category)) ||
    (step === 3 && Boolean(answers.income)) ||
    step === 4

  const goNext = () => {
    if (step < 4 && canProceed) {
      setStep(step + 1)
    } else if (step === 4) {
      onComplete()
      setStep(5)
    }
  }

  const goBack = () => {
    if (step > 1) setStep(step - 1)
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Enter' && step <= 4 && canProceed) {
        const tag = document.activeElement?.tagName
        if (tag !== 'BUTTON' && tag !== 'A' && tag !== 'SELECT' && tag !== 'TEXTAREA') {
          goNext()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  })

  const relatedActs =
    statutes.relatedActs[answers.situation] || statutes.relatedActs.other

  const stateList = Array.from(new Set(districtsData.map((d) => d.state)))

  const summaryItems = [
    {
      label: lang === 'hi' ? 'स्थिति' : 'Situation',
      value: selectedSituation ? tText(selectedSituation.label, lang) : t.eligibility.notSelected,
      filled: Boolean(selectedSituation),
    },
    {
      label: lang === 'hi' ? 'धारा 12 श्रेणी' : 'Section 12 Category',
      value: selectedCategory ? tText(selectedCategory.label, lang) : t.eligibility.notSelected,
      filled: Boolean(selectedCategory),
    },
    {
      label: lang === 'hi' ? 'आय संदर्भ' : 'Income Context',
      value: selectedIncome ? tText(selectedIncome.label, lang) : t.eligibility.notSelected,
      filled: Boolean(selectedIncome),
    },
    {
      label: lang === 'hi' ? 'कार्यालय' : 'Office',
      value: selectedDistrict ? tText(selectedDistrict.name, lang) : t.eligibility.notSelected,
      filled: Boolean(selectedDistrict),
    },
  ]

  const isVerify = status === 'needs_verification'

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-view-enter">
      {/* Mobile collapsible selections pill */}
      {step <= 4 && (
        <div className="lg:hidden mb-6">
          <button
            type="button"
            onClick={() => setMobileSummaryOpen((v) => !v)}
            className="w-full flex items-center justify-between px-4 py-3 rounded-xl bg-surface border border-line text-[0.88rem] font-medium text-ink cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Lock className="w-4 h-4 text-accent" aria-hidden="true" />
              <span>{t.eligibility.summaryTitle}</span>
            </span>
            <ChevronDown
              className={`w-4 h-4 text-ink-subtle transition-transform ${mobileSummaryOpen ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {mobileSummaryOpen && (
            <div className="mt-2 p-4 rounded-xl bg-surface border border-line space-y-2.5 animate-fade-in">
              {summaryItems.map((it) => (
                <div key={it.label} className="text-[0.85rem]">
                  <span className="text-ink-subtle block text-[0.75rem] font-semibold uppercase tracking-[0.04em]">
                    {it.label}
                  </span>
                  <span className={it.filled ? 'text-ink font-medium' : 'text-ink-subtle italic'}>
                    {it.value}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Centered Reading Column */}
        <div className="lg:col-span-8 max-w-2xl w-full mx-auto lg:mx-0">
          {step <= 4 ? (
            <div key={step} className="animate-view-enter space-y-7">
              {/* Top progress chrome */}
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[0.8rem] font-semibold uppercase tracking-[0.06em] text-accent">
                    {t.eligibility.eyebrow}
                  </span>
                  <span className="text-[0.84rem] font-semibold text-ink-muted tabular-nums">
                    {t.eligibility.stepOf(step, 4)}
                  </span>
                </div>

                {/* Slim segmented progress bar */}
                <div className="grid grid-cols-4 gap-2" role="progressbar" aria-valuenow={step} aria-valuemin={1} aria-valuemax={4}>
                  {[1, 2, 3, 4].map((n) => (
                    <span
                      key={n}
                      className={`h-1.5 rounded-full transition-colors duration-300 ${
                        n <= step ? 'bg-accent' : 'bg-canvas-alt border border-line'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Question Heading */}
              <div className="space-y-2">
                <h1 className="font-serif text-[1.85rem] sm:text-[2.2rem] font-medium text-ink leading-[1.18]">
                  {step === 1 && t.eligibility.steps.situation.title}
                  {step === 2 && t.eligibility.steps.category.title}
                  {step === 3 && t.eligibility.steps.income.title}
                  {step === 4 && t.eligibility.steps.district.title}
                </h1>
                <p className="text-[0.98rem] text-ink-muted leading-relaxed">
                  {step === 1 && t.eligibility.steps.situation.subtitle}
                  {step === 2 && t.eligibility.steps.category.subtitle}
                  {step === 3 && t.eligibility.steps.income.subtitle}
                  {step === 4 && t.eligibility.steps.district.subtitle}
                </p>
              </div>

              {/* Step Content */}
              {step === 1 && (
                <div role="radiogroup" aria-label={t.eligibility.steps.situation.title} className="space-y-3">
                  {pathwaysData.situations.map((item) => (
                    <TileOption
                      key={item.id}
                      selected={answers.situation === item.id}
                      onClick={() => onUpdateAnswer('situation', item.id)}
                      icon={item.icon}
                      title={tText(item.label, lang)}
                      helper={tText(item.helper, lang)}
                      tag={item.statuteTag}
                    />
                  ))}
                </div>
              )}

              {step === 2 && (
                <div role="radiogroup" aria-label={t.eligibility.steps.category.title} className="space-y-3">
                  {pathwaysData.categories.map((item) => (
                    <TileOption
                      key={item.id}
                      selected={answers.category === item.id}
                      onClick={() => onUpdateAnswer('category', item.id)}
                      icon={item.icon}
                      title={tText(item.label, lang)}
                      helper={tText(item.helper, lang)}
                      tag={item.sectionClause}
                    />
                  ))}
                </div>
              )}

              {step === 3 && (
                <div role="radiogroup" aria-label={t.eligibility.steps.income.title} className="space-y-3">
                  {pathwaysData.incomeOptions.map((item) => (
                    <TileOption
                      key={item.id}
                      selected={answers.income === item.id}
                      onClick={() => onUpdateAnswer('income', item.id)}
                      icon={item.icon}
                      title={tText(item.label, lang)}
                      helper={tText(item.helper, lang)}
                    />
                  ))}
                </div>
              )}

              {step === 4 && (
                <div className="rounded-2xl bg-surface border border-line shadow-editorial p-6 space-y-5">
                  <div className="space-y-2">
                    <label htmlFor="elig-state" className="block text-[0.88rem] font-semibold text-ink">
                      {t.eligibility.steps.district.stateLabel}
                    </label>
                    <select
                      id="elig-state"
                      value={answers.state}
                      onChange={(e) => onUpdateAnswer('state', e.target.value)}
                      className="w-full min-h-[48px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.95rem]"
                    >
                      {stateList.map((st) => (
                        <option key={st} value={st}>
                          {st}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="elig-district" className="block text-[0.88rem] font-semibold text-ink">
                      {t.eligibility.steps.district.officeLabel}
                    </label>
                    <select
                      id="elig-district"
                      value={answers.districtId}
                      onChange={(e) => onUpdateAnswer('districtId', e.target.value)}
                      className="w-full min-h-[48px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.95rem]"
                    >
                      <option value="">{t.eligibility.steps.district.noneOption}</option>
                      {districtsData.map((d) => (
                        <option key={d.id} value={d.id}>
                          {tText(d.name, lang)} ({d.level})
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              )}

              {/* Micro-accordion: Why are we asking this? */}
              <div className="rounded-xl border border-line bg-canvas-alt/60 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setWhyOpen((v) => !v)}
                  aria-expanded={whyOpen}
                  className="w-full px-4 py-3 flex items-center justify-between text-left text-[0.88rem] font-medium text-ink-muted hover:text-ink cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2">
                    <Info className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <span>{t.eligibility.whyLabel}</span>
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${whyOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {whyOpen && (
                  <div className="px-4 pb-4 pt-0 text-[0.88rem] text-ink-muted leading-relaxed border-t border-line/60 mt-1 pt-3 animate-fade-in">
                    {step === 1 && t.eligibility.steps.situation.why}
                    {step === 2 && t.eligibility.steps.category.why}
                    {step === 3 && t.eligibility.steps.income.why}
                    {step === 4 && t.eligibility.steps.district.why}
                  </div>
                )}
              </div>

              {/* Navigation Actions */}
              <div className="flex items-center justify-between gap-4 pt-3 border-t border-line">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={goBack}
                    className="inline-flex items-center gap-2 min-h-[48px] px-4 rounded-xl text-ink-muted hover:text-ink hover:bg-canvas-alt font-medium text-[0.94rem] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{t.eligibility.back}</span>
                  </button>
                ) : (
                  <Link
                    to="/"
                    className="inline-flex items-center gap-2 min-h-[48px] px-3 rounded-xl text-ink-muted hover:text-ink font-medium text-[0.92rem]"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>{t.brand}</span>
                  </Link>
                )}

                <button
                  type="button"
                  id="elig-continue-btn"
                  disabled={!canProceed}
                  onClick={goNext}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-accent hover:bg-accent-hover disabled:opacity-45 disabled:cursor-not-allowed text-on-accent font-semibold text-[0.96rem] transition-colors cursor-pointer"
                >
                  <span>{step === 4 ? t.eligibility.seeNote : t.eligibility.continue}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ) : (
            /* Result Screen */
            <div className="animate-view-enter space-y-7">
              <div className="space-y-3">
                <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-accent">
                  {t.eligibility.result.eyebrow}
                </p>
                <StatusBadge status={status} lang={lang} />
                <h1 className="font-serif text-[2rem] sm:text-[2.35rem] font-medium text-ink leading-[1.15]">
                  {isVerify
                    ? t.eligibility.result.titleVerify
                    : t.eligibility.result.titleAligned}
                </h1>
              </div>

              {/* Plain-language breakdown card */}
              <div className="rounded-2xl bg-surface border border-line shadow-editorial divide-y divide-line overflow-hidden">
                <div className="p-6 space-y-2">
                  <h2 className="font-serif text-[1.22rem] font-medium text-ink">
                    {t.eligibility.result.whyTitle}
                  </h2>
                  <p className="text-[0.95rem] text-ink-muted leading-relaxed">
                    {isVerify
                      ? t.eligibility.result.verifyExplain
                      : t.eligibility.result.alignedExplain}
                  </p>
                </div>

                <div className="p-6 space-y-2 bg-canvas-alt/45">
                  <h2 className="font-serif text-[1.22rem] font-medium text-ink">
                    {t.eligibility.result.verifyTitle}
                  </h2>
                  <p className="text-[0.93rem] text-ink-muted leading-relaxed">
                    {t.eligibility.result.verifyBody}
                  </p>
                  {(() => {
                    const match = stateCeilings.states.find((s) => s.state === answers.state)
                    return (
                      <p className="text-[0.86rem] text-ink font-medium pt-1">
                        {match
                          ? `NALSA published limit for ${match.state} (u/s 12(h)): ${match.limit} per annum (Supreme Court: ${stateCeilings.supremeCourtLimit}).`
                          : `Supreme Court limit (u/s 12(h)): ${stateCeilings.supremeCourtLimit}.`}{' '}
                        Under NALSA Regulations 2010 Reg. 7(2), decisions are taken within 7 days of receipt.
                      </p>
                    )
                  })()}
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="font-sans text-[0.78rem] font-semibold uppercase tracking-[0.07em] text-ink-subtle">
                    {t.eligibility.result.relatedTitle}
                  </h3>
                  <ul className="space-y-2">
                    {relatedActs.map((ref, idx) => (
                      <li
                        key={idx}
                        className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 text-[0.9rem]"
                      >
                        <span className="font-semibold text-ink">{ref.act}</span>
                        <span className="text-accent font-medium text-[0.82rem]">{ref.section}</span>
                        <span className="text-ink-muted">— {ref.title}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                <Link
                  to="/checklist"
                  id="result-checklist-btn"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-[0.96rem] transition-colors"
                >
                  <span>{t.eligibility.result.ctaChecklist}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/districts"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 rounded-xl bg-surface hover:bg-canvas-alt border border-line text-ink font-semibold text-[0.94rem] transition-colors"
                >
                  <span>{t.eligibility.result.ctaDistricts}</span>
                </Link>
                <Link
                  to="/referral"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl text-accent hover:bg-accent-soft font-semibold text-[0.92rem] transition-colors"
                >
                  <span>{t.eligibility.result.ctaReferral}</span>
                </Link>
              </div>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex items-center gap-2 text-[0.88rem] font-medium text-ink-muted hover:text-ink cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t.eligibility.result.restart}</span>
              </button>
            </div>
          )}
        </div>

        {/* Desktop Compact Summary Rail */}
        <aside className="hidden lg:block lg:col-span-4 lg:sticky lg:top-24">
          <div className="rounded-2xl bg-surface border border-line shadow-editorial p-6 space-y-5">
            <div className="flex items-center justify-between gap-2 pb-3 border-b border-line">
              <h2 className="font-serif text-[1.18rem] font-medium text-ink">
                {t.eligibility.summaryTitle}
              </h2>
              <Lock className="w-4 h-4 text-accent" aria-hidden="true" />
            </div>

            <dl className="space-y-4">
              {summaryItems.map((it) => (
                <div key={it.label} className="space-y-0.5">
                  <dt className="text-[0.74rem] font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                    {it.label}
                  </dt>
                  <dd className={`text-[0.9rem] leading-snug ${it.filled ? 'text-ink font-medium' : 'text-ink-subtle italic'}`}>
                    {it.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="pt-3 border-t border-line flex items-center gap-2 text-[0.8rem] text-ink-subtle font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" aria-hidden="true" />
              <span>{t.eligibility.staysLocal}</span>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
