export interface TravelPackage {
  id: string
  name: { pt: string; en: string; es: string }
  description: { pt: string; en: string; es: string }
  duration: { days: number; nights: number }
  departure: string
  visiting?: { pt: string[]; en: string[]; es: string[] }
  category: 'international' | 'national'
  image: string
  highlights: { pt: string[]; en: string[]; es: string[] }
  includes: { pt: string[]; en: string[]; es: string[] }
  tag?: { pt: string; en: string; es: string }
}

export const travelPackages: TravelPackage[] = [
  {
    id: 'buenos-aires',
    name: { pt: 'Buenos Aires', en: 'Buenos Aires', es: 'Buenos Aires' },
    description: {
      pt: 'Conheça o melhor de Buenos Aires em uma viagem inesquecível, com toda a elegância e cultura portenha!',
      en: 'Discover the best of Buenos Aires on an unforgettable trip, with all the elegance and porteño culture!',
      es: '¡Conoce lo mejor de Buenos Aires en un viaje inolvidable, con toda la elegancia y cultura porteña!'
    },
    duration: { days: 4, nights: 3 },
    departure: '18 Abr 2026',
    category: 'international',
    image: 'https://images.unsplash.com/photo-1619546813926-a78fa6372cd2?w=800&q=80',
    highlights: {
      pt: ['Teatro Colón', 'La Boca', 'San Telmo', 'Recoleta'],
      en: ['Teatro Colón', 'La Boca', 'San Telmo', 'Recoleta'],
      es: ['Teatro Colón', 'La Boca', 'San Telmo', 'Recoleta']
    },
    includes: {
      pt: ['Voo', 'Hotel 4★', 'Café da manhã', 'Transfer'],
      en: ['Flight', '4★ Hotel', 'Breakfast', 'Transfer'],
      es: ['Vuelo', 'Hotel 4★', 'Desayuno', 'Transfer']
    },
    tag: { pt: 'Mais Próximo', en: 'Soonest', es: 'Más Próximo' }
  },
  {
    id: 'turkey-select',
    name: { pt: 'Turquia Select', en: 'Turkey Select', es: 'Turquía Select' },
    description: {
      pt: 'Uma jornada épica pelas raízes do Cristianismo, atravessando paisagens de tirar o fôlego da Capadócia a Istambul.',
      en: 'An epic journey through the roots of Christianity, crossing breathtaking landscapes from Cappadocia to Istanbul.',
      es: 'Un viaje épico por las raíces del Cristianismo, atravesando paisajes impresionantes de Capadocia a Estambul.'
    },
    duration: { days: 14, nights: 12 },
    departure: '28 Abr 2026',
    visiting: {
      pt: ['Adana', 'Antioquia', 'Tarso', 'Capadócia', 'Afyon', 'Éfeso', 'Pamukkale', 'Izmir', 'Istambul'],
      en: ['Adana', 'Antioch', 'Tarsus', 'Cappadocia', 'Afyon', 'Ephesus', 'Pamukkale', 'Izmir', 'Istanbul'],
      es: ['Adana', 'Antioquía', 'Tarso', 'Capadocia', 'Afyon', 'Éfeso', 'Pamukkale', 'Izmir', 'Estambul']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1641128324972-af3212f0f6bd?w=800&q=80',
    highlights: {
      pt: ['Capadócia', 'Éfeso', 'Pamukkale', 'Istambul'],
      en: ['Cappadocia', 'Ephesus', 'Pamukkale', 'Istanbul'],
      es: ['Capadocia', 'Éfeso', 'Pamukkale', 'Estambul']
    },
    includes: {
      pt: ['Voo', 'Hotel 5★', 'Meia pensão', 'Guia'],
      en: ['Flight', '5★ Hotel', 'Half board', 'Guide'],
      es: ['Vuelo', 'Hotel 5★', 'Media pensión', 'Guía']
    },
    tag: { pt: 'Destaque', en: 'Featured', es: 'Destacado' }
  },
  {
    id: 'italy-select',
    name: { pt: 'Itália Select', en: 'Italy Select', es: 'Italia Select' },
    description: {
      pt: 'Uma peregrinação inesquecível pela terra dos santos, da arte e da fé, do norte ao sul da bela Itália.',
      en: 'An unforgettable pilgrimage through the land of saints, art and faith, from north to south of beautiful Italy.',
      es: 'Una peregrinación inolvidable por la tierra de los santos, el arte y la fe, de norte a sur de la bella Italia.'
    },
    duration: { days: 15, nights: 13 },
    departure: '14 Mai 2026',
    visiting: {
      pt: ['Milão', 'Pádua', 'Veneza', 'Florença', 'Siena', 'Assis', 'Cascia', 'Roma', 'Sorrento', 'Capri'],
      en: ['Milan', 'Padua', 'Venice', 'Florence', 'Siena', 'Assisi', 'Cascia', 'Rome', 'Sorrento', 'Capri'],
      es: ['Milán', 'Padua', 'Venecia', 'Florencia', 'Siena', 'Asís', 'Cascia', 'Roma', 'Sorrento', 'Capri']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800&q=80',
    highlights: {
      pt: ['Vaticano', 'Veneza', 'Assis', 'Capri'],
      en: ['Vatican', 'Venice', 'Assisi', 'Capri'],
      es: ['Vaticano', 'Venecia', 'Asís', 'Capri']
    },
    includes: {
      pt: ['Voo', 'Hotel 4★', 'Café da manhã', 'Guia PT'],
      en: ['Flight', '4★ Hotel', 'Breakfast', 'PT Guide'],
      es: ['Vuelo', 'Hotel 4★', 'Desayuno', 'Guía PT']
    },
    tag: { pt: 'Mais Vendido', en: 'Best Seller', es: 'Más Vendido' }
  },
  {
    id: 'portugal-spain',
    name: { pt: 'Sul de Portugal e Espanha', en: 'South Portugal & Spain', es: 'Sur de Portugal y España' },
    description: {
      pt: 'Da vibrante Barcelona às dunas do Algarve, passando por Granada, Sevilha e encerrando em Fátima.',
      en: 'From vibrant Barcelona to the dunes of the Algarve, through Granada, Seville and ending in Fátima.',
      es: 'Desde la vibrante Barcelona hasta las dunas del Algarve, pasando por Granada, Sevilla y terminando en Fátima.'
    },
    duration: { days: 4, nights: 3 },
    departure: '10 Jun 2026',
    visiting: {
      pt: ['Barcelona', 'Montserrat', 'Córdoba', 'Granada', 'Ronda', 'Sevilla', 'Algarve', 'Fátima'],
      en: ['Barcelona', 'Montserrat', 'Córdoba', 'Granada', 'Ronda', 'Seville', 'Algarve', 'Fátima'],
      es: ['Barcelona', 'Montserrat', 'Córdoba', 'Granada', 'Ronda', 'Sevilla', 'Algarve', 'Fátima']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1543783207-ec64e4d95325?w=800&q=80',
    highlights: {
      pt: ['Sagrada Família', 'Alhambra', 'Fátima', 'Algarve'],
      en: ['Sagrada Família', 'Alhambra', 'Fátima', 'Algarve'],
      es: ['Sagrada Família', 'Alhambra', 'Fátima', 'Algarve']
    },
    includes: {
      pt: ['Voo', 'Hotel 4★', 'Café da manhã', 'Ônibus'],
      en: ['Flight', '4★ Hotel', 'Breakfast', 'Coach'],
      es: ['Vuelo', 'Hotel 4★', 'Desayuno', 'Autobús']
    }
  },
  {
    id: 'croatia-slovenia',
    name: { pt: 'Croácia, Eslovênia e Medjugorje', en: 'Croatia, Slovenia & Medjugorje', es: 'Croacia, Eslovenia y Medjugorje' },
    description: {
      pt: 'Paisagens cristalinas dos Bálcãs e a espiritualidade única de Medjugorje, um roteiro de fé e beleza.',
      en: 'Crystal landscapes of the Balkans and the unique spirituality of Medjugorje, a route of faith and beauty.',
      es: 'Paisajes cristalinos de los Balcanes y la espiritualidad única de Medjugorje, una ruta de fe y belleza.'
    },
    duration: { days: 15, nights: 13 },
    departure: '30 Jun 2026',
    visiting: {
      pt: ['Zagreb', 'Liubliana', 'Plitvica', 'Zadar', 'Split', 'Dubrovnik', 'Mostar', 'Medjugorje', 'Sarajevo'],
      en: ['Zagreb', 'Ljubljana', 'Plitvice', 'Zadar', 'Split', 'Dubrovnik', 'Mostar', 'Medjugorje', 'Sarajevo'],
      es: ['Zagreb', 'Liubliana', 'Plitvice', 'Zadar', 'Split', 'Dubrovnik', 'Mostar', 'Medjugorje', 'Sarajevo']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1555990538-c3d47c7f1e0e?w=800&q=80',
    highlights: {
      pt: ['Dubrovnik', 'Medjugorje', 'Plitvice', 'Split'],
      en: ['Dubrovnik', 'Medjugorje', 'Plitvice', 'Split'],
      es: ['Dubrovnik', 'Medjugorje', 'Plitvice', 'Split']
    },
    includes: {
      pt: ['Voo', 'Hotel 4★', 'Meia pensão', 'Guia'],
      en: ['Flight', '4★ Hotel', 'Half board', 'Guide'],
      es: ['Vuelo', 'Hotel 4★', 'Media pensión', 'Guía']
    }
  },
  {
    id: 'korea-japan',
    name: { pt: 'Coreia e Japão', en: 'Korea & Japan', es: 'Corea y Japón' },
    description: {
      pt: 'Uma viagem extraordinária ao Extremo Oriente: a modernidade pulsante de Seul, Tóquio e a magia milenar de Quioto.',
      en: 'An extraordinary journey to the Far East: the pulsating modernity of Seoul, Tokyo and the millennial magic of Kyoto.',
      es: 'Un viaje extraordinario al Lejano Oriente: la modernidad pulsante de Seúl, Tokio y la magia milenaria de Kioto.'
    },
    duration: { days: 20, nights: 18 },
    departure: 'Out 2026',
    visiting: {
      pt: ['Seul', 'Busan', 'Jeju', 'Tóquio', 'Quioto', 'Osaka'],
      en: ['Seoul', 'Busan', 'Jeju', 'Tokyo', 'Kyoto', 'Osaka'],
      es: ['Seúl', 'Busan', 'Jeju', 'Tokio', 'Kioto', 'Osaka']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800&q=80',
    highlights: {
      pt: ['Seul', 'Monte Fuji', 'Quioto', 'Osaka'],
      en: ['Seoul', 'Mount Fuji', 'Kyoto', 'Osaka'],
      es: ['Seúl', 'Monte Fuji', 'Kioto', 'Osaka']
    },
    includes: {
      pt: ['Voo', 'Hotel 5★', 'Café da manhã', 'Guia'],
      en: ['Flight', '5★ Hotel', 'Breakfast', 'Guide'],
      es: ['Vuelo', 'Hotel 5★', 'Desayuno', 'Guía']
    },
    tag: { pt: 'Premium', en: 'Premium', es: 'Premium' }
  },
  {
    id: 'egypt-select',
    name: { pt: 'Egito Select', en: 'Egypt Select', es: 'Egipto Select' },
    description: {
      pt: 'Uma jornada fascinante pelos mistérios do Antigo Egito: Pirâmides, Cruzeiro pelo Nilo e o Monte Sinai.',
      en: 'A fascinating journey through the mysteries of Ancient Egypt: Pyramids, Nile Cruise and Mount Sinai.',
      es: 'Un viaje fascinante por los misterios del Antiguo Egipto: Pirámides, Crucero por el Nilo y el Monte Sinaí.'
    },
    duration: { days: 15, nights: 13 },
    departure: 'Nov 2026',
    visiting: {
      pt: ['Cairo', 'Assuã', 'Cruzeiro pelo Nilo', 'Luxor', 'Monte Sinai', 'Sharm el Sheik', 'Alexandria'],
      en: ['Cairo', 'Aswan', 'Nile Cruise', 'Luxor', 'Mount Sinai', 'Sharm el Sheikh', 'Alexandria'],
      es: ['Cairo', 'Asuán', 'Crucero por el Nilo', 'Luxor', 'Monte Sinaí', 'Sharm el Sheik', 'Alejandría']
    },
    category: 'international',
    image: 'https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?w=800&q=80',
    highlights: {
      pt: ['Pirâmides', 'Esfinge', 'Cruzeiro Nilo', 'Monte Sinai'],
      en: ['Pyramids', 'Sphinx', 'Nile Cruise', 'Mount Sinai'],
      es: ['Pirámides', 'Esfinge', 'Crucero Nilo', 'Monte Sinaí']
    },
    includes: {
      pt: ['Voo', 'Hotel 5★', 'Pensão completa', 'Guia'],
      en: ['Flight', '5★ Hotel', 'Full board', 'Guide'],
      es: ['Vuelo', 'Hotel 5★', 'Pensión completa', 'Guía']
    }
  },
  {
    id: 'bom-jesus-lapa',
    name: { pt: 'Bom Jesus da Lapa + Porto Seguro', en: 'Bom Jesus da Lapa + Porto Seguro', es: 'Bom Jesus da Lapa + Porto Seguro' },
    description: {
      pt: 'Fé profunda no Santuário da Lapa e praias paradisíacas de Porto Seguro, o melhor do interior e litoral baiano.',
      en: 'Deep faith at the Sanctuary of Lapa and paradisiacal beaches of Porto Seguro, the best of the Bahian countryside and coast.',
      es: 'Fe profunda en el Santuario de Lapa y playas paradisíacas de Porto Seguro, lo mejor del interior y litoral bahiano.'
    },
    duration: { days: 8, nights: 7 },
    departure: '24 Fev 2026',
    category: 'national',
    image: 'https://images.unsplash.com/photo-1483683804023-6ccdb62f86ef?w=800&q=80',
    highlights: {
      pt: ['Santuário da Lapa', 'Porto Seguro', 'Arraial d\'Ajuda', 'Trancoso'],
      en: ['Sanctuary of Lapa', 'Porto Seguro', 'Arraial d\'Ajuda', 'Trancoso'],
      es: ['Santuario de Lapa', 'Porto Seguro', 'Arraial d\'Ajuda', 'Trancoso']
    },
    includes: {
      pt: ['Aéreo', 'Hotel 4★', 'Café da manhã', 'Transfer'],
      en: ['Flight', '4★ Hotel', 'Breakfast', 'Transfer'],
      es: ['Aéreo', 'Hotel 4★', 'Desayuno', 'Transfer']
    },
    tag: { pt: 'Em Breve', en: 'Coming Soon', es: 'Próximamente' }
  },
  {
    id: 'nha-chica',
    name: { pt: 'Nhá Chica e São Lourenço', en: 'Nhá Chica & São Lourenço', es: 'Nhá Chica y São Lourenço' },
    description: {
      pt: 'Um roteiro de fé em Minas Gerais: a venerável Nhá Chica em Baependi e as águas milagrosas de São Lourenço.',
      en: 'A faith itinerary in Minas Gerais: the venerable Nhá Chica in Baependi and the miraculous waters of São Lourenço.',
      es: 'Un itinerario de fe en Minas Gerais: la venerable Nhá Chica en Baependi y las aguas milagrosas de São Lourenço.'
    },
    duration: { days: 3, nights: 2 },
    departure: '06 Mar 2026',
    category: 'national',
    image: 'https://images.unsplash.com/photo-1516559828984-fb3b99548b21?w=800&q=80',
    highlights: {
      pt: ['Baependi', 'São Lourenço', 'Parque das Águas', 'Serra da Mantiqueira'],
      en: ['Baependi', 'São Lourenço', 'Parque das Águas', 'Serra da Mantiqueira'],
      es: ['Baependi', 'São Lourenço', 'Parque das Águas', 'Serra da Mantiqueira']
    },
    includes: {
      pt: ['Ônibus Executivo', 'Hotel 3★', 'Café da manhã', 'Guia'],
      en: ['Executive Coach', '3★ Hotel', 'Breakfast', 'Guide'],
      es: ['Autobús Ejecutivo', 'Hotel 3★', 'Desayuno', 'Guía']
    }
  },
  {
    id: 'belo-horizonte',
    name: { pt: 'Belo Horizonte', en: 'Belo Horizonte', es: 'Belo Horizonte' },
    description: {
      pt: 'Descubra a vibrante capital mineira: sua gastronomia única, cultura e fé que encanta a todos.',
      en: 'Discover the vibrant capital of Minas Gerais: its unique gastronomy, culture and faith that enchants everyone.',
      es: 'Descubre la vibrante capital de Minas Gerais: su gastronomía única, cultura y fe que encanta a todos.'
    },
    duration: { days: 2, nights: 1 },
    departure: '11 Abr 2026',
    category: 'national',
    image: 'https://images.unsplash.com/photo-1609137144813-7d9921338f24?w=800&q=80',
    highlights: {
      pt: ['Pampulha', 'Mercado Central', 'Savassi', 'Igreja São José'],
      en: ['Pampulha', 'Mercado Central', 'Savassi', 'São José Church'],
      es: ['Pampulha', 'Mercado Central', 'Savassi', 'Iglesia San José']
    },
    includes: {
      pt: ['Ônibus Executivo', 'Hotel 4★', 'Café da manhã', 'City Tour'],
      en: ['Executive Coach', '4★ Hotel', 'Breakfast', 'City Tour'],
      es: ['Autobús Ejecutivo', 'Hotel 4★', 'Desayuno', 'City Tour']
    }
  },
  {
    id: 'jalapao',
    name: { pt: 'Jalapão', en: 'Jalapão', es: 'Jalapão' },
    description: {
      pt: 'Uma aventura única no coração do cerrado: dunas douradas, fervedouros e cachoeiras cristalinas do Tocantins.',
      en: 'A unique adventure in the heart of the cerrado: golden dunes, fervedouros and crystal waterfalls in Tocantins.',
      es: 'Una aventura única en el corazón del cerrado: dunas doradas, fervedouros y cascadas cristalinas en Tocantins.'
    },
    duration: { days: 7, nights: 6 },
    departure: '2º Sem 2026',
    category: 'national',
    image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80',
    highlights: {
      pt: ['Dunas do Jalapão', 'Fervedouro', 'Cachoeira da Velha', 'Cerrado'],
      en: ['Jalapão Dunes', 'Fervedouro', 'Cachoeira da Velha', 'Cerrado'],
      es: ['Dunas del Jalapão', 'Fervedouro', 'Cachoeira da Velha', 'Cerrado']
    },
    includes: {
      pt: ['Aéreo', 'Lodge', 'Pensão completa', 'Guia Local'],
      en: ['Flight', 'Lodge', 'Full board', 'Local Guide'],
      es: ['Aéreo', 'Lodge', 'Pensión completa', 'Guía Local']
    },
    tag: { pt: 'Aventura', en: 'Adventure', es: 'Aventura' }
  }
]
