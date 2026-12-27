import { useCallback, useEffect, useState } from 'react'
import checklistsData from '../data/checklists.json'
import demosData from '../data/demos.json'

const STORAGE_KEY = 'nyayapath_state_v1'

function createInitialChecklist(situationId = null) {
  const base = checklistsData.defaultItems.map((item) => ({ ...item }))
  if (situationId && checklistsData.situationExtras[situationId]) {
    base.splice(3, 0, { ...checklistsData.situationExtras[situationId] })
  }
  return base
}

export const INITIAL_STATE = {
  lang: 'en',
  theme: 'dark',
  answers: {
    situation: '',
    category: '',
    categories: [],
    income: '',
    state: 'Madhya Pradesh',
    districtId: '',
  },
  completedCheck: false,
  selectedDistrictId: '',
  checklist: createInitialChecklist(),
  activeDemoId: null,
  customCounter: 1,
}

function normalizeCategories(ans = {}) {
  if (Array.isArray(ans.categories) && ans.categories.length > 0) {
    return ans.categories
  }
  return ans.category ? [ans.category] : []
}

function readStoredState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return INITIAL_STATE
    const mergedAnswers = {
      ...INITIAL_STATE.answers,
      ...(parsed.answers || {}),
    }
    mergedAnswers.categories = normalizeCategories(mergedAnswers)
    return {
      ...INITIAL_STATE,
      ...parsed,
      answers: mergedAnswers,
      checklist: Array.isArray(parsed.checklist) && parsed.checklist.length > 0
        ? parsed.checklist
        : createInitialChecklist(),
    }
  } catch {
    return INITIAL_STATE
  }
}

export function deriveStatus(answers) {
  const publicCategories = new Set([
    'woman_child',
    'sc_st',
    'disability',
    'industrial_workman',
    'in_custody',
    'disaster_trafficking',
  ])
  const selected = normalizeCategories(answers)

  if (selected.includes('woman_child')) {
    return 'aligned_authority'
  }
  if (
    selected.length === 1 &&
    selected[0] === 'industrial_workman' &&
    answers.income === 'below_threshold_verify'
  ) {
    return 'needs_verification'
  }
  if (selected.some((id) => publicCategories.has(id))) {
    return 'aligned'
  }
  return 'needs_verification'
}

export function useLocalState() {
  const [state, setState] = useState(() => readStoredState())

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
    } catch {
      // Safe fallback when storage is blocked or full
    }
  }, [state])

  useEffect(() => {
    document.documentElement.setAttribute('data-lang', state.lang)
    document.documentElement.setAttribute('lang', state.lang === 'hi' ? 'hi' : 'en')
  }, [state.lang])

  useEffect(() => {
    const activeTheme = state.theme === 'light' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', activeTheme)
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) {
      metaTheme.setAttribute('content', activeTheme === 'light' ? '#1E2640' : '#222B30')
    }
  }, [state.theme])

  const setLang = useCallback((lang) => {
    setState((prev) => ({ ...prev, lang }))
  }, [])

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'dark' : 'light',
    }))
  }, [])

  const updateAnswer = useCallback((field, value) => {
    setState((prev) => {
      const nextAnswers = { ...prev.answers, [field]: value }
      const nextState = {
        ...prev,
        answers: nextAnswers,
        activeDemoId: null,
      }
      if (field === 'districtId' && value) {
        nextState.selectedDistrictId = value
      }
      return nextState
    })
  }, [])

  const completeEligibilityCheck = useCallback(() => {
    setState((prev) => {
      const situationId = prev.answers.situation
      const hasSituationExtra =
        situationId &&
        checklistsData.situationExtras[situationId] &&
        prev.checklist.some((i) => i.id === checklistsData.situationExtras[situationId].id)

      const nextChecklist =
        situationId && checklistsData.situationExtras[situationId] && !hasSituationExtra
          ? [
              ...prev.checklist.slice(0, 3),
              { ...checklistsData.situationExtras[situationId] },
              ...prev.checklist.slice(3),
            ]
          : prev.checklist

      return {
        ...prev,
        completedCheck: true,
        selectedDistrictId: prev.answers.districtId || prev.selectedDistrictId,
        checklist: nextChecklist,
      }
    })
  }, [])

  const selectDistrict = useCallback((districtId) => {
    setState((prev) => ({
      ...prev,
      selectedDistrictId: prev.selectedDistrictId === districtId ? '' : districtId,
      answers: {
        ...prev.answers,
        districtId: prev.selectedDistrictId === districtId ? '' : districtId,
      },
    }))
  }, [])

  const toggleChecklistItem = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      ),
    }))
  }, [])

  const updateChecklistNote = useCallback((id, note) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, note } : item
      ),
    }))
  }, [])

  const toggleHideChecklistItem = useCallback((id) => {
    setState((prev) => ({
      ...prev,
      checklist: prev.checklist.map((item) =>
        item.id === id ? { ...item, hidden: !item.hidden } : item
      ),
    }))
  }, [])

  const moveChecklistItem = useCallback((id, direction) => {
    setState((prev) => {
      const list = [...prev.checklist]
      const idx = list.findIndex((item) => item.id === id)
      if (idx === -1) return prev
      const targetGroup = list[idx].group
      const isHidden = list[idx].hidden

      // Find nearest visible/matching sibling within same group
      let swapIdx = -1
      if (direction === 'up') {
        for (let i = idx - 1; i >= 0; i--) {
          if (list[i].group === targetGroup && list[i].hidden === isHidden) {
            swapIdx = i
            break
          }
        }
      } else {
        for (let i = idx + 1; i < list.length; i++) {
          if (list[i].group === targetGroup && list[i].hidden === isHidden) {
            swapIdx = i
            break
          }
        }
      }
      if (swapIdx === -1) return prev
      ;[list[idx], list[swapIdx]] = [list[swapIdx], list[idx]]
      return { ...prev, checklist: list }
    })
  }, [])

  const addCustomChecklistItem = useCallback((title, group = 'case_papers', hint = '') => {
    setState((prev) => {
      const nextId = `custom-${Date.now()}-${prev.customCounter}`
      const newItem = {
        id: nextId,
        group,
        title: { en: title.trim(), hi: title.trim() },
        hint: {
          en: hint.trim() || 'Custom item added locally in this browser.',
          hi: hint.trim() || 'इस ब्राउज़र में स्थानीय रूप से जोड़ी गई टिप्पणी।',
        },
        checked: false,
        hidden: false,
        note: '',
        isCustom: true,
      }
      return {
        ...prev,
        checklist: [...prev.checklist, newItem],
        customCounter: prev.customCounter + 1,
      }
    })
  }, [])

  const loadDemo = useCallback((demoId) => {
    const demo = demosData.find((d) => d.id === demoId)
    if (!demo) return
    setState((prev) => ({
      ...prev,
      activeDemoId: demo.id,
      completedCheck: true,
      answers: { ...demo.answers },
      selectedDistrictId: demo.selectedDistrictId,
      checklist: demo.checklist.map((item) => ({ ...item })),
    }))
  }, [])

  const exitDemo = useCallback(() => {
    setState((prev) => ({
      ...INITIAL_STATE,
      lang: prev.lang,
      theme: prev.theme,
      checklist: createInitialChecklist(),
    }))
  }, [])

  const clearAll = useCallback(() => {
    try {
      window.localStorage.removeItem(STORAGE_KEY)
      window.localStorage.removeItem('nyayapath_preview_checks_v1')
    } catch {
      // ignore
    }
    setState((prev) => ({
      ...INITIAL_STATE,
      lang: prev.lang,
      theme: prev.theme,
      checklist: createInitialChecklist(),
    }))
  }, [])

  const activeDemo = demosData.find((d) => d.id === state.activeDemoId) || null
  const status = activeDemo ? activeDemo.status : deriveStatus(state.answers)

  return {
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
  }
}
