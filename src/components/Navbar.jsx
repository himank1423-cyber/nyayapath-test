import { useEffect, useState } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, Moon, Phone, Sun, X } from 'lucide-react'
import { BrandMark } from './BrandMark'
import { i18n } from '../data/i18n'

export function Navbar({ lang, setLang, theme = 'dark', onToggleTheme }) {
  const isLight = theme === 'light'
  const t = i18n[lang]
  const [drawerOpenPath, setDrawerOpenPath] = useState(null)
  const location = useLocation()
  const drawerOpen = drawerOpenPath === location.pathname
  const setDrawerOpen = (updater) => {
    setDrawerOpenPath((prev) => {
      const currentlyOpen = prev === location.pathname
      const next = typeof updater === 'function' ? updater(currentlyOpen) : updater
      return next ? location.pathname : null
    })
  }

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setDrawerOpenPath(null)
    }
    if (drawerOpen) {
      document.addEventListener('keydown', onKeyDown)
    }
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [drawerOpen])

  const links = [
    { to: '/', label: t.nav.home },
    { to: '/eligibility', label: t.nav.guide },
    { to: '/districts', label: t.nav.districts },
    { to: '/checklist', label: t.nav.checklist },
    { to: '/laws', label: t.nav.laws },
    { to: '/referral', label: t.nav.referral },
  ]

  return (
    <header className="no-print sticky top-0 z-40 bg-canvas/92 backdrop-blur-md border-b border-line">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link
          to="/"
          className="rounded-lg py-1 pr-2 transition-opacity duration-100 hover:opacity-85 shrink-0"
          aria-label="NyayaPath Home"
        >
          <BrandMark wordmark={t.brand} />
        </Link>

        {/* Desktop center nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `relative px-3.5 py-2 text-[0.94rem] whitespace-nowrap rounded-lg transition-colors duration-200 ${
                  isActive
                    ? 'text-ink font-semibold'
                    : 'text-ink-muted hover:text-ink font-medium'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute left-3.5 right-3.5 -bottom-[11px] h-[2.5px] rounded-full bg-pink transition-all duration-200 ${
                      isActive ? 'opacity-100 scale-x-100' : 'opacity-0 scale-x-50'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right utilities */}
        <div className="hidden md:flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label="Language switch"
            className="inline-flex items-center p-0.5 rounded-full bg-canvas-alt border border-line"
          >
            <button
              type="button"
              id="lang-toggle-en"
              onClick={() => setLang('en')}
              aria-pressed={lang === 'en'}
              className={`px-3 py-1.5 text-[0.78rem] font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'en'
                  ? 'bg-surface text-ink shadow-xs border border-line/60'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              id="lang-toggle-hi"
              onClick={() => setLang('hi')}
              aria-pressed={lang === 'hi'}
              className={`px-3 py-1.5 text-[0.78rem] font-semibold rounded-full transition-all duration-200 cursor-pointer ${
                lang === 'hi'
                  ? 'bg-surface text-ink shadow-xs border border-line/60'
                  : 'text-ink-muted hover:text-ink'
              }`}
            >
              हिंदी
            </button>
          </div>

          <button
            type="button"
            id="theme-toggle-btn"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to bright mode'}
            title={isLight ? 'Switch to dark mode (Charcoal & Coral)' : 'Switch to bright mode (Parchment & Navy)'}
            className="w-9 h-9 inline-flex items-center justify-center rounded-full bg-surface border border-line hover:border-accent-line hover:bg-accent-soft text-ink transition-colors duration-200 cursor-pointer"
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
            )}
          </button>

          <a
            href="tel:15100"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-accent hover:bg-accent-hover text-on-accent text-[0.84rem] font-semibold tabular-nums transition-colors duration-200 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t.nav.call}</span>
          </a>
        </div>

        {/* Mobile controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            id="theme-toggle-mobile"
            onClick={onToggleTheme}
            aria-label={isLight ? 'Switch to dark mode' : 'Switch to bright mode'}
            className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-full bg-canvas-alt border border-line text-ink cursor-pointer"
          >
            {isLight ? (
              <Moon className="w-4 h-4 text-accent" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4 text-accent" aria-hidden="true" />
            )}
          </button>
          <button
            type="button"
            id="lang-toggle-mobile"
            onClick={() => setLang(lang === 'en' ? 'hi' : 'en')}
            className="min-h-[44px] px-3 rounded-full bg-canvas-alt border border-line text-[0.8rem] font-semibold text-ink cursor-pointer"
          >
            {lang === 'en' ? 'हिंदी' : 'EN'}
          </button>
          <button
            type="button"
            id="mobile-menu-btn"
            onClick={() => setDrawerOpen((v) => !v)}
            aria-expanded={drawerOpen}
            aria-label={drawerOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="min-w-[48px] min-h-[48px] inline-flex items-center justify-center rounded-xl border border-line bg-surface text-ink cursor-pointer"
          >
            {drawerOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down drawer */}
      {drawerOpen && (
        <div className="md:hidden border-t border-line bg-canvas animate-fade-in">
          <nav aria-label="Mobile navigation" className="px-4 py-3 space-y-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
              end={link.to === '/'}
                className={({ isActive }) =>
                  `flex items-center justify-between min-h-[48px] px-4 rounded-xl text-[1rem] transition-colors ${
                    isActive
                      ? 'bg-accent-soft text-accent font-semibold border border-accent-line'
                      : 'text-ink hover:bg-canvas-alt font-medium'
                  }`
                }
              >
                <span>{link.label}</span>
              </NavLink>
            ))}
            <div className="pt-2 border-t border-line mt-2">
              <a
                href="tel:15100"
                className="flex items-center justify-center gap-2 min-h-[48px] px-4 rounded-xl bg-accent text-on-accent font-semibold tabular-nums"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span>{t.nav.call}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
