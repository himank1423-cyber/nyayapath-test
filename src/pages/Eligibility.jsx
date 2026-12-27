import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Accessibility,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  ClipboardCheck,
  ExternalLink,
  FileText,
  HeartHandshake,
  HelpCircle,
  Home as HomeIcon,
  Info,
  Landmark,
  LifeBuoy,
  Lock,
  MinusCircle,
  Phone,
  RotateCcw,
  Scale,
  Search,
  Shield,
  ShoppingBag,
  Smartphone,
  Users,
  Wrench,
} from 'lucide-react'
import pathwaysData from '../data/pathways.json'
import districtsData from '../data/districts.json'
import statutes from '../data/statutes.json'
import stateCeilings from '../data/stateCeilings.json'
import processGuides from '../data/processGuides.json'
import { i18n, tText } from '../data/i18n'
import { StatusBadge } from '../components/StatusBadge'

const ICONS = {
  Landmark,
  Smartphone,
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

function TileOption({ selected, onClick, icon, title, helper, tag, multi = false }) {
  const Icon = ICONS[icon] || HelpCircle
  return (
    <button
      type="button"
      role={multi ? 'checkbox' : 'radio'}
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
        className={`w-6 h-6 ${multi ? 'rounded-md' : 'rounded-full'} border flex items-center justify-center shrink-0 mt-1 transition-all ${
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

  const selectedCategoryIds = Array.isArray(answers.categories) && answers.categories.length > 0
    ? answers.categories
    : answers.category
      ? [answers.category]
      : []

  const toggleCategory = (id) => {
    let next
    if (id === 'prefer_not_say') {
      next = selectedCategoryIds.includes('prefer_not_say') ? [] : ['prefer_not_say']
    } else {
      const withoutSkip = selectedCategoryIds.filter((x) => x !== 'prefer_not_say')
      next = withoutSkip.includes(id)
        ? withoutSkip.filter((x) => x !== id)
        : [...withoutSkip, id]
    }
    onUpdateAnswer('categories', next)
    onUpdateAnswer('category', next[0] || '')
  }

  const selectedSituation = pathwaysData.situations.find((s) => s.id === answers.situation)
  const selectedCategories = pathwaysData.categories.filter((c) => selectedCategoryIds.includes(c.id))
  const selectedIncome = pathwaysData.incomeOptions.find((o) => o.id === answers.income)
  const selectedDistrict = districtsData.find((d) => d.id === answers.districtId)
  const stateCeilingMatch =
    stateCeilings.states.find((s) => s.state === answers.state) || null

  const canProceed =
    (step === 1 && Boolean(answers.situation)) ||
    (step === 2 && selectedCategoryIds.length > 0) ||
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
  const stateOffices = districtsData.filter((d) => d.state === answers.state)
  const isGlobalScope = answers.state === 'National' || answers.state === 'All States'
  const fallbackNationalOffices = isGlobalScope
    ? []
    : districtsData.filter((d) => d.state === 'National' || d.state === 'All States')
  const visibleOfficeIds = new Set(
    [...stateOffices, ...fallbackNationalOffices].map((d) => d.id),
  )

  const handleStateChange = (nextState) => {
    onUpdateAnswer('state', nextState)
    if (answers.districtId) {
      const nextGlobal = nextState === 'National' || nextState === 'All States'
      const nextAllowed = districtsData.some(
        (d) =>
          d.id === answers.districtId &&
          (d.state === nextState ||
            (!nextGlobal && (d.state === 'National' || d.state === 'All States'))),
      )
      if (!nextAllowed) {
        onUpdateAnswer('districtId', '')
      }
    }
  }

  const summaryItems = [
    {
      label: lang === 'hi' ? 'स्थिति' : 'Situation',
      value: selectedSituation ? tText(selectedSituation.label, lang) : t.eligibility.notSelected,
      filled: Boolean(selectedSituation),
    },
    {
      label: lang === 'hi' ? 'आपके बारे में' : 'About You (S.12)',
      value:
        selectedCategories.length > 0
          ? selectedCategories.map((c) => tText(c.label, lang)).join(', ')
          : t.eligibility.notSelected,
      filled: selectedCategories.length > 0,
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
                <div className="space-y-4">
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

                  {answers.situation && processGuides[answers.situation]?.subOptions && (
                    <div className="rounded-xl bg-canvas-alt border border-line p-4 space-y-2.5 animate-fade-in">
                      <p className="text-[0.8rem] font-semibold text-ink">
                        {lang === 'hi' ? 'अपनी समस्या को और स्पष्ट चुनें (वैकल्पिक):' : 'Pick the closest specific issue (optional):'}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {processGuides[answers.situation].subOptions.map((sub) => {
                          const active = answers.subIssue === sub.id
                          return (
                            <button
                              key={sub.id}
                              type="button"
                              onClick={() => onUpdateAnswer('subIssue', active ? '' : sub.id)}
                              aria-pressed={active}
                              className={`min-h-[38px] px-3.5 rounded-full text-[0.83rem] font-medium border transition-colors cursor-pointer ${
                                active
                                  ? 'bg-accent text-on-accent border-accent'
                                  : 'bg-surface text-ink-muted border-line hover:border-accent'
                              }`}
                            >
                              {tText(sub, lang)}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {step === 2 && (
                <div className="space-y-3">
                  <p className="inline-flex items-center px-3 py-1 rounded-full bg-accent-soft border border-accent-line text-[0.78rem] font-semibold text-accent">
                    {lang === 'hi'
                      ? 'आप एक से अधिक विकल्प चुन सकते हैं'
                      : 'You can pick more than one option'}
                  </p>
                  <div role="group" aria-label={t.eligibility.steps.category.title} className="space-y-3">
                    {pathwaysData.categories.map((item) => (
                      <TileOption
                        key={item.id}
                        multi
                        selected={selectedCategoryIds.includes(item.id)}
                        onClick={() => toggleCategory(item.id)}
                        icon={item.icon}
                        title={tText(item.label, lang)}
                        helper={tText(item.helper, lang)}
                        tag={item.sectionClause}
                      />
                    ))}
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  {/* Live State Income Ceiling Reference Box */}
                  <div className="rounded-2xl bg-accent-soft border border-accent-line p-5 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div className="space-y-1 flex-1">
                        <label htmlFor="income-state-select" className="block text-[0.74rem] font-semibold uppercase tracking-[0.07em] text-accent">
                          {lang === 'hi'
                            ? 'अपने राज्य की आधिकारिक वार्षिक आय सीमा देखें'
                            : 'Official yearly income limit for your state'}
                        </label>
                        <select
                          id="income-state-select"
                          value={answers.state}
                          onChange={(e) => onUpdateAnswer('state', e.target.value)}
                          className="w-full sm:w-auto min-w-[220px] min-h-[42px] px-3 rounded-xl bg-surface border border-line text-ink text-[0.92rem] font-medium"
                        >
                          {stateCeilings.states.map((s) => (
                            <option key={s.state} value={s.state}>
                              {s.state}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:text-right shrink-0">
                        <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-ink-subtle">
                          {lang === 'hi' ? 'सालाना सीमा (धारा 12(ज))' : 'Yearly limit (u/s 12(h))'}
                        </span>
                        <span className="font-serif text-[1.45rem] font-medium text-ink tabular-nums">
                          {stateCeilingMatch ? stateCeilingMatch.limit : stateCeilings.supremeCourtLimit}
                        </span>
                      </div>
                    </div>
                    <p className="text-[0.8rem] text-ink-muted leading-snug">
                      {lang === 'hi'
                        ? `स्रोत: nalsa.gov.in · सर्वोच्च न्यायालय मामलों के लिए सीमा: ${stateCeilings.supremeCourtLimit}। अंतिम पुष्टि स्थानीय कार्यालय करेगा।`
                        : `Source: nalsa.gov.in · Supreme Court cases limit: ${stateCeilings.supremeCourtLimit}. Final verification is done by the local office.`}
                    </p>
                  </div>

                  <div role="radiogroup" aria-label={t.eligibility.steps.income.title} className="space-y-3">
                    {pathwaysData.incomeOptions.map((item) => {
                      const limitLabel = stateCeilingMatch?.limit || ''
                      const title =
                        item.id === 'below_threshold_verify' && limitLabel
                          ? lang === 'hi'
                            ? `मेरी सालाना आय ${limitLabel} से कम है`
                            : `My yearly income is below ${limitLabel}`
                          : item.id === 'above_or_unsure' && limitLabel
                            ? lang === 'hi'
                              ? `मेरी आय ${limitLabel} से अधिक हो सकती है / पक्का नहीं है`
                              : `My income may be above ${limitLabel} / unsure`
                            : tText(item.label, lang)
                      return (
                        <TileOption
                          key={item.id}
                          selected={answers.income === item.id}
                          onClick={() => onUpdateAnswer('income', item.id)}
                          icon={item.icon}
                          title={title}
                          helper={tText(item.helper, lang)}
                        />
                      )
                    })}
                  </div>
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
                      onChange={(e) => handleStateChange(e.target.value)}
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
                      value={visibleOfficeIds.has(answers.districtId) ? answers.districtId : ''}
                      onChange={(e) => onUpdateAnswer('districtId', e.target.value)}
                      className="w-full min-h-[48px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.95rem]"
                    >
                      <option value="">{t.eligibility.steps.district.noneOption}</option>
                      {stateOffices.length > 0 && (
                        <optgroup label={answers.state}>
                          {stateOffices.map((d) => (
                            <option key={d.id} value={d.id}>
                              {tText(d.name, lang)} ({d.level})
                            </option>
                          ))}
                        </optgroup>
                      )}
                      {fallbackNationalOffices.length > 0 && (
                        <optgroup
                          label={
                            lang === 'hi'
                              ? 'राष्ट्रीय हेल्पलाइन व सामान्य खोज'
                              : 'National Helpline & Local Lookup'
                          }
                        >
                          {fallbackNationalOffices.map((d) => (
                            <option key={d.id} value={d.id}>
                              {tText(d.name, lang)} ({d.level})
                            </option>
                          ))}
                        </optgroup>
                      )}
                    </select>
                    <p className="text-[0.8rem] text-ink-subtle leading-relaxed">
                      {lang === 'hi'
                        ? isGlobalScope
                          ? `${answers.state} के लिए ${stateOffices.length} कार्यालय दिखाए जा रहे हैं।`
                          : `${answers.state} के लिए ${stateOffices.length} कार्यालय (और राष्ट्रीय हेल्पलाइन विकल्प) दिखाए जा रहे हैं।`
                        : isGlobalScope
                          ? `Showing ${stateOffices.length} option${stateOffices.length === 1 ? '' : 's'} for ${answers.state}.`
                          : `Showing ${stateOffices.length} office${stateOffices.length === 1 ? '' : 's'} for ${answers.state} (plus national helpline & lookup options).`}
                    </p>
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

              {/* Tailored Step-by-Step Process Guide */}
              {(() => {
                const guide = processGuides[answers.situation] || processGuides.other
                return (
                  <div className="rounded-2xl bg-surface border border-line shadow-editorial overflow-hidden">
                    <div className="p-6 border-b border-line flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-pink">
                          {lang === 'hi' ? 'सरल चरण-दर-चरण प्रक्रिया' : 'Simple Step-by-Step Process'}
                        </p>
                        <h2 className="font-serif text-[1.35rem] font-medium text-ink">
                          {lang === 'hi' ? 'आवेदन कैसे करें और अगला कदम क्या है' : 'How to apply & what to follow next'}
                        </h2>
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[0.8rem] text-ink-subtle font-medium">
                        <Building2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                        <span>{selectedSituation ? tText(selectedSituation.label, lang) : (lang === 'hi' ? 'सामान्य मार्ग' : 'General Pathway')}</span>
                      </span>
                    </div>

                    <div className="p-6 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-canvas border border-line space-y-1">
                          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-ink-subtle block">
                            {lang === 'hi' ? 'पहले कहां जाएं' : 'Where to go first'}
                          </span>
                          <p className="text-[0.88rem] text-ink leading-snug">
                            {tText(guide.firstOffice, lang)}
                          </p>
                        </div>
                        <div className="p-4 rounded-xl bg-canvas border border-line space-y-1">
                          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-ink-subtle block">
                            {lang === 'hi' ? 'संबंधित मंच / न्यायालय' : 'Typical forum'}
                          </span>
                          <p className="text-[0.88rem] text-ink leading-snug">
                            {tText(guide.typicalForum, lang)}
                          </p>
                        </div>
                      </div>

                      {Array.isArray(guide.departments) && guide.departments.length > 0 && (
                        <div className="space-y-2.5 pt-1">
                          <p className="text-[0.74rem] font-semibold uppercase tracking-[0.07em] text-accent flex items-center gap-1.5">
                            <Building2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>
                              {lang === 'hi'
                                ? 'इस मामले से जुड़े प्रमुख सरकारी विभाग'
                                : 'Departments Connected to This Matter'}
                            </span>
                          </p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {guide.departments.map((dept, i) => (
                              <div
                                key={i}
                                className="p-3.5 rounded-xl bg-canvas-alt/70 border border-line flex items-start justify-between gap-2.5"
                              >
                                <div className="space-y-0.5 min-w-0">
                                  <h3 className="font-sans text-[0.88rem] font-semibold text-ink leading-snug">
                                    {tText(dept.name, lang)}
                                  </h3>
                                  <p className="text-[0.8rem] text-ink-muted leading-snug">
                                    {tText(dept.role, lang)}
                                  </p>
                                </div>
                                {dept.contact && (
                                  <a
                                    href={`tel:${dept.contact}`}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-surface border border-accent-line text-accent hover:bg-accent hover:text-on-accent text-[0.75rem] font-semibold tabular-nums shrink-0 transition-colors"
                                  >
                                    <Phone className="w-3 h-3" aria-hidden="true" />
                                    <span>{dept.contact}</span>
                                  </a>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      <ol className="space-y-3.5">
                        {guide.steps.map((s, idx) => (
                          <li key={idx} className="flex items-start gap-3.5">
                            <span className="w-7 h-7 rounded-full bg-accent text-on-accent text-[0.8rem] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                              {idx + 1}
                            </span>
                            <div className="space-y-0.5">
                              <h3 className="font-sans text-[0.95rem] font-semibold text-ink">
                                {tText(s.title, lang)}
                              </h3>
                              <p className="text-[0.87rem] text-ink-muted leading-relaxed">
                                {tText(s.detail, lang)}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ol>

                      <div className="rounded-xl bg-caution-soft border border-caution-line p-4 flex items-start gap-2.5 text-[0.84rem] text-caution-ink leading-relaxed">
                        <AlertTriangle className="w-4 h-4 text-caution shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{tText(guide.urgentNote, lang)}</span>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* Direct District Legal Aid Office & Free Lawyer Contact Card */}
              {(() => {
                const office =
                  selectedDistrict ||
                  districtsData.find((d) => d.state === answers.state && !d.isSample) ||
                  districtsData.find((d) => d.id === 'helpline-15100') ||
                  districtsData[0]
                return (
                  <div className="rounded-2xl bg-surface border border-accent-line shadow-editorial p-6 space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <p className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-accent">
                          {lang === 'hi' ? 'निःशुल्क अधिवक्ता हेतु जिला कार्यालय संपर्क' : 'Where to Apply for a Free Panel Lawyer'}
                        </p>
                        <h2 className="font-serif text-[1.32rem] font-medium text-ink leading-snug">
                          {tText(office.name, lang)}
                        </h2>
                        <p className="text-[0.84rem] text-ink-muted">
                          {tText(office.verificationNote, lang)} ({office.lastVerified})
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <a
                          href={office.phoneHref || 'tel:15100'}
                          className="inline-flex items-center gap-2 min-h-[44px] px-4 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-[0.9rem] tabular-nums transition-colors"
                        >
                          <Phone className="w-4 h-4" aria-hidden="true" />
                          <span>{office.phone || '15100'}</span>
                        </a>
                        <a
                          href={office.portalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-canvas border border-line hover:border-accent text-ink font-semibold text-[0.86rem] transition-colors"
                        >
                          <span>{office.portalLabel}</span>
                          <ExternalLink className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )
              })()}

              {/* Public Interest Litigation (PIL) Constitutional Path Card */}
              <div className="rounded-2xl bg-canvas-alt border border-line p-6 space-y-3">
                <div className="flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.07em] text-pink">
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {lang === 'hi'
                      ? 'जनहित याचिका (PIL) — संवैधानिक जानकारी'
                      : 'Public Interest Litigation (PIL) — Constitutional Info'}
                  </span>
                </div>
                <p className="text-[0.9rem] text-ink-muted leading-relaxed">
                  {lang === 'hi'
                    ? 'PIL सामान्यतः व्यक्तिगत विवाद के बजाय बड़े जन-समूह या समुदाय के अधिकारों से जुड़े मामलों के लिए होती है:'
                    : 'PILs apply to matters affecting a wider public or vulnerable group — not usually private single-party disputes:'}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[0.86rem]">
                  <div className="p-3.5 rounded-xl bg-surface border border-line">
                    <span className="font-semibold text-ink block">
                      {lang === 'hi' ? 'उच्च न्यायालय — अनुच्छेद 226' : 'High Court — Article 226'}
                    </span>
                    <span className="text-ink-muted">
                      {lang === 'hi'
                        ? 'मौलिक व कानूनी अधिकारों की रक्षा हेतु रिट याचिका।'
                        : 'Writ petition for enforcement of fundamental & legal rights.'}
                    </span>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surface border border-line">
                    <span className="font-semibold text-ink block">
                      {lang === 'hi' ? 'सर्वोच्च न्यायालय — अनुच्छेद 32' : 'Supreme Court — Article 32'}
                    </span>
                    <span className="text-ink-muted">
                      {lang === 'hi'
                        ? 'मौलिक अधिकारों के उल्लंघन पर सीधे संवैधानिक उपचार।'
                        : 'Constitutional remedy for violations of fundamental rights.'}
                    </span>
                  </div>
                </div>
                <p className="text-[0.82rem] text-ink-subtle leading-relaxed">
                  {lang === 'hi'
                    ? 'नोट: आपका DLSA/SLSA पैनल अधिवक्ता जांचकर बताएगा कि व्यक्तिगत वाद, लोक अदालत या सामाजिक कार्य मुकदमेबाजी (PIL) में से क्या उपयुक्त है।'
                    : 'Note: A DLSA/SLSA panel advocate can confirm whether a private suit, Lok Adalat, or Social Action Litigation (PIL) fits your matter.'}
                </p>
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
