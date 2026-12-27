import { useMemo, useState } from 'react'
import {
  AlertCircle,
  Calendar,
  Check,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  X,
} from 'lucide-react'
import districtsData from '../data/districts.json'
import { i18n, tText } from '../data/i18n'

const LEVELS = ['All', 'SLSA', 'DLSA', 'TLSC', 'Helpline']

export function Districts({ lang, selectedDistrictId, onSelectDistrict }) {
  const t = i18n[lang]
  const [query, setQuery] = useState('')
  const [stateFilter, setStateFilter] = useState('All')
  const [levelFilter, setLevelFilter] = useState('All')

  const uniqueStates = useMemo(
    () => Array.from(new Set(districtsData.map((d) => d.state))),
    []
  )

  const filteredBySearchAndState = useMemo(() => {
    const q = query.trim().toLowerCase()
    return districtsData.filter((d) => {
      const matchesState = stateFilter === 'All' || d.state === stateFilter
      if (!matchesState) return false
      if (!q) return true
      const hay = [
        d.name.en,
        d.name.hi,
        d.scope.en,
        d.scope.hi,
        d.state,
        d.level,
        d.phone || '',
        d.portalLabel || '',
        d.address || '',
      ]
        .join(' ')
        .toLowerCase()
      return hay.includes(q)
    })
  }, [query, stateFilter])

  const filtered = useMemo(() => {
    if (levelFilter === 'All') return filteredBySearchAndState
    return filteredBySearchAndState.filter((d) => d.level === levelFilter)
  }, [filteredBySearchAndState, levelFilter])

  const levelCounts = useMemo(() => {
    const counts = { All: filteredBySearchAndState.length }
    for (const lvl of LEVELS.slice(1)) {
      counts[lvl] = filteredBySearchAndState.filter((d) => d.level === lvl).length
    }
    return counts
  }, [filteredBySearchAndState])

  const resetFilters = () => {
    setQuery('')
    setStateFilter('All')
    setLevelFilter('All')
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-view-enter space-y-8">
      {/* Header */}
      <header className="max-w-3xl space-y-2.5">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-accent">
          {t.districts.eyebrow}
        </p>
        <h1 className="font-serif text-[2.1rem] sm:text-[2.6rem] font-medium text-ink leading-tight">
          {t.districts.title}
        </h1>
        <p className="text-[1rem] text-ink-muted leading-relaxed">
          {t.districts.lead}
        </p>
        <p className="text-[0.82rem] text-ink-subtle font-medium">
          {t.districts.corpusNote}
        </p>
      </header>

      {/* Coverage note: make the limits of the directory clear before visitors search. */}
      <aside
        aria-labelledby="district-coverage-title"
        className="rounded-2xl bg-accent-soft border border-accent-line p-5 sm:p-6 space-y-2"
      >
        <h2 id="district-coverage-title" className="font-semibold text-ink text-[1rem]">
          {t.districts.coverageTitle}
        </h2>
        <p className="text-[0.9rem] text-ink-muted leading-relaxed">
          {t.districts.coverageBody}
        </p>
        <p className="text-[0.84rem] text-ink-muted leading-relaxed">
          {t.districts.coverageDetail}{' '}
          <a
            href="https://nalsa.gov.in/directory/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-accent underline underline-offset-2"
          >
            {t.districts.coverageLink}
          </a>
        </p>
      </aside>

      {/* Search & Filter Control Strip */}
      <div className="rounded-2xl bg-surface border border-line shadow-editorial p-4 sm:p-5 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              id="district-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.districts.searchPlaceholder}
              aria-label={t.districts.searchPlaceholder}
              className="w-full min-h-[48px] pl-10 pr-10 rounded-xl bg-canvas border border-line text-ink placeholder:text-ink-subtle text-[0.95rem]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t.districts.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg inline-flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-canvas-alt cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-4">
            <label htmlFor="district-state-select" className="sr-only">
              {t.districts.stateLabel}
            </label>
            <select
              id="district-state-select"
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              className="w-full min-h-[48px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.95rem]"
            >
              <option value="All">{t.districts.allStates}</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Segmented level pills with live counts */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Authority level filter">
            {LEVELS.map((lvl) => {
              const active = levelFilter === lvl
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => setLevelFilter(lvl)}
                  aria-pressed={active}
                  className={`min-h-[40px] px-3.5 rounded-full text-[0.84rem] font-semibold border transition-all duration-200 inline-flex items-center gap-1.5 cursor-pointer ${
                    active
                      ? 'bg-accent text-on-accent border-accent'
                      : 'bg-canvas text-ink-muted border-line hover:border-line-strong hover:text-ink'
                  }`}
                >
                  <span>{lvl === 'All' ? t.districts.allFilter : lvl}</span>
                  <span
                    className={`px-1.5 py-0.2 rounded-full text-[0.74rem] tabular-nums ${
                      active ? 'bg-white/20 text-on-accent' : 'bg-canvas-alt text-ink-subtle'
                    }`}
                  >
                    {levelCounts[lvl]}
                  </span>
                </button>
              )
            })}
          </div>

          <span className="text-[0.82rem] text-ink-subtle tabular-nums font-medium">
            {t.districts.showingCount(filtered.length, districtsData.length)}
          </span>
        </div>
      </div>

      {/* Directory Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((d) => {
            const isSelected = selectedDistrictId === d.id
            return (
              <article
                key={d.id}
                className={`rounded-2xl bg-surface border shadow-editorial p-6 flex flex-col justify-between gap-5 transition-all duration-200 ${
                  isSelected ? 'border-accent ring-1 ring-accent/25' : 'border-line hover:border-line-strong'
                }`}
              >
                <div className="space-y-4">
                  {/* Top row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="px-2.5 py-1 rounded-full bg-canvas-alt border border-line text-[0.75rem] font-semibold text-ink tracking-[0.02em]">
                      {tText(d.levelLabel, lang)}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[0.78rem] text-ink-subtle tabular-nums">
                      <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>
                        {t.districts.lastVerified}: {d.lastVerified}
                      </span>
                    </span>
                  </div>

                  {/* Verification honesty banner */}
                  {d.isSample ? (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-caution-soft border border-caution-line text-caution-ink text-[0.78rem] font-semibold">
                      <AlertCircle className="w-3.5 h-3.5 text-caution shrink-0" aria-hidden="true" />
                      <span>{t.districts.sampleBadge}</span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-accent-soft border border-accent-line text-accent text-[0.78rem] font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{t.districts.verifiedBadge}</span>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <h2 className="font-serif text-[1.38rem] font-medium text-ink leading-snug">
                      {tText(d.name, lang)}
                    </h2>
                    <p className="text-[0.9rem] text-ink-muted leading-relaxed">
                      {tText(d.scope, lang)}
                    </p>
                  </div>

                  {/* Contact Metadata */}
                  <dl className="space-y-2 pt-3 border-t border-line text-[0.88rem]">
                    {d.phone && (
                      <div className="flex items-start gap-2.5">
                        <Phone className="w-4 h-4 text-accent mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <dt className="sr-only">{t.districts.phoneLabel}</dt>
                          <dd className="text-ink font-semibold tabular-nums">
                            <a href={d.phoneHref} className="hover:text-accent transition-colors">
                              {d.phone}
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}
                    {d.email && (
                      <div className="flex items-start gap-2.5">
                        <Mail className="w-4 h-4 text-ink-subtle mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <dt className="text-[0.75rem] text-ink-subtle font-semibold uppercase">
                            {t.districts.emailLabel}
                          </dt>
                          <dd className="text-ink-muted break-all">{d.email}</dd>
                        </div>
                      </div>
                    )}
                    {d.grievanceEmail && (
                      <div className="flex items-start gap-2.5">
                        <Mail className="w-4 h-4 text-ink-subtle mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <dt className="text-[0.75rem] text-ink-subtle font-semibold uppercase">
                            {t.districts.grievanceLabel}
                          </dt>
                          <dd className="text-ink-muted break-all">{d.grievanceEmail}</dd>
                        </div>
                      </div>
                    )}
                    {d.address && (
                      <div className="flex items-start gap-2.5">
                        <MapPin className="w-4 h-4 text-ink-subtle mt-0.5 shrink-0" aria-hidden="true" />
                        <div>
                          <dt className="sr-only">{t.districts.addressLabel}</dt>
                          <dd className="text-ink-muted leading-snug">{d.address}</dd>
                        </div>
                      </div>
                    )}
                  </dl>
                  <p className="text-[0.8rem] text-ink-subtle italic leading-snug">
                    {tText(d.verificationNote, lang)}
                  </p>
                </div>

                {/* Footer actions */}
                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-4 border-t border-line">
                  <a
                    href={d.portalUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-canvas hover:bg-canvas-alt border border-line text-ink text-[0.86rem] font-semibold transition-colors"
                  >
                    <span>{t.districts.visitPortal}</span>
                    <ExternalLink className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    id={`select-district-${d.id}`}
                    onClick={() => onSelectDistrict(d.id)}
                    aria-pressed={isSelected}
                    className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-xl text-[0.86rem] font-semibold border transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-accent text-on-accent border-accent'
                        : 'bg-surface hover:bg-accent-soft text-accent border-accent-line'
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 animate-check-pop" aria-hidden="true" />}
                    <span>
                      {isSelected ? t.districts.selectedSummary : t.districts.selectSummary}
                    </span>
                  </button>
                </div>
              </article>
            )
          })}
        </div>
      ) : (
        <div className="rounded-2xl bg-surface border border-line p-10 text-center space-y-5 max-w-xl mx-auto">
          <h2 className="font-serif text-[1.5rem] font-medium text-ink">
            {t.districts.emptyTitle}
          </h2>
          <p className="text-[0.94rem] text-ink-muted leading-relaxed">
            {t.districts.emptyBody}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={resetFilters}
              className="min-h-[44px] px-5 rounded-xl bg-surface border border-line hover:bg-canvas-alt text-ink text-[0.9rem] font-semibold cursor-pointer"
            >
              {t.districts.resetFilters}
            </button>
            <a
              href="tel:15100"
              className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent text-[0.9rem] font-semibold tabular-nums"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>15100</span>
            </a>
          </div>
        </div>
      )}
    </div>
  )
}
