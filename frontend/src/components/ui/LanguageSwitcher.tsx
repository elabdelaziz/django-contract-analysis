import React from 'react'
import { useLanguage } from '../../context/LanguageContext'

export const LanguageSwitcher: React.FC = () => {
  const { language, toggleLanguage } = useLanguage()

  return (
    <button
      onClick={toggleLanguage}
      className="px-3 py-1 rounded text-sm font-medium bg-gray-200 hover:bg-gray-300 dark:bg-gray-700 dark:hover:bg-gray-600 transition-colors"
      aria-label="Toggle Language"
    >
      {language === 'en' ? 'AR' : 'EN'}
    </button>
  )
}
