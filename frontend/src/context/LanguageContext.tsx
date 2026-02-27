import React, { createContext, useContext, useState, useEffect } from 'react'
import { Language, Direction } from '../types'
import en from '../locales/en.json'
import ar from '../locales/ar.json'

interface LanguageContextProps {
  language: Language
  direction: Direction
  toggleLanguage: () => void
  t: (key: string) => string
}

const translations: Record<Language, any> = { en, ar }

const LanguageContext = createContext<LanguageContextProps | undefined>(undefined)

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    return (localStorage.getItem('language') as Language) || 'en'
  })

  const direction: Direction = language === 'ar' ? 'rtl' : 'ltr'

  useEffect(() => {
    localStorage.setItem('language', language)
    document.documentElement.dir = direction
    document.documentElement.lang = language
  }, [language, direction])

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ar' : 'en')
  }

  const t = (key: string): string => {
    const keys = key.split('.')
    let result: any = translations[language]
    for (const k of keys) {
      if (result && typeof result === 'object' && k in result) {
        result = result[k]
      } else {
        return key
      }
    }
    return typeof result === 'string' ? result : key
  }

  return (
    <LanguageContext.Provider value={{ language, direction, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within a LanguageProvider')
  return context
}
