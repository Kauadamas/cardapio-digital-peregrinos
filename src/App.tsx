import React, { useState, useEffect } from 'react'
import { Globe, Globe2, MapPin, Home, User, ChevronRight, Calendar, Clock, Phone, Star, Check, ArrowLeft, ExternalLink } from 'lucide-react'
import { travelPackages, TravelPackage } from './data/packages'
import { translations } from './i18n/translations'

import './index.css'

type Language = 'pt' | 'en' | 'es'
type Currency = 'BRL' | 'USD' | 'EUR'
type Tab = 'home' | 'international' | 'national' | 'about'

const tagColors: Record<string, string> = {
  'Mais Vendido': 'bg-amber-500', 'Best Seller': 'bg-amber-500', 'Más Vendido': 'bg-amber-500',
  'Destaque': 'bg-blue-500', 'Featured': 'bg-blue-500', 'Destacado': 'bg-blue-500',
  'Premium': 'bg-purple-600',
  'Mais Próximo': 'bg-emerald-500', 'Soonest': 'bg-emerald-500', 'Más Próximo': 'bg-emerald-500',
  'Em Breve': 'bg-orange-500', 'Coming Soon': 'bg-orange-500', 'Próximamente': 'bg-orange-500',
  'Aventura': 'bg-teal-500', 'Adventure': 'bg-teal-500',
}

function useScreenKey(dep: unknown) {
  const [key, setKey] = useState(0)
  useEffect(() => { setKey(k => k + 1) }, [dep])
  return key
}

function App() {
  const [language, setLanguage] = useState<Language>('pt')
  const [currency, setCurrency] = useState<Currency>('BRL')
  const [activeTab, setActiveTab] = useState<Tab>('home')
  const [selectedPackage, setSelectedPackage] = useState<TravelPackage | null>(null)
  const [showSettings, setShowSettings] = useState(false)
  const screenKey = useScreenKey(activeTab)

  const t = translations[language]
  const internationalPackages = travelPackages.filter(p => p.category === 'international')
  const nationalPackages = travelPackages.filter(p => p.category === 'national')
  const whatsappUrl = 'https://wa.me/551146241424'

  return (
    <>
      <div className="bg-orb bg-orb-1" />
      <div className="bg-orb bg-orb-2" />
      <div className="bg-orb bg-orb-3" />

      <div className="phone-wrapper">
        <div className="phone-shell">
          <div className="phone-side-button-right" />
          <div className="phone-side-button-left-1" />
          <div className="phone-side-button-left-2" />
          <div className="phone-side-button-left-3" />

          <div className="app-screen">
            {selectedPackage ? (
              <PackageDetail
                pkg={selectedPackage}
                language={language}
                currency={currency}
                t={t}
                onBack={() => setSelectedPackage(null)}
                whatsappUrl={whatsappUrl}
              />
            ) : showSettings ? (
              <SettingsScreen
                language={language}
                setLanguage={setLanguage}
                currency={currency}
                setCurrency={setCurrency}
                onBack={() => setShowSettings(false)}
              />
            ) : (
              <div key={screenKey} className="screen-enter pb-2">
                {activeTab === 'home' && (
                  <HomeScreen language={language} t={t} onSelectPackage={setSelectedPackage} onTabChange={setActiveTab} whatsappUrl={whatsappUrl} />
                )}
                {activeTab === 'international' && (
                  <PackageListScreen title={t.nav.international} packages={internationalPackages} language={language} t={t} onSelectPackage={setSelectedPackage} />
                )}
                {activeTab === 'national' && (
                  <PackageListScreen title={t.nav.national} packages={nationalPackages} language={language} t={t} onSelectPackage={setSelectedPackage} />
                )}
                {activeTab === 'about' && (
                  <AboutScreen language={language} t={t} whatsappUrl={whatsappUrl} onSettings={() => setShowSettings(true)} />
                )}
              </div>
            )}
          </div>

          {!selectedPackage && !showSettings && (
            <BottomNav activeTab={activeTab} onTabChange={setActiveTab} t={t} />
          )}
        </div>
        <div className="phone-reflection" />
      </div>
    </>
  )
}

