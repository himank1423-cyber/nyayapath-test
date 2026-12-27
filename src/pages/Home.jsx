import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  Briefcase,
  Check,
  CheckCircle2,
  ExternalLink,
  HardDrive,
  HelpCircle,
  Home as HomeIcon,
  Landmark,
  Lock,
  Phone,
  Shield,
  ShieldOff,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react'
import demosData from '../data/demos.json'
import pathwaysData from '../data/pathways.json'
import statutes from '../data/statutes.json'
import { i18n, tText } from '../data/i18n'
import { StatusBadge } from '../components/StatusBadge'
import courtroomBackdrop from '../assets/courtroom-backdrop.jpg'
import heroCourthouse from '../assets/hero-courthouse-real.jpg'

const ISSUE_ICONS = {
  Landmark,
  Users,
  Briefcase,
  Home: HomeIcon,
  ShoppingBag,
  Shield,
  HelpCircle,
}

export function Home({ lang, onLoadDemo, onSelectIssue }) {
  const t = i18n[lang]
  const navigate = useNavigate()
  const [activeFlowIdx, setActiveFlowIdx] = useState(0)
  const [previewChecks, setPreviewChecks] = useState(() => {
    try {
      const saved = window.localStorage.getItem('nyayapath_preview_checks_v1')
      if (saved) {
        const parsed = JSON.parse(saved)
        if (parsed && typeof parsed === 'object') {
          return {
            photoId: Boolean(parsed.photoId),
            timings: Boolean(parsed.timings),
          }
        }
      }
    } catch {
      // safe fallback
    }
    return { photoId: true, timings: false }
  })

  const togglePreviewCheck = (key) => {
    setPreviewChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] }
      try {
        window.localStorage.setItem('nyayapath_preview_checks_v1', JSON.stringify(next))
      } catch {
        // safe fallback
      }
      return next
    })
  }

  const handleLoadDemo = (demoId) => {
    onLoadDemo(demoId)
    navigate('/referral')
  }

  return (
    <div className="animate-view-enter">
      {/* Band 1 — Asymmetric Editorial Hero with Subtle Courtroom Interior Backdrop */}
      <section className="relative overflow-hidden border-b border-line">
        <img
          src={courtroomBackdrop}
          alt=""
          aria-hidden="true"
          className="no-print absolute inset-0 w-full h-full object-cover object-center scale-[1.01] select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="no-print absolute inset-0 courtroom-scrim pointer-events-none"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left column (58%) */}
            <div className="lg:col-span-7 space-y-6">
              <p className="inline-flex items-center px-3 py-1 rounded-full bg-caution-soft border border-caution-line text-[0.76rem] font-semibold tracking-[0.03em] text-caution-ink uppercase">
                {t.home.eyebrow}
              </p>

              <h1
                className="font-serif font-medium text-ink leading-[1.09] tracking-[-0.025em]"
                style={{ fontSize: 'clamp(2.3rem, 4.5vw, 3.85rem)' }}
              >
                {t.home.heroTitle}
              </h1>

              <p className="text-[1.08rem] sm:text-[1.15rem] text-ink-muted leading-relaxed max-w-[54ch]">
                {t.home.heroLead}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                <Link
                  to="/eligibility"
                  id="hero-start-btn"
                  className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-[0.98rem] shadow-xs transition-colors duration-200 whitespace-nowrap"
                >
                  <span>{t.home.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/districts"
                  id="hero-districts-btn"
                  className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-xl bg-surface hover:bg-canvas-alt text-ink border border-line font-semibold text-[0.95rem] transition-colors duration-200 whitespace-nowrap"
                >
                  <span>{t.home.ctaSecondary}</span>
                </Link>
              </div>

              <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 text-[0.84rem] text-ink-subtle font-medium">
                <li className="inline-flex items-center gap-1.5">
                  <ShieldOff className="w-3.5 h-3.5 text-pink-deep" aria-hidden="true" />
                  <span>{t.home.reassurance[0]}</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Lock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>{t.home.reassurance[1]}</span>
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <HardDrive className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  <span>{t.home.reassurance[2]}</span>
                </li>
              </ul>
            </div>

            {/* Right column (42%) — Tactile Stacked Live Preview Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[400px] group">
                {/* Back stacked soft sage sheet */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-3 -bottom-2.5 top-3 rounded-2xl bg-canvas-alt border border-line transition-transform duration-300 ease-out group-hover:translate-y-1 group-hover:rotate-[0.8deg]"
                />
                {/* Foreground tactile preview card */}
                <div className="relative rounded-2xl bg-surface border border-line shadow-editorial overflow-hidden transition-all duration-300 ease-out group-hover:-translate-y-1 group-hover:shadow-editorial-lift">
                  <div className="h-1.5 bg-gradient-to-r from-accent to-pink" aria-hidden="true" />
                  <div className="p-6 space-y-5">
                  <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-line">
                    <span className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                      {t.home.previewLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.76rem] font-medium text-pink">
                      <span className="w-2 h-2 rounded-full bg-pink" aria-hidden="true" />
                      {t.home.previewSaved}
                    </span>
                  </div>

                  {/* Mini 4-step progress segments */}
                  <div className="flex items-center gap-2" aria-hidden="true">
                    <span className="h-1.5 flex-1 rounded-full bg-accent transition-colors duration-200" />
                    <span className="h-1.5 flex-1 rounded-full bg-accent transition-colors duration-200" />
                    <span
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                        previewChecks.photoId ? 'bg-accent' : 'bg-accent/35'
                      }`}
                    />
                    <span
                      className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
                        previewChecks.timings
                          ? 'bg-accent'
                          : 'bg-canvas-alt border border-line'
                      }`}
                    />
                  </div>

                  <div className="space-y-2.5">
                    <p className="font-serif text-[1.22rem] font-medium text-ink leading-snug">
                      {t.home.previewStepTitle}
                    </p>
                    <StatusBadge status="aligned" lang={lang} size="sm" />
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <button
                      type="button"
                      id="preview-check-photo-id"
                      role="checkbox"
                      aria-checked={previewChecks.photoId}
                      onClick={() => togglePreviewCheck('photoId')}
                      className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                        previewChecks.photoId
                          ? 'preview-checked-row bg-accent-soft/60 border-accent-line/70'
                          : 'bg-canvas border-line hover:border-line-strong'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all duration-200 ${
                          previewChecks.photoId
                            ? 'preview-checked-box bg-accent text-on-accent'
                            : 'border border-line-strong bg-surface'
                        }`}
                      >
                        {previewChecks.photoId && <Check className="w-3.5 h-3.5 animate-check-pop" />}
                      </span>
                      <span
                        className={`text-[0.86rem] transition-colors duration-200 ${
                          previewChecks.photoId
                            ? 'text-ink-muted line-through decoration-ink-subtle/60'
                            : 'text-ink'
                        }`}
                      >
                        {t.home.previewCheckedItem}
                      </span>
                    </button>

                    <button
                      type="button"
                      id="preview-check-timings"
                      role="checkbox"
                      aria-checked={previewChecks.timings}
                      onClick={() => togglePreviewCheck('timings')}
                      className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 rounded-xl border transition-all duration-200 cursor-pointer ${
                        previewChecks.timings
                          ? 'preview-checked-row bg-accent-soft/60 border-accent-line/70'
                          : 'bg-canvas border-line hover:border-line-strong'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-all duration-200 ${
                          previewChecks.timings
                            ? 'preview-checked-box bg-accent text-on-accent'
                            : 'border border-line-strong bg-surface'
                        }`}
                      >
                        {previewChecks.timings && <Check className="w-3.5 h-3.5 animate-check-pop" />}
                      </span>
                      <span
                        className={`text-[0.86rem] transition-colors duration-200 ${
                          previewChecks.timings
                            ? 'text-ink-muted line-through decoration-ink-subtle/60'
                            : 'text-ink'
                        }`}
                      >
                        {t.home.previewPendingItem}
                      </span>
                    </button>
                  </div>

                  <div className="pt-3 border-t border-line flex items-center justify-between text-[0.8rem] text-ink-subtle tabular-nums">
                    <span className="inline-flex items-center gap-1.5 font-medium text-ink-muted">
                      <Phone className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                      {t.home.previewOffice}
                    </span>
                    <span>LSA Act S.12</span>
                  </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Issue Selector — Simple scannable list for visitors in a hurry */}
      <section className="bg-canvas border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div className="space-y-1">
              <p className="text-[0.74rem] font-semibold uppercase tracking-[0.08em] text-pink">
                {lang === 'hi' ? 'जल्दी मार्गदर्शन पाएं' : 'Quick Issue Finder'}
              </p>
              <h2 className="font-serif text-[1.7rem] sm:text-[2rem] font-medium text-ink leading-tight">
                {lang === 'hi' ? 'अपनी समस्या चुनें — सीधे प्रक्रिया जानें' : 'Pick your issue — see the steps'}
              </h2>
            </div>
            <p className="text-[0.9rem] text-ink-muted max-w-sm">
              {lang === 'hi'
                ? 'सरल भाषा में समस्या चुनें और तुरंत आवेदन का तरीका, जिला संपर्क और संबंधित कानून देखें।'
                : 'Choose the closest issue below to jump straight to official steps, local office contacts, and PIL info.'}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {pathwaysData.situations.map((item) => {
              const Icon = ISSUE_ICONS[item.icon] || HelpCircle
              return (
                <button
                  key={item.id}
                  type="button"
                  id={`quick-issue-${item.id}`}
                  onClick={() => {
                    if (onSelectIssue) onSelectIssue(item.id)
                    navigate('/eligibility')
                  }}
                  className="text-left group p-4 rounded-xl bg-surface border border-line hover:border-accent shadow-xs hover:shadow-editorial transition-all duration-200 flex flex-col gap-2.5 cursor-pointer"
                >
                  <span className="w-9 h-9 rounded-lg bg-accent-soft border border-accent-line flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-on-accent transition-colors">
                    <Icon className="w-4.5 h-4.5" aria-hidden="true" />
                  </span>
                  <span className="font-semibold text-[0.9rem] text-ink leading-snug">
                    {tText(item.label, lang)}
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Band 2 — Two Fictional Walkthroughs */}
      <section className="bg-canvas-alt border-b border-line">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div className="space-y-1.5">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
                {t.demo.bannerNote}
              </p>
              <h2 className="font-serif text-[1.75rem] sm:text-[2rem] font-medium text-ink leading-tight">
                {t.home.demoHeading}
              </h2>
            </div>
            <p className="text-[0.92rem] text-ink-muted max-w-sm">
              {t.home.demoSub}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {demosData.map((demo) => {
              const isVerify = demo.status === 'needs_verification'
              return (
                <button
                  key={demo.id}
                  type="button"
                  id={`demo-card-${demo.id}`}
                  onClick={() => handleLoadDemo(demo.id)}
                  className="text-left group rounded-2xl bg-surface border border-line hover:border-line-strong shadow-editorial hover:shadow-editorial-lift transition-all duration-200 p-6 flex flex-col justify-between gap-5 cursor-pointer"
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 text-[0.78rem] font-semibold tracking-[0.04em] uppercase text-ink-subtle">
                        <span
                          aria-hidden="true"
                          className={`w-2 h-2 rounded-full ${isVerify ? 'bg-caution' : 'bg-accent'}`}
                        />
                        {demo.caseLabel} · {tText(demo.officeLabel, lang)}
                      </span>
                      <StatusBadge status={demo.status} lang={lang} size="sm" />
                    </div>

                    <div>
                      <h3 className="font-serif text-[1.45rem] font-medium text-ink group-hover:text-accent transition-colors">
                        {demo.name}
                      </h3>
                      <p className="text-[0.95rem] font-medium text-ink-muted mt-0.5">
                        {tText(demo.shortTitle, lang)}
                      </p>
                    </div>

                    <p className="text-[0.88rem] text-ink-subtle leading-relaxed">
                      {tText(demo.summary, lang)}
                    </p>
                  </div>

                  <div className="pt-3.5 border-t border-line flex items-center justify-between text-[0.88rem] font-semibold text-accent">
                    <span>{t.home.demoLoadBtn}</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Band 3 — Three Barriers, One Quiet Flow (Open Hairline Grid) */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="space-y-2 mb-10">
          <p className="text-[0.75rem] font-semibold uppercase tracking-[0.08em] text-accent">
            {t.home.barriersEyebrow}
          </p>
          <h2 className="font-serif text-[1.9rem] sm:text-[2.3rem] font-medium text-ink leading-tight">
            {t.home.barriersHeading}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-line divide-y md:divide-y-0 md:divide-x divide-line">
          {t.home.barriers.map((item) => (
            <div key={item.num} className="py-8 md:py-10 md:px-7 first:md:pl-0 last:md:pr-0 space-y-3">
              <span className="font-serif text-[1.5rem] text-accent tabular-nums block">
                {item.num}
              </span>
              <h3 className="font-serif text-[1.35rem] font-medium text-ink">
                {item.title}
              </h3>
              <p className="text-[0.94rem] text-ink-muted leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Band 4 — Interactive 4-Step Flow Strip with Subtle Courthouse Backdrop */}
      <section className="relative overflow-hidden bg-canvas-alt border-t border-b border-line">
        <img
          src={heroCourthouse}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="no-print absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="no-print absolute inset-0 courthouse-band-scrim pointer-events-none"
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18">
          <h2 className="font-serif text-[1.75rem] sm:text-[2.1rem] font-medium text-ink mb-8">
            {t.home.flowHeading}
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
            {t.home.flowSteps.map((step, idx) => {
              const active = idx === activeFlowIdx
              return (
                <button
                  key={step.num}
                  type="button"
                  onClick={() => setActiveFlowIdx(idx)}
                  onMouseEnter={() => setActiveFlowIdx(idx)}
                  className={`text-left p-4 rounded-xl border transition-all duration-200 cursor-pointer ${
                    active
                      ? 'bg-surface border-accent shadow-editorial'
                      : 'bg-canvas/90 border-line hover:border-accent'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-[0.76rem] font-bold tabular-nums mb-2.5 ${
                      active ? 'bg-accent text-on-accent' : 'bg-canvas-alt text-ink-muted border border-line'
                    }`}
                  >
                    {step.num}
                  </span>
                  <div className="font-serif text-[1.12rem] font-medium text-ink">
                    {step.title}
                  </div>
                </button>
              )
            })}
          </div>

          <div className="rounded-2xl bg-surface border border-line p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-editorial">
            <p className="text-[0.98rem] text-ink-muted leading-relaxed max-w-2xl">
              <strong className="text-ink font-semibold mr-2">
                {t.home.flowSteps[activeFlowIdx].num}. {t.home.flowSteps[activeFlowIdx].title}:
              </strong>
              {t.home.flowSteps[activeFlowIdx].outcome}
            </p>
            <Link
              to={t.home.flowSteps[activeFlowIdx].route}
              className="inline-flex items-center gap-1.5 text-[0.9rem] font-semibold text-accent hover:text-accent-hover whitespace-nowrap shrink-0"
            >
              <span>{t.home.flowSteps[activeFlowIdx].title}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Band 5 — Scope & Trust Split Ledger */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="max-w-2xl space-y-2 mb-10">
          <h2 className="font-serif text-[1.9rem] sm:text-[2.25rem] font-medium text-ink">
            {t.home.scopeHeading}
          </h2>
          <p className="text-[0.98rem] text-ink-muted leading-relaxed">
            {t.home.scopeSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-b border-line divide-y md:divide-y-0 md:divide-x divide-line">
          <div className="py-8 md:pr-10 space-y-5">
            <h3 className="font-serif text-[1.35rem] font-medium text-pink flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
              <span>{t.home.doesTitle}</span>
            </h3>
            <ul className="space-y-3.5">
              {t.home.doesList.map((line, i) => (
                <li key={i} className="flex items-start gap-3 text-[0.94rem] text-ink leading-relaxed">
                  <Check className="w-4 h-4 text-pink mt-1 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="py-8 md:pl-10 space-y-5">
            <h3 className="font-serif text-[1.35rem] font-medium text-caution-ink flex items-center gap-2">
              <ShieldOff className="w-5 h-5 text-caution" aria-hidden="true" />
              <span>{t.home.doesNotTitle}</span>
            </h3>
            <ul className="space-y-3.5">
              {t.home.doesNotList.map((line, i) => (
                <li key={i} className="flex items-start gap-3 text-[0.94rem] text-ink-muted leading-relaxed">
                  <X className="w-4 h-4 text-caution mt-1 shrink-0" aria-hidden="true" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Statutory Knowledge Base Anchor */}
        <div className="mt-10 rounded-2xl bg-canvas-alt border border-line p-6 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-accent">
              <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
              <span>{statutes.constitution.article} · {statutes.source.primaryAct}</span>
            </div>
            <h3 className="font-serif text-[1.28rem] font-medium text-ink">
              {t.home.corpusTitle}
            </h3>
            <p className="text-[0.9rem] text-ink-muted leading-relaxed">
              {t.home.corpusBody}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Link
              to="/laws"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-accent hover:bg-accent-hover text-[0.86rem] font-semibold text-on-accent whitespace-nowrap transition-colors"
            >
              <span>{t.nav.laws} · 38 Sections</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>
            <a
              href={statutes.source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface border border-line hover:border-accent-line text-[0.86rem] font-semibold text-ink whitespace-nowrap transition-colors"
            >
              <span>Source Corpus (CC BY 4.0)</span>
              <ExternalLink className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
