import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  ExternalLink,
  Search,
  X,
} from 'lucide-react'
import lsaFull from '../data/lsaFull.json'
import statutes from '../data/statutes.json'
import { i18n } from '../data/i18n'
import supremeCourtGrounds from '../assets/supreme-court-grounds-real.jpg'

const KEY_SECTIONS = new Set(['2', '6', '9', '11A', '12', '13', '19', '21', '22B'])

export function Laws({ lang, onNotify }) {
  const t = i18n[lang]
  const [query, setQuery] = useState('')
  const [chapterFilter, setChapterFilter] = useState('Key')
  const [expanded, setExpanded] = useState({ '12': true, '13': true })
  const [copiedId, setCopiedId] = useState(null)

  const chapters = useMemo(() => {
    const map = new Map()
    for (const s of lsaFull.sections) {
      if (!map.has(s.chapter)) {
        map.set(s.chapter, s.chapterTitle)
      }
    }
    return Array.from(map.entries()).map(([num, title]) => ({ num, title }))
  }, [])

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase()
    return lsaFull.sections.filter((s) => {
      if (q) {
        return (
          s.section.toLowerCase().includes(q) ||
          s.title.toLowerCase().includes(q) ||
          s.chapterTitle.toLowerCase().includes(q) ||
          s.text.toLowerCase().includes(q)
        )
      }
      if (chapterFilter === 'Key') return KEY_SECTIONS.has(s.section)
      if (chapterFilter === 'All') return true
      return s.chapter === chapterFilter
    })
  }, [query, chapterFilter])

  const toggleExpand = (sec) => {
    setExpanded((prev) => ({ ...prev, [sec]: !prev[sec] }))
  }

  const handleCopyCitation = async (sec) => {
    const citation = `Legal Services Authorities Act, 1987 — Section ${sec.section} (${sec.title})\nSource: Gazette of India / India Code via GSMS-B Indian Legal Knowledge Base v3.0`
    try {
      await navigator.clipboard.writeText(citation)
      setCopiedId(sec.section)
      onNotify(lang === 'hi' ? 'संदर्भ कॉपी हो गया' : 'Citation copied')
      setTimeout(() => setCopiedId((cur) => (cur === sec.section ? null : cur)), 2000)
    } catch {
      onNotify(lang === 'hi' ? 'संदर्भ कॉपी हो गया' : 'Citation copied')
    }
  }

  const relatedGroups = [
    { key: 'land_property', label: lang === 'hi' ? 'भूमि / संपत्ति अतिक्रमण' : 'Land & Property Disputes' },
    { key: 'cyber_fraud', label: lang === 'hi' ? 'साइबर फ्रॉड / ऑनलाइन ठगी' : 'Cyber Fraud & Online Scams' },
    { key: 'family_maintenance', label: lang === 'hi' ? 'पारिवारिक / भरण-पोषण' : 'Family & Maintenance' },
    { key: 'wages_work', label: lang === 'hi' ? 'वेतन / कार्यस्थल' : 'Wages & Work' },
    { key: 'housing_tenancy', label: lang === 'hi' ? 'आवास / किरायेदारी' : 'Housing & Tenancy' },
    { key: 'consumer_civil', label: lang === 'hi' ? 'उपभोक्ता / दीवानी' : 'Consumer & Civil' },
    { key: 'criminal_custody', label: lang === 'hi' ? 'आपराधिक / अभिरक्षा' : 'Criminal & Custody' },
  ]

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-view-enter space-y-10">
      {/* Header */}
      <header className="max-w-3xl space-y-3">
        <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-accent">
          {t.laws.eyebrow}
        </p>
        <h1 className="font-serif text-[2.1rem] sm:text-[2.65rem] font-medium text-ink leading-tight">
          {t.laws.title}
        </h1>
        <p className="text-[1rem] text-ink-muted leading-relaxed">
          {t.laws.lead}
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1 text-[0.82rem] text-ink-subtle font-medium">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-canvas-alt border border-line text-ink-muted">
            <BookOpen className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{lsaFull.totalSections}/38 sections · {lsaFull.completeness}</span>
          </span>
          <a
            href={lsaFull.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-accent hover:text-accent-hover underline underline-offset-4 decoration-accent-line"
          >
            <span>GSMS-B Indian Legal KB ({lsaFull.license})</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </header>

      {/* Constitution Article 39A Anchor Card */}
      <section className="relative rounded-2xl bg-surface border border-line shadow-editorial overflow-hidden">
        <img
          src={supremeCourtGrounds}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="no-print absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="no-print absolute inset-0 article-card-scrim pointer-events-none"
        />
        <div className="relative h-1 bg-accent" aria-hidden="true" />
        <div className="relative p-6 sm:p-8 space-y-3">
          <p className="text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-accent">
            {statutes.constitution.part} · {statutes.constitution.article}
          </p>
          <h2 className="font-serif text-[1.55rem] sm:text-[1.75rem] font-medium text-ink">
            {lang === 'hi' ? statutes.constitution.titleHi : statutes.constitution.title}
          </h2>
          <blockquote className="text-[0.98rem] text-ink-muted leading-[1.75] border-l-2 border-accent-line pl-4 italic">
            “{statutes.constitution.text}”
          </blockquote>
        </div>
      </section>

      {/* Search & Chapter Filter Bar */}
      <section className="space-y-5">
        <div className="rounded-2xl bg-surface border border-line shadow-editorial p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h2 className="font-serif text-[1.45rem] font-medium text-ink">
              {t.laws.actHeading}
            </h2>
            <span className="text-[0.82rem] text-ink-subtle tabular-nums font-medium">
              {t.laws.showingSections(filteredSections.length, lsaFull.totalSections)}
            </span>
          </div>

          <div className="relative">
            <Search
              className="w-4 h-4 text-ink-subtle absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="text"
              id="laws-search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.laws.searchPlaceholder}
              aria-label={t.laws.searchPlaceholder}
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

          {!query && (
            <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Chapter filters">
              <button
                type="button"
                onClick={() => setChapterFilter('Key')}
                aria-pressed={chapterFilter === 'Key'}
                className={`min-h-[38px] px-3.5 rounded-full text-[0.82rem] font-semibold border transition-colors cursor-pointer ${
                  chapterFilter === 'Key'
                    ? 'bg-accent text-on-accent border-accent'
                    : 'bg-canvas text-ink-muted border-line hover:border-line-strong'
                }`}
              >
                {t.laws.keySectionsTab} ({KEY_SECTIONS.size})
              </button>
              <button
                type="button"
                onClick={() => setChapterFilter('All')}
                aria-pressed={chapterFilter === 'All'}
                className={`min-h-[38px] px-3.5 rounded-full text-[0.82rem] font-semibold border transition-colors cursor-pointer ${
                  chapterFilter === 'All'
                    ? 'bg-accent text-on-accent border-accent'
                    : 'bg-canvas text-ink-muted border-line hover:border-line-strong'
                }`}
              >
                {t.laws.allSectionsTab} ({lsaFull.totalSections})
              </button>
              {chapters.map((ch) => (
                <button
                  key={ch.num}
                  type="button"
                  onClick={() => setChapterFilter(ch.num)}
                  aria-pressed={chapterFilter === ch.num}
                  className={`min-h-[38px] px-3 rounded-full text-[0.8rem] font-medium border transition-colors cursor-pointer ${
                    chapterFilter === ch.num
                      ? 'bg-ink text-on-accent border-ink'
                      : 'bg-canvas text-ink-muted border-line hover:border-line-strong'
                  }`}
                >
                  Ch. {ch.num}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Section Accordion List */}
        {filteredSections.length > 0 ? (
          <div className="space-y-3">
            {filteredSections.map((sec) => {
              const isOpen = Boolean(expanded[sec.section] || query.trim())
              const isCopied = copiedId === sec.section
              return (
                <article
                  key={sec.section}
                  className={`rounded-xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-surface border-accent-line shadow-editorial'
                      : 'bg-surface border-line hover:border-line-strong'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleExpand(sec.section)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3 min-w-0">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-canvas-alt border border-line text-[0.76rem] font-bold text-accent tabular-nums shrink-0 w-fit">
                        S.{sec.section}
                      </span>
                      <span className="font-serif text-[1.18rem] font-medium text-ink leading-snug">
                        {sec.title}
                      </span>
                      <span className="text-[0.76rem] text-ink-subtle font-medium">
                        Ch. {sec.chapter} · {sec.chapterTitle}
                      </span>
                    </div>
                    <ChevronDown
                      className={`w-4 h-4 text-ink-subtle shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-accent' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 border-t border-line/70 space-y-4 animate-fade-in">
                      <p className="text-[0.94rem] text-ink-muted leading-[1.72]">
                        {sec.text}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                        <span className="text-[0.76rem] text-ink-subtle">
                          {t.laws.statutoryDisclaimer}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopyCitation(sec)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-canvas border border-line hover:border-accent-line text-[0.8rem] font-semibold text-ink transition-colors cursor-pointer"
                        >
                          {isCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
                              <span className="text-accent">{t.laws.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                              <span>{t.laws.copyCitation}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </article>
              )
            })}
          </div>
        ) : (
          <div className="rounded-2xl bg-surface border border-line p-8 text-center space-y-3">
            <p className="font-serif text-[1.25rem] text-ink">{t.laws.noMatches}</p>
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setChapterFilter('All')
              }}
              className="min-h-[42px] px-4 rounded-xl bg-canvas border border-line text-[0.88rem] font-semibold text-ink cursor-pointer"
            >
              {t.districts.resetFilters}
            </button>
          </div>
        )}
      </section>

      {/* Related Public Acts Reference Grid */}
      <section className="space-y-5 pt-4 border-t border-line">
        <div className="space-y-1">
          <h2 className="font-serif text-[1.6rem] font-medium text-ink">
            {t.laws.relatedHeading}
          </h2>
          <p className="text-[0.92rem] text-ink-muted">
            {t.laws.relatedSub}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {relatedGroups.map((g) => (
            <div key={g.key} className="rounded-2xl bg-surface border border-line p-5 space-y-3">
              <h3 className="font-serif text-[1.16rem] font-medium text-ink pb-2 border-b border-line">
                {g.label}
              </h3>
              <ul className="space-y-2.5 text-[0.86rem]">
                {(statutes.relatedActs[g.key] || []).map((r, i) => (
                  <li key={i} className="space-y-0.5">
                    <div className="font-semibold text-ink">{r.act}</div>
                    <div className="text-accent font-medium text-[0.8rem]">{r.section}</div>
                    <div className="text-ink-muted leading-snug">{r.title}</div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-canvas-alt border border-line p-6">
          <p className="text-[0.92rem] text-ink-muted max-w-2xl">
            {t.laws.ctaLead}
          </p>
          <Link
            to="/eligibility"
            className="inline-flex items-center gap-2 min-h-[46px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent font-semibold text-[0.92rem] whitespace-nowrap"
          >
            <span>{t.home.ctaPrimary}</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  )
}
