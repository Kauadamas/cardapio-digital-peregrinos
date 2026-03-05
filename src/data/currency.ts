export type Currency = 'BRL' | 'USD' | 'EUR'

export const currencySymbols: Record<Currency, string> = {
  BRL: 'R$',
  USD: '$',
  EUR: '€'
}

export const currencyNames: Record<Currency, { pt: string; en: string; es: string }> = {
  BRL: {
    pt: 'Real Brasileiro',
    en: 'Brazilian Real',
    es: 'Real Brasileño'
  },
  USD: {
    pt: 'Dólar Americano',
    en: 'US Dollar',
    es: 'Dólar Estadounidense'
  },
  EUR: {
    pt: 'Euro',
    en: 'Euro',
    es: 'Euro'
  }
}
