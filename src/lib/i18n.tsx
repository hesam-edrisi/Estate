import { createContext, useCallback, useContext, useLayoutEffect, useState, type ReactNode } from 'react'

import { applyPersian } from './fa-dom'
import { faText } from './fa'

export type Lang = 'en' | 'fa'

export const LANG_KEY = 'ml.lang.v1'

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(LANG_KEY)
    if (saved === 'fa' || saved === 'en') return saved
  } catch {
    /* storage blocked */
  }
  return 'en'
}

type LangValue = { lang: Lang; setLang: (lang: Lang) => void }

const LangContext = createContext<LangValue>({ lang: 'en', setLang: () => {} })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(initialLang)

  useLayoutEffect(() => {
    const html = document.documentElement
    html.lang = lang
    html.dir = lang === 'fa' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem(LANG_KEY, lang)
    } catch {
      /* storage blocked */
    }
    if (lang !== 'fa') return
    return applyPersian()
  }, [lang])

  const change = useCallback((next: Lang) => setLang(next), [])

  return <LangContext.Provider value={{ lang, setLang: change }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}

/** Translate a single string at render time (for text the DOM layer cannot reach). */
export function useT() {
  const { lang } = useLang()
  return (en: string) => (lang === 'fa' ? faText(en) : en)
}
