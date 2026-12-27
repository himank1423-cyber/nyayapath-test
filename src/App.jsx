import { lazy, Suspense, useEffect, useState } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { useLocalState } from './hooks/useLocalState'
import { i18n } from './data/i18n'
import { GuardrailRibbon } from './components/GuardrailRibbon'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { DemoPill } from './components/DemoPill'
import { ConfirmModal } from './components/ConfirmModal'
import { Toast } from './components/Toast'
import { ErrorBoundary } from './components/ErrorBoundary'
import { Home } from './pages/Home'
import { Eligibility } from './pages/Eligibility'
import { Districts } from './pages/Districts'
import { Checklist } from './pages/Checklist'
import { Referral } from './pages/Referral'

const Laws = lazy(() => import('./pages/Laws').then((m) => ({ default: m.Laws })))

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname])
  return null
}

function AppShell() {
  const {
    state,
    activeDemo,
    status,
    setLang,
    toggleTheme,
    updateAnswer,
    completeEligibilityCheck,
    selectDistrict,
    toggleChecklistItem,
    updateChecklistNote,
    toggleHideChecklistItem,
    moveChecklistItem,
    addCustomChecklistItem,
    loadDemo,
    exitDemo,
    clearAll,
  } = useLocalState()

  const [clearModalOpen, setClearModalOpen] = useState(false)
  const [toastMsg, setToastMsg] = useState('')
  const t = i18n[state.lang]

  const notify = (msg) => {
    setToastMsg(msg)
    window.setTimeout(() => {
      setToastMsg((cur) => (cur === msg ? '' : cur))
    }, 2600)
  }

  const handleConfirmClear = () => {
    clearAll()
    setClearModalOpen(false)
    notify(state.lang === 'hi' ? 'स्थानीय डेटा साफ हो गया' : 'All local browser data cleared')
  }

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-accent focus:text-on-accent focus:font-semibold"
      >
        Skip to main content
      </a>
      <ScrollToTop />
      <GuardrailRibbon text={t.noticeRibbon} />
      <Navbar
        lang={state.lang}
        setLang={setLang}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Routes>
          <Route
            path="/"
            element={
              <Home
                lang={state.lang}
                onLoadDemo={loadDemo}
                onSelectIssue={(id) => {
                  updateAnswer('situation', id)
                  updateAnswer('subIssue', '')
                }}
              />
            }
          />
          <Route
            path="/eligibility"
            element={
              <Eligibility
                lang={state.lang}
                answers={state.answers}
                completedCheck={state.completedCheck}
                status={status}
                onUpdateAnswer={updateAnswer}
                onComplete={completeEligibilityCheck}
              />
            }
          />
          <Route
            path="/districts"
            element={
              <Districts
                lang={state.lang}
                selectedDistrictId={state.selectedDistrictId}
                onSelectDistrict={selectDistrict}
              />
            }
          />
          <Route
            path="/checklist"
            element={
              <Checklist
                lang={state.lang}
                status={status}
                items={state.checklist}
                onToggle={toggleChecklistItem}
                onNoteChange={updateChecklistNote}
                onToggleHide={toggleHideChecklistItem}
                onMove={moveChecklistItem}
                onAddCustom={addCustomChecklistItem}
                onOpenClearModal={() => setClearModalOpen(true)}
              />
            }
          />
          <Route
            path="/laws"
            element={
              <Suspense
                fallback={
                  <div className="max-w-4xl mx-auto px-4 py-16 text-center text-ink-muted text-[0.95rem]">
                    Loading statutory reference…
                  </div>
                }
              >
                <Laws lang={state.lang} onNotify={notify} />
              </Suspense>
            }
          />
          <Route
            path="/referral"
            element={
              <Referral
                lang={state.lang}
                state={state}
                activeDemo={activeDemo}
                status={status}
                onOpenClearModal={() => setClearModalOpen(true)}
                onNotify={notify}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <Footer lang={state.lang} />

      <DemoPill
        activeDemo={activeDemo}
        lang={state.lang}
        onSwitchDemo={(id) => {
          loadDemo(id)
          notify(state.lang === 'hi' ? 'डेमो उदाहरण बदला गया' : 'Switched fictional demo case')
        }}
        onExitDemo={() => {
          exitDemo()
          notify(state.lang === 'hi' ? 'डेमो मोड बंद हुआ' : 'Exited demo mode')
        }}
      />

      <ConfirmModal
        open={clearModalOpen}
        title={t.modal.clearTitle}
        body={t.modal.clearBody}
        confirmLabel={t.modal.clearConfirm}
        cancelLabel={t.modal.cancel}
        onConfirm={handleConfirmClear}
        onCancel={() => setClearModalOpen(false)}
      />

      <Toast message={toastMsg} />
    </div>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <HashRouter>
        <AppShell />
      </HashRouter>
    </ErrorBoundary>
  )
}
