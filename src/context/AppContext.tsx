import React, { createContext, useContext, useState, ReactNode } from 'react'

type Language = 'pt' | 'en' | 'es'
type Currency = 'BRL' | 'USD' | 'EUR'

interface AppContextType {
  language: Language
  setLanguage: (lang: Language) => void
  currency: Currency
  setCurrency: (curr: Currency) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('pt')
  const [currency, setCurrency] = useState<Currency>('BRL')

  return (
    <AppContext.Provider value={{ language, setLanguage, currency, setCurrency }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
