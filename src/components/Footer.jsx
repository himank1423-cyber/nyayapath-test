import { ExternalLink, Phone, ShieldCheck } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { i18n } from '../data/i18n'
import statutes from '../data/statutes.json'

const CURRENT_YEAR = new Date().getFullYear()

export function Footer({ lang }) {
  const t = i18n[lang]

  return (
    <footer className="no-print bg-canvas-alt border-t border-line mt-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-line">
          <div className="md:col-span-4 space-y-3">
            <BrandMark wordmark={t.brand} />
            <p className="text-[0.9rem] text-ink-muted leading-relaxed max-w-xs">
              {t.home.heroLead}
            </p>
            <p className="text-[0.78rem] text-ink-subtle font-medium">
              {t.footer.eventLabel}
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colPortals}
            </h3>
            <ul className="space-y-2.5 text-[0.9rem]">
              <li>
                <a
                  href="https://nalsa.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                >
                  <span>nalsa.gov.in</span>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="https://madhyapradesh.nalsa.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-ink hover:text-accent transition-colors"
                >
                  <span>madhyapradesh.nalsa.gov.in</span>
                  <ExternalLink className="w-3.5 h-3.5 text-ink-subtle" aria-hidden="true" />
                </a>
              </li>
              <li>
                <a
                  href="tel:15100"
                  className="inline-flex items-center gap-1.5 text-accent font-semibold tabular-nums hover:text-accent-hover transition-colors"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.footer.helplineLabel}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colLegal}
            </h3>
            <ul className="space-y-2 text-[0.86rem] text-ink-muted">
              <li>{t.footer.actLabel}</li>
              <li>{t.footer.articleLabel}</li>
              <li>{t.footer.researchAnchor}</li>
              <li>
                <a
                  href={statutes.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-ink-muted hover:text-accent underline underline-offset-4 decoration-line-strong"
                >
                  <span>{t.footer.corpusCredit}</span>
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-2 space-y-3">
            <h3 className="font-sans text-[0.76rem] font-semibold uppercase tracking-[0.08em] text-ink-subtle">
              {t.footer.colTeam}
            </h3>
            <p className="text-[0.88rem] font-semibold text-ink">
              {t.footer.teamName}
            </p>
            <p className="text-[0.84rem] text-ink-muted leading-relaxed">
              {t.footer.teamMembers}
            </p>
          </div>
        </div>

        <section aria-labelledby="feedback-title" className="py-7 border-b border-line">
          <div className="max-w-3xl space-y-2">
            <h3 id="feedback-title" className="font-serif text-[1.35rem] font-medium text-ink">
              {t.footer.feedbackTitle}
            </h3>
            <p className="text-[0.88rem] text-ink-muted leading-relaxed">
              {t.footer.feedbackIntro}
            </p>
            <form
              className="pt-2 space-y-3"
              onSubmit={(event) => {
                event.preventDefault()
                const formData = new FormData(event.currentTarget)
                const kind = formData.get('feedbackType')
                const message = formData.get('feedbackMessage')
                const issueUrl = new URL('https://github.com/himank1423-cyber/NyayaPath-HLT-WEB-19/issues/new')
                issueUrl.searchParams.set('title', `Website feedback: ${kind}`)
                issueUrl.searchParams.set('body', `Feedback type: ${kind}\n\n${message}`)
                window.location.assign(issueUrl.toString())
              }}
            >
              <label htmlFor="feedback-type" className="block text-[0.85rem] font-semibold text-ink">
                {t.footer.feedbackTypeLabel}
              </label>
              <select
                id="feedback-type"
                name="feedbackType"
                className="w-full sm:max-w-sm min-h-[44px] px-3 rounded-xl bg-canvas border border-line text-ink"
              >
                <option value="Suggestion">{t.footer.feedbackSuggestion}</option>
                <option value="Problem">{t.footer.feedbackProblem}</option>
                <option value="Correction">{t.footer.feedbackCorrection}</option>
                <option value="Other">{t.footer.feedbackOther}</option>
              </select>
              <label htmlFor="feedback-message" className="block text-[0.85rem] font-semibold text-ink">
                {t.footer.feedbackMessageLabel}
              </label>
              <textarea
                id="feedback-message"
                name="feedbackMessage"
                required
                maxLength={5000}
                rows={4}
                placeholder={t.footer.feedbackPlaceholder}
                className="w-full rounded-xl px-3.5 py-3 bg-canvas border border-line text-ink placeholder:text-ink-subtle"
              />
              <p className="text-[0.8rem] text-ink-subtle leading-relaxed">
                {t.footer.feedbackPrivacy}
              </p>
              <button
                type="submit"
                className="min-h-[44px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent text-[0.9rem] font-semibold transition-colors"
              >
                {t.footer.feedbackSubmit}
              </button>
            </form>
          </div>
        </section>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[0.82rem] text-ink-subtle">
          <div className="inline-flex items-center gap-2 font-medium text-ink-muted">
            <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
            <span>{t.footer.privacyLine}</span>
          </div>
          <p>{t.noticeRibbon.split('—')[0].trim()} · {CURRENT_YEAR}</p>
        </div>
      </div>
    </footer>
  )
}
