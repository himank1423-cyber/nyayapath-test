import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowDown,
  ArrowUp,
  Check,
  Eye,
  EyeOff,
  Lock,
  Plus,
  Printer,
  RotateCcw,
  StickyNote,
  Trash2,
} from 'lucide-react'
import checklistsData from '../data/checklists.json'
import { i18n, tText } from '../data/i18n'
import { ProgressBar } from '../components/ProgressBar'
import { StatusBadge } from '../components/StatusBadge'

export function Checklist({
  lang,
  status,
  items,
  onToggle,
  onNoteChange,
  onToggleHide,
  onMove,
  onAddCustom,
  onOpenClearModal,
}) {
  const t = i18n[lang]
  const [expandedNotes, setExpandedNotes] = useState({})
  const [savedIndicator, setSavedIndicator] = useState({})
  const [showHidden, setShowHidden] = useState(false)
  const [addOpen, setAddOpen] = useState(false)
  const [customTitle, setCustomTitle] = useState('')
  const [customGroup, setCustomGroup] = useState('case_papers')
  const [customHint, setCustomHint] = useState('')

  const visibleItems = items.filter((i) => !i.hidden)
  const hiddenItems = items.filter((i) => i.hidden)
  const doneCount = visibleItems.filter((i) => i.checked).length

  const toggleNoteOpen = (id) => {
    setExpandedNotes((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleNoteInput = (id, value) => {
    onNoteChange(id, value)
    setSavedIndicator((prev) => ({ ...prev, [id]: Date.now() }))
  }

  const handleAddSubmit = (e) => {
    e.preventDefault()
    if (!customTitle.trim()) return
    onAddCustom(customTitle, customGroup, customHint)
    setCustomTitle('')
    setCustomHint('')
    setAddOpen(false)
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-view-enter space-y-8 pb-28">
      {/* Header */}
      <header className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-2">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-accent">
              {t.checklist.eyebrow}
            </p>
            <h1 className="font-serif text-[2.1rem] sm:text-[2.5rem] font-medium text-ink leading-tight">
              {t.checklist.title}
            </h1>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-canvas-alt border border-line text-[0.8rem] font-medium text-ink-muted">
            <Lock className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            <span>{t.checklist.storedLocally}</span>
          </span>
        </div>

        <p className="text-[0.98rem] text-ink-muted leading-relaxed max-w-2xl">
          {t.checklist.lead}
        </p>

        <div className="rounded-2xl bg-surface border border-line shadow-editorial p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <StatusBadge status={status} lang={lang} size="sm" />
            <span className="text-[0.88rem] font-semibold text-ink tabular-nums">
              {t.checklist.progressLabel(doneCount, visibleItems.length)}
            </span>
          </div>
          <ProgressBar value={doneCount} max={visibleItems.length} />
        </div>
      </header>

      {/* Add Custom Item Expander */}
      {addOpen && (
        <form
          onSubmit={handleAddSubmit}
          className="rounded-2xl bg-surface border border-accent-line shadow-editorial p-6 space-y-4 animate-view-enter"
        >
          <h2 className="font-serif text-[1.28rem] font-medium text-ink">
            {t.checklist.addTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2 space-y-1.5">
              <label htmlFor="custom-item-title" className="block text-[0.85rem] font-semibold text-ink">
                {t.checklist.addInputLabel}
              </label>
              <input
                id="custom-item-title"
                type="text"
                required
                value={customTitle}
                onChange={(e) => setCustomTitle(e.target.value)}
                placeholder={t.checklist.addInputPlaceholder}
                className="w-full min-h-[46px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.95rem]"
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="custom-item-group" className="block text-[0.85rem] font-semibold text-ink">
                {t.checklist.addGroupLabel}
              </label>
              <select
                id="custom-item-group"
                value={customGroup}
                onChange={(e) => setCustomGroup(e.target.value)}
                className="w-full min-h-[46px] px-3 rounded-xl bg-canvas border border-line text-ink text-[0.93rem]"
              >
                {checklistsData.groups.map((g) => (
                  <option key={g.id} value={g.id}>
                    {tText(g.title, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label htmlFor="custom-item-hint" className="block text-[0.85rem] font-semibold text-ink">
              {t.checklist.addHintLabel}
            </label>
            <input
              id="custom-item-hint"
              type="text"
              value={customHint}
              onChange={(e) => setCustomHint(e.target.value)}
              placeholder={t.checklist.addHintPlaceholder}
              className="w-full min-h-[46px] px-3.5 rounded-xl bg-canvas border border-line text-ink text-[0.93rem]"
            />
          </div>
          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="min-h-[44px] px-4 rounded-xl border border-line bg-surface hover:bg-canvas-alt text-ink text-[0.9rem] font-medium cursor-pointer"
            >
              {t.checklist.cancel}
            </button>
            <button
              type="submit"
              id="custom-item-submit"
              className="min-h-[44px] px-5 rounded-xl bg-accent hover:bg-accent-hover text-on-accent text-[0.9rem] font-semibold cursor-pointer"
            >
              {t.checklist.addSubmit}
            </button>
          </div>
        </form>
      )}

      {/* Grouped Checklist Rows */}
      <div className="space-y-9">
        {checklistsData.groups.map((group) => {
          const groupItems = visibleItems.filter((item) => item.group === group.id)
          if (groupItems.length === 0) return null

          return (
            <section key={group.id} className="space-y-3">
              <div className="flex items-baseline justify-between gap-2 pb-2 border-b border-line">
                <h2 className="font-serif text-[1.32rem] font-medium text-ink">
                  {tText(group.title, lang)}
                </h2>
                <span className="text-[0.8rem] text-ink-subtle tabular-nums font-medium">
                  {groupItems.filter((i) => i.checked).length}/{groupItems.length}
                </span>
              </div>

              <div className="space-y-2.5">
                {groupItems.map((item, idx) => {
                  const noteVisible = Boolean(expandedNotes[item.id] || item.note)
                  return (
                    <div
                      key={item.id}
                      className={`rounded-xl border transition-all duration-200 ${
                        item.checked
                          ? 'bg-canvas-alt/55 border-line'
                          : 'bg-surface border-line shadow-editorial hover:border-line-strong'
                      }`}
                    >
                      <div className="flex items-start gap-2 sm:gap-3 p-2 sm:p-3">
                        {/* 48x48 hit-area custom checkbox */}
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={item.checked}
                          aria-label={tText(item.title, lang)}
                          onClick={() => onToggle(item.id)}
                          className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0 hover:bg-canvas-alt/70 transition-colors cursor-pointer"
                        >
                          <span
                            className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all duration-200 ${
                              item.checked
                                ? 'bg-accent border-accent text-on-accent'
                                : 'bg-surface border-line-strong'
                            }`}
                          >
                            {item.checked && <Check className="w-4 h-4 animate-check-pop" aria-hidden="true" />}
                          </span>
                        </button>

                        {/* Text */}
                        <div className="flex-1 min-w-0 py-2.5">
                          <div
                            className={`text-[0.97rem] font-semibold leading-snug transition-colors ${
                              item.checked
                                ? 'text-ink-muted line-through decoration-ink-subtle/60'
                                : 'text-ink'
                            }`}
                          >
                            {tText(item.title, lang)}
                          </div>
                          <p className="text-[0.85rem] text-ink-subtle leading-relaxed mt-0.5">
                            {tText(item.hint, lang)}
                          </p>
                        </div>

                        {/* Inline accessible actions */}
                        <div className="flex items-center gap-0.5 sm:gap-1 py-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => toggleNoteOpen(item.id)}
                            title={t.checklist.noteBtn}
                            aria-label={`${t.checklist.noteBtn}: ${tText(item.title, lang)}`}
                            className={`w-9 h-9 rounded-lg inline-flex items-center justify-center transition-colors cursor-pointer ${
                              noteVisible
                                ? 'bg-accent-soft text-accent'
                                : 'text-ink-subtle hover:text-ink hover:bg-canvas-alt'
                            }`}
                          >
                            <StickyNote className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            disabled={idx === 0}
                            onClick={() => onMove(item.id, 'up')}
                            title={t.checklist.moveUp}
                            aria-label={t.checklist.moveUp}
                            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-canvas-alt disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <ArrowUp className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            disabled={idx === groupItems.length - 1}
                            onClick={() => onMove(item.id, 'down')}
                            title={t.checklist.moveDown}
                            aria-label={t.checklist.moveDown}
                            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-canvas-alt disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          >
                            <ArrowDown className="w-4 h-4" aria-hidden="true" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleHide(item.id)}
                            title={t.checklist.hide}
                            aria-label={`${t.checklist.hide}: ${tText(item.title, lang)}`}
                            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-ink-subtle hover:text-ink hover:bg-canvas-alt transition-colors cursor-pointer"
                          >
                            <EyeOff className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      {/* Expandable inline note textarea */}
                      {noteVisible && (
                        <div className="px-4 pb-4 pl-14 sm:pl-16 space-y-1.5 animate-fade-in">
                          <textarea
                            rows={2}
                            value={item.note}
                            onChange={(e) => handleNoteInput(item.id, e.target.value)}
                            placeholder={t.checklist.notePlaceholder}
                            aria-label={`${t.checklist.noteBtn} ${tText(item.title, lang)}`}
                            className="w-full px-3.5 py-2.5 rounded-xl bg-canvas border border-line text-[0.88rem] text-ink placeholder:text-ink-subtle resize-y"
                          />
                          <div className="h-4 flex items-center justify-end">
                            {savedIndicator[item.id] && (
                              <span
                                key={savedIndicator[item.id]}
                                className="text-[0.76rem] font-medium text-accent animate-saved-pulse"
                              >
                                {t.checklist.savedPulse} ✓
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </section>
          )
        })}
      </div>

      {/* Hidden Items Section */}
      {showHidden && hiddenItems.length > 0 && (
        <section className="space-y-3 pt-4 border-t border-line animate-fade-in">
          <h2 className="font-serif text-[1.2rem] font-medium text-ink-muted">
            {t.checklist.hiddenGroupTitle} ({hiddenItems.length})
          </h2>
          <div className="space-y-2">
            {hiddenItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-canvas-alt border border-line"
              >
                <span className="text-[0.92rem] text-ink-muted">
                  {tText(item.title, lang)}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleHide(item.id)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-surface border border-line hover:border-accent-line text-[0.82rem] font-semibold text-accent cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.checklist.restore}</span>
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Utility Dock Toolbar */}
      <div className="rounded-2xl bg-surface border border-line shadow-editorial p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            id="add-custom-item-btn"
            onClick={() => setAddOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-accent-soft hover:bg-accent-line/50 border border-accent-line text-accent text-[0.88rem] font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{t.checklist.addCustom}</span>
          </button>

          {hiddenItems.length > 0 && (
            <button
              type="button"
              onClick={() => setShowHidden((v) => !v)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-canvas hover:bg-canvas-alt border border-line text-ink-muted text-[0.86rem] font-medium cursor-pointer"
            >
              {showHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>
                {showHidden
                  ? t.checklist.hideHidden(hiddenItems.length)
                  : t.checklist.showHidden(hiddenItems.length)}
              </span>
            </button>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/referral"
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-accent hover:bg-accent-hover text-on-accent text-[0.88rem] font-semibold transition-colors"
          >
            <Printer className="w-4 h-4" aria-hidden="true" />
            <span>{t.checklist.previewPrint}</span>
          </Link>

          <button
            type="button"
            id="clear-all-data-btn"
            onClick={onOpenClearModal}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl bg-surface hover:bg-caution-soft border border-line hover:border-caution-line text-caution-ink text-[0.86rem] font-semibold transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4 text-caution" aria-hidden="true" />
            <span>{t.checklist.clearAll}</span>
          </button>
        </div>
      </div>
    </div>
  )
}