function HomeScreen({ language, t, onSelectPackage, onTabChange, whatsappUrl }: {
  language: Language
  t: typeof translations['pt']
  onSelectPackage: (p: TravelPackage) => void
  onTabChange: (tab: Tab) => void
  whatsappUrl: string
}) {
  const featured = travelPackages.filter(p => p.tag)
  const upcoming = travelPackages.slice(0, 4)

  return (
    <div>
      <div className="relative h-72 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&q=85"
          alt="hero"
          className="w-full h-full object-cover hero-img"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/80" />
        <div className="absolute inset-0 flex flex-col justify-between p-5 notch-offset">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2.5 fade-enter" style={{ animationDelay: '0.1s' }}>
              <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-amber-600 rounded-full flex items-center justify-center shadow-lg ring-2 ring-amber-300/30">
                <span className="text-base font-bold text-slate-900">P</span>
              </div>
              <div>
                <p className="text-white font-bold text-sm leading-none">Peregrinos Brasil</p>
                <p className="text-amber-300 text-xs">Travel & Tourism</p>
              </div>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-full px-3 py-1 border border-white/20 fade-enter" style={{ animationDelay: '0.2s' }}>
              <span className="text-white text-xs font-semibold tracking-widest">2026</span>
            </div>
          </div>

          <div className="fade-enter" style={{ animationDelay: '0.25s' }}>
            <p className="text-amber-300 text-xs font-semibold uppercase tracking-[0.2em] mb-1">{t.hero.subtitle}</p>
            <h1 className="text-white text-xl font-bold leading-tight mb-4 drop-shadow-lg">
              {t.hero.title}
            </h1>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-amber-500 text-slate-900 text-sm font-bold px-5 py-2.5 rounded-full shadow-xl btn-pulse"
            >
              <Phone className="w-4 h-4" />
              <span>{t.hero.cta}</span>
            </a>
          </div>
        </div>
      </div>

      <div className="px-4 pt-5">
        <div className="grid grid-cols-2 gap-3 mb-6 card-stagger">
          <button
            onClick={() => onTabChange('international')}
            className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 text-left shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            <Globe2 className="w-7 h-7 text-amber-400 mb-2" />
            <p className="text-white font-bold text-sm">{t.nav.international}</p>
            <p className="text-slate-400 text-xs mt-0.5">7 {language === 'pt' ? 'roteiros' : language === 'en' ? 'routes' : 'rutas'}</p>
          </button>
          <button
            onClick={() => onTabChange('national')}
            className="bg-gradient-to-br from-amber-500 to-amber-700 rounded-2xl p-4 text-left shadow-lg hover:shadow-xl hover:scale-[1.02]"
          >
            <MapPin className="w-7 h-7 text-white mb-2" />
            <p className="text-white font-bold text-sm">{t.nav.national}</p>
            <p className="text-amber-100 text-xs mt-0.5">4 {language === 'pt' ? 'roteiros' : language === 'en' ? 'routes' : 'rutas'}</p>
          </button>
        </div>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-slate-900 font-bold text-base">
              {language === 'pt' ? 'Destaques' : language === 'en' ? 'Featured' : 'Destacados'}
            </h2>
            <button onClick={() => onTabChange('international')} className="text-amber-600 text-xs font-semibold flex items-center gap-0.5">
              {language === 'pt' ? 'Ver todos' : language === 'en' ? 'See all' : 'Ver todos'}
              <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex space-x-3 overflow-x-auto pb-2 -mx-4 px-4" style={{ scrollbarWidth: 'none' }}>
            {featured.map((pkg, i) => (
              <FeaturedCard key={pkg.id} pkg={pkg} language={language} onSelect={onSelectPackage} index={i} />
            ))}
          </div>
        </div>

        <div className="mb-4">
          <h2 className="text-slate-900 font-bold text-base mb-3">
            {language === 'pt' ? 'Próximas Saídas' : language === 'en' ? 'Upcoming Departures' : 'Próximas Salidas'}
          </h2>
          <div className="space-y-3 card-stagger">
            {upcoming.map(pkg => (
              <UpcomingCard key={pkg.id} pkg={pkg} language={language} onSelect={onSelectPackage} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

function FeaturedCard({ pkg, language, onSelect, index }: {
  pkg: TravelPackage
  language: Language
  onSelect: (p: TravelPackage) => void
  index: number
}) {
  const tagLabel = pkg.tag?.[language]
  const tagColor = tagLabel ? tagColors[tagLabel] ?? 'bg-slate-600' : ''

  return (
    <button
      onClick={() => onSelect(pkg)}
      className="flex-shrink-0 w-52 rounded-2xl overflow-hidden shadow-lg bg-white fade-enter hover:shadow-2xl hover:scale-[1.02]"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <div className="relative h-32 overflow-hidden">
        <img src={pkg.image} alt={pkg.name[language]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
        {tagLabel && (
          <span className={`absolute top-2 left-2 ${tagColor} text-white text-xs font-bold px-2 py-0.5 rounded-full shadow`}>
            {tagLabel}
          </span>
        )}
        <div className="absolute bottom-2 left-3 right-3">
          <p className="text-white font-bold text-sm leading-tight line-clamp-2">{pkg.name[language]}</p>
        </div>
      </div>
      <div className="p-3">
        <div className="flex items-center text-slate-500 text-xs mb-1">
          <Clock className="w-3 h-3 mr-1 text-amber-500" />
          <span>{pkg.duration.days}d / {pkg.duration.nights}n</span>
        </div>
        <div className="flex items-center text-slate-500 text-xs">
          <Calendar className="w-3 h-3 mr-1 text-amber-500" />
          <span>{pkg.departure}</span>
        </div>
      </div>
    </button>
  )
}

function UpcomingCard({ pkg, language, onSelect }: {
  pkg: TravelPackage
  language: Language
  onSelect: (p: TravelPackage) => void
}) {
  return (
    <button
      onClick={() => onSelect(pkg)}
      className="w-full flex items-center bg-white rounded-2xl p-3 shadow-sm text-left border border-slate-100 hover:shadow-md hover:border-amber-100 hover:bg-amber-50/30"
    >
      <div className="relative w-20 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <img src={pkg.image} alt={pkg.name[language]} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
      </div>
      <div className="ml-3 flex-1 min-w-0">
        <p className="font-bold text-slate-900 text-sm leading-tight line-clamp-1">{pkg.name[language]}</p>
        <p className="text-slate-500 text-xs mt-0.5 line-clamp-1">{pkg.description[language]}</p>
        <div className="flex items-center mt-1.5 space-x-3">
          <span className="text-amber-600 text-xs font-semibold flex items-center">
            <Clock className="w-3 h-3 mr-1" />{pkg.duration.days}d
          </span>
          <span className="text-slate-400 text-xs flex items-center">
            <Calendar className="w-3 h-3 mr-1" />{pkg.departure}
          </span>
        </div>
      </div>
      <ChevronRight className="w-5 h-5 text-slate-300 flex-shrink-0 ml-2" />
    </button>
  )
}

function PackageListScreen({ title, packages, language, t, onSelectPackage }: {
  title: string
  packages: TravelPackage[]
  language: Language
  t: typeof translations['pt']
  onSelectPackage: (p: TravelPackage) => void
}) {
  return (
    <div>
      <div className="bg-white px-4 pt-6 pb-4 border-b border-slate-100 sticky top-0 z-10 notch-offset">
        <h1 className="text-slate-900 font-bold text-xl">{title}</h1>
        <p className="text-slate-400 text-sm mt-0.5">
          {packages.length} {language === 'pt' ? 'roteiros disponíveis' : language === 'en' ? 'routes available' : 'rutas disponibles'}
        </p>
      </div>
      <div className="px-4 pt-4 space-y-4 card-stagger">
        {packages.map(pkg => (
          <PackageCard key={pkg.id} pkg={pkg} language={language} t={t} onSelect={onSelectPackage} />
        ))}
      </div>
    </div>
  )
}

function PackageCard({ pkg, language, onSelect }: {
  pkg: TravelPackage
  language: Language
  t?: typeof translations['pt']
  onSelect: (p: TravelPackage) => void
}) {
  const tagLabel = pkg.tag?.[language]
  const tagColor = tagLabel ? tagColors[tagLabel] ?? 'bg-slate-600' : ''

  return (
    <button
      onClick={() => onSelect(pkg)}
      className="w-full bg-white rounded-2xl overflow-hidden shadow-md text-left border border-slate-100 hover:shadow-xl hover:border-amber-100 hover:-translate-y-0.5"
    >
      <div className="relative h-44 overflow-hidden">
        <img src={pkg.image} alt={pkg.name[language]} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
        {tagLabel && (
          <span className={`absolute top-3 right-3 ${tagColor} text-white text-xs font-bold px-3 py-1 rounded-full shadow`}>
            {tagLabel}
          </span>
        )}
        <div className="absolute bottom-3 left-4 right-4">
          <h3 className="text-white font-bold text-lg leading-tight drop-shadow-lg">{pkg.name[language]}</h3>
        </div>
      </div>
      <div className="p-4">
        <p className="text-slate-500 text-sm line-clamp-2 mb-3">{pkg.description[language]}</p>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-slate-600 text-xs">
              <Clock className="w-3.5 h-3.5 mr-1 text-amber-500" />
              <span>{pkg.duration.days}d / {pkg.duration.nights}n</span>
            </div>
            <div className="flex items-center text-slate-600 text-xs">
              <Calendar className="w-3.5 h-3.5 mr-1 text-amber-500" />
              <span>{pkg.departure}</span>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-amber-500" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {pkg.highlights[language].slice(0, 3).map((h, i) => (
            <span key={i} className="bg-amber-50 text-amber-700 text-xs px-2.5 py-1 rounded-full font-medium border border-amber-100">
              {h}
            </span>
          ))}
        </div>
      </div>
    </button>
  )
}

function PackageDetail({ pkg, language, currency, t, onBack, whatsappUrl }: {
  pkg: TravelPackage
  language: Language
  currency: Currency
  currencySymbol?: string
  t: typeof translations['pt']
  onBack: () => void
  whatsappUrl: string
}) {
  const waMsgUrl = `${whatsappUrl}?text=${encodeURIComponent(
    language === 'pt' ? `Olá! Tenho interesse no roteiro: ${pkg.name[language]}` :
    language === 'en' ? `Hello! I'm interested in the trip: ${pkg.name[language]}` :
    `¡Hola! Estoy interesado en el viaje: ${pkg.name[language]}`
  )}`

  return (
    <div className="detail-enter bg-white min-h-full">
      <div className="relative h-72 overflow-hidden">
        <img src={pkg.image} alt={pkg.name[language]} className="w-full h-full object-cover hero-img" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

        <button
          onClick={onBack}
          className="absolute top-5 left-4 w-10 h-10 bg-black/30 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 hover:bg-black/50"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </button>

        <div className="absolute bottom-4 left-4 right-4">
          {pkg.tag && (
            <span className={`${tagColors[pkg.tag[language]] ?? 'bg-slate-600'} text-white text-xs font-bold px-3 py-1 rounded-full mb-2 inline-block`}>
              {pkg.tag[language]}
            </span>
          )}
          <h1 className="text-white text-2xl font-bold leading-tight drop-shadow-xl">{pkg.name[language]}</h1>
          <div className="flex items-center space-x-4 mt-2">
            <span className="text-amber-300 text-sm flex items-center font-medium">
              <Clock className="w-4 h-4 mr-1" />{pkg.duration.days} {t.packages.days} / {pkg.duration.nights} {t.packages.nights}
            </span>
            <span className="text-amber-300 text-sm flex items-center font-medium">
              <Calendar className="w-4 h-4 mr-1" />{pkg.departure}
            </span>
          </div>
        </div>
      </div>

      <div className="px-4 pt-5 card-stagger">
        <p className="text-slate-600 text-sm leading-relaxed mb-5">{pkg.description[language]}</p>

        <div className="bg-amber-50 rounded-2xl p-4 mb-4 border border-amber-100">
          <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center">
            <Star className="w-4 h-4 text-amber-500 mr-2" />
            {language === 'pt' ? 'Destaques do Roteiro' : language === 'en' ? 'Trip Highlights' : 'Puntos Destacados'}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {pkg.highlights[language].map((h, i) => (
              <div key={i} className="flex items-center text-sm text-slate-700">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 mr-2 flex-shrink-0" />
                {h}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-50 rounded-2xl p-4 mb-4 border border-slate-100">
          <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center">
            <Check className="w-4 h-4 text-green-500 mr-2" />
            {language === 'pt' ? 'O que está incluído' : language === 'en' ? "What's included" : 'Qué está incluido'}
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {pkg.includes[language].map((inc, i) => (
              <div key={i} className="flex items-center text-sm text-slate-700">
                <Check className="w-3.5 h-3.5 text-green-500 mr-2 flex-shrink-0" />
                {inc}
              </div>
            ))}
          </div>
        </div>

        {pkg.visiting && (
          <div className="bg-blue-50 rounded-2xl p-4 mb-4 border border-blue-100">
            <h3 className="font-bold text-slate-900 text-sm mb-3 flex items-center">
              <MapPin className="w-4 h-4 text-blue-500 mr-2" />
              {t.packages.visiting}
            </h3>
            <div className="flex flex-wrap gap-2">
              {pkg.visiting[language].map((city, i) => (
                <span key={i} className="bg-white text-blue-700 text-xs px-3 py-1 rounded-full font-medium border border-blue-200 shadow-sm">
                  {city}
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-4 mb-5 text-center">
          <p className="text-slate-400 text-xs mb-1">
            {language === 'pt' ? 'Valores em' : language === 'en' ? 'Prices in' : 'Precios en'} {currency}
          </p>
          <p className="text-amber-300 font-bold text-base mb-1">
            {language === 'pt' ? 'Consulte condições e valores' : language === 'en' ? 'Inquire for prices & conditions' : 'Consulte precios y condiciones'}
          </p>
          <p className="text-slate-400 text-xs">
            {language === 'pt' ? 'Parcelamento disponível • Grupo e individual' : language === 'en' ? 'Installments available • Group & individual' : 'Cuotas disponibles • Grupo e individual'}
          </p>
        </div>

        <a
          href={waMsgUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-2 w-full bg-green-500 text-white font-bold py-4 rounded-2xl shadow-lg hover:bg-green-400 hover:shadow-green-500/40 mb-3"
        >
          <Phone className="w-5 h-5" />
          <span>{language === 'pt' ? 'Reservar via WhatsApp' : language === 'en' ? 'Book via WhatsApp' : 'Reservar por WhatsApp'}</span>
        </a>

        <a
          href="https://peregrinosbrasil.com"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center space-x-2 w-full bg-slate-100 text-slate-700 font-semibold py-3.5 rounded-2xl hover:bg-slate-200 mb-6"
        >
          <ExternalLink className="w-4 h-4" />
          <span>peregrinosbrasil.com</span>
        </a>
      </div>
    </div>
  )
}

function AboutScreen({ language, t, whatsappUrl, onSettings }: {
  language: Language
  t: typeof translations['pt']
  whatsappUrl: string
  onSettings: () => void
}) {
  return (
    <div className="px-4 pt-6 pb-4 notch-offset card-stagger">
      <h1 className="text-slate-900 font-bold text-xl mb-1">{t.about.title}</h1>
      <p className="text-slate-400 text-sm mb-5">peregrinosbrasil.com</p>

      <div className="relative rounded-2xl overflow-hidden mb-5 h-48">
        <img
          src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
          alt="About"
          className="w-full h-full object-cover hero-img"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-white font-bold text-lg drop-shadow">Cássia & Fátima</p>
          <p className="text-amber-300 text-sm">
            {language === 'pt' ? 'Proprietárias e Guias' : language === 'en' ? 'Owners & Guides' : 'Propietarias y Guías'}
          </p>
        </div>
      </div>

      <p className="text-slate-600 text-sm leading-relaxed mb-5">{t.about.description}</p>

      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-amber-50 rounded-2xl p-4 text-center border border-amber-100 hover:scale-[1.02]">
          <p className="text-3xl font-bold text-amber-600">15+</p>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            {language === 'pt' ? 'Anos de Experiência' : language === 'en' ? 'Years Experience' : 'Años Experiencia'}
          </p>
        </div>
        <div className="bg-slate-50 rounded-2xl p-4 text-center border border-slate-100 hover:scale-[1.02]">
          <p className="text-3xl font-bold text-slate-700">5k+</p>
          <p className="text-xs text-slate-600 mt-1 font-medium">
            {language === 'pt' ? 'Viajantes Felizes' : language === 'en' ? 'Happy Travelers' : 'Viajeros Felices'}
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-4">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"
          className="flex items-center px-4 py-3.5 border-b border-slate-100 hover:bg-slate-50">
          <div className="w-9 h-9 bg-green-100 rounded-full flex items-center justify-center mr-3">
            <Phone className="w-4 h-4 text-green-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">WhatsApp</p>
            <p className="text-xs text-slate-400">+55 (11) 4624-1424</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300" />
        </a>
        <a href="https://peregrinosbrasil.com" target="_blank" rel="noopener noreferrer"
          className="flex items-center px-4 py-3.5 hover:bg-slate-50">
          <div className="w-9 h-9 bg-blue-100 rounded-full flex items-center justify-center mr-3">
            <Globe className="w-4 h-4 text-blue-600" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-slate-900">Website</p>
            <p className="text-xs text-slate-400">peregrinosbrasil.com</p>
          </div>
          <ChevronRight className="w-4 h-4 text-slate-300" />
        </a>
      </div>

      <button onClick={onSettings}
        className="flex items-center w-full px-4 py-3.5 bg-white rounded-2xl border border-slate-100 shadow-sm hover:bg-slate-50">
        <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center mr-3">
          <Globe2 className="w-4 h-4 text-slate-600" />
        </div>
        <div className="flex-1 text-left">
          <p className="text-sm font-semibold text-slate-900">
            {language === 'pt' ? 'Idioma & Moeda' : language === 'en' ? 'Language & Currency' : 'Idioma y Moneda'}
          </p>
          <p className="text-xs text-slate-400">
            {language === 'pt' ? 'Português' : language === 'en' ? 'English' : 'Español'} · BRL / USD / EUR
          </p>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-300" />
      </button>
    </div>
  )
}

function SettingsScreen({ language, setLanguage, currency, setCurrency, onBack }: {
  language: Language
  setLanguage: (l: Language) => void
  currency: Currency
  setCurrency: (c: Currency) => void
  onBack: () => void
}) {
  const langs: { value: Language; label: string; flag: string }[] = [
    { value: 'pt', label: 'Português (BR)', flag: '🇧🇷' },
    { value: 'en', label: 'English', flag: '🇺🇸' },
    { value: 'es', label: 'Español', flag: '🇪🇸' }
  ]
  const currencies: { value: Currency; label: string; symbol: string }[] = [
    { value: 'BRL', label: 'Real Brasileiro', symbol: 'R$' },
    { value: 'USD', label: 'US Dollar', symbol: '$' },
    { value: 'EUR', label: 'Euro', symbol: '€' }
  ]

  return (
    <div className="fade-enter px-4 pt-6 pb-6 notch-offset">
      <div className="flex items-center mb-6">
        <button onClick={onBack} className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center mr-3 hover:bg-slate-200">
          <ArrowLeft className="w-5 h-5 text-slate-700" />
        </button>
        <h1 className="text-slate-900 font-bold text-xl">
          {language === 'pt' ? 'Preferências' : language === 'en' ? 'Preferences' : 'Preferencias'}
        </h1>
      </div>

      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3 px-1">
        {language === 'pt' ? 'Idioma' : language === 'en' ? 'Language' : 'Idioma'}
      </p>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden mb-5">
        {langs.map((lang, i) => (
          <button key={lang.value} onClick={() => setLanguage(lang.value)}
            className={`flex items-center w-full px-4 py-3.5 hover:bg-slate-50 ${i < langs.length - 1 ? 'border-b border-slate-100' : ''}`}>
            <span className="text-2xl mr-3">{lang.flag}</span>
            <span className="flex-1 text-left text-sm font-medium text-slate-900">{lang.label}</span>
            {language === lang.value && (
              <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>

      <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-3 px-1">
        {language === 'pt' ? 'Moeda' : language === 'en' ? 'Currency' : 'Moneda'}
      </p>
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        {currencies.map((curr, i) => (
          <button key={curr.value} onClick={() => setCurrency(curr.value)}
            className={`flex items-center w-full px-4 py-3.5 hover:bg-slate-50 ${i < currencies.length - 1 ? 'border-b border-slate-100' : ''}`}>
            <div className="w-9 h-9 bg-slate-100 rounded-full flex items-center justify-center mr-3">
              <span className="font-bold text-slate-600 text-sm">{curr.symbol}</span>
            </div>
            <div className="flex-1 text-left">
              <p className="text-sm font-medium text-slate-900">{curr.value}</p>
              <p className="text-xs text-slate-400">{curr.label}</p>
            </div>
            {currency === curr.value && (
              <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center">
                <Check className="w-3 h-3 text-white" />
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

function BottomNav({ activeTab, onTabChange, t }: {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
  t: typeof translations['pt']
}) {
  return (
    <nav className="app-bottom-nav" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <NavItem id="home" icon={Home} label="Home" active={activeTab === 'home'} onClick={() => onTabChange('home')} />
      <NavItem id="international" icon={Globe2} label={t.nav.international.split(' ')[0]} active={activeTab === 'international'} onClick={() => onTabChange('international')} />
      <NavItem id="national" icon={MapPin} label={t.nav.national.split(' ')[0]} active={activeTab === 'national'} onClick={() => onTabChange('national')} />
      <NavItem id="about" icon={User} label={t.nav.about} active={activeTab === 'about'} onClick={() => onTabChange('about')} />
    </nav>
  )
}

function NavItem({ icon: Icon, label, active, onClick }: {
  id: Tab
  icon: React.FC<{ className?: string }>
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button onClick={onClick} className="flex-1 flex flex-col items-center py-3 relative">
      <div className={`transition-all duration-200 ${active ? 'scale-110' : 'scale-100'}`}>
        <Icon className={`w-6 h-6 transition-colors duration-200 ${active ? 'text-amber-500' : 'text-slate-400'}`} />
      </div>
      <span className={`text-xs mt-0.5 font-medium transition-colors duration-200 ${active ? 'text-amber-500' : 'text-slate-400'}`}>
        {label}
      </span>
      {active && (
        <div className="absolute bottom-1 w-5 h-0.5 rounded-full bg-amber-500" style={{ animation: 'screenFadeIn 0.2s ease both' }} />
      )}
    </button>
  )
}

export default App
