'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'

export type Language = 'en' | 'ja' | 'th' | 'my' | 'zh-TW' | 'ko' | 'zh'

interface LanguageContextType {
  currentLanguage: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// 翻译数据映射
const languageMap = {
  'en': 'en',
  'ja': 'ja', 
  'th': 'th',
  'my': 'my',
  'zh-TW': 'zh-Hant',
  'ko': 'ko',
  'zh': 'zh'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [currentLanguage, setCurrentLanguage] = useState<Language>('en')
  const [translations, setTranslations] = useState<Record<string, any>>({})

  useEffect(() => {
    // 从localStorage获取保存的语言设置
    const savedLanguage = localStorage.getItem('language') as Language
    if (savedLanguage && languageMap[savedLanguage]) {
      setCurrentLanguage(savedLanguage)
    }
  }, [])

  useEffect(() => {
    // 加载翻译文件
    const loadTranslations = async () => {
      try {
        const langKey = languageMap[currentLanguage] || 'en'
        const response = await fetch(`/locales/${langKey}/common.json`)
        if (response.ok) {
          const data = await response.json()
          setTranslations(data)
        }
      } catch (error) {
        console.error('Failed to load translations:', error)
        // 如果加载失败，使用英文作为后备
        try {
          const response = await fetch('/locales/en/common.json')
          if (response.ok) {
            const data = await response.json()
            setTranslations(data)
          }
        } catch (fallbackError) {
          console.error('Failed to load fallback translations:', fallbackError)
        }
      }
    }

    loadTranslations()
  }, [currentLanguage])

  const setLanguage = (lang: Language) => {
    setCurrentLanguage(lang)
    localStorage.setItem('language', lang)
  }

  const t = (key: string): string => {
    // 支持嵌套键，如 'nav.home' -> translations.nav.home
    const keys = key.split('.')
    let value = translations
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k]
      } else {
        return key // 如果找不到翻译，返回键名
      }
    }
    
    return typeof value === 'string' ? value : key
  }

  return (
    <LanguageContext.Provider value={{ currentLanguage, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
} 