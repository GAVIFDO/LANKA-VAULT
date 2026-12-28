export const ERAS = [
  {
    id: 'ancient',
    num: '01',
    catalogId: 'LV-ERA-001',
    label: 'Ancient Kingdoms',
    span: '377 BCE to 1017 CE',
    shortSpan: '377 BCE to 1017 CE',
    capital: 'Anuradhapura',
    region: 'North Central Province',
    coordinates: '08.3500° N, 80.3880° E',
    image: '/images/anuradhapura.jpg',
    imageAlt: 'Ruwanwelisaya Stupa and carved elephant wall in Anuradhapura, Sri Lanka',
    monuments: ['Ruwanwelisaya', 'Sigiriya Sky Palace', 'Jetavanaramaya', 'Mihintale'],
    breakthroughs: [
      'Stone bisokotuwa sluice pits regulating monsoon reservoir outflow',
      'Large brick stupas built with layered earth and lime foundations',
      'Brahmi rock inscriptions and palm-leaf Pali chronicle records',
    ],
    summary:
      'Dry-zone rulers paired reservoir engineering with monastic centers, connecting paddy fields to brick stupas, cliff palaces, and early stone inscriptions across the northern plains.',
  },
  {
    id: 'polonnaruwa',
    num: '02',
    catalogId: 'LV-ERA-002',
    label: 'Polonnaruwa Golden Age',
    shortSpan: '1017 to 1236 CE',
    span: '1017 to 1236 CE',
    capital: 'Polonnaruwa',
    region: 'North Central Province',
    coordinates: '07.9403° N, 81.0188° E',
    image: '/images/polonnaruwa.jpg',
    imageAlt: 'Circular stone and brick Vatadage relic house in Polonnaruwa, Sri Lanka',
    monuments: ['Gal Vihara', 'Parakrama Samudra', 'Vatadage', 'Rankoth Vehera'],
    breakthroughs: [
      'Joining five older reservoirs into the 2,400-hectare Parakrama Samudra',
      'Granite Buddha sculptures cut directly from a single rock face at Gal Vihara',
      'Stone-built monastic hospitals with medicine troughs and iron surgical tools',
    ],
    summary:
      'Under King Parakramabahu I and his successors, Polonnaruwa grew around wide canal systems, circular relic houses, cast-bronze temple images, and royal council halls.',
  },
  {
    id: 'kandyan',
    num: '03',
    catalogId: 'LV-ERA-003',
    label: 'Kandyan Kingdom',
    shortSpan: '1469 to 1815 CE',
    span: '1469 to 1815 CE',
    capital: 'Mahanuwara (Kandy)',
    region: 'Central Highlands',
    coordinates: '07.2936° N, 80.6413° E',
    image: '/images/kandy-perahera.jpg',
    imageAlt: 'Fire dancers performing during the Kandy Esala Perahera in Sri Lanka',
    monuments: ['Sri Dalada Maligawa', 'Embekke Devalaya', 'Lankatilaka', 'Royal Palace'],
    breakthroughs: [
      'Carved timber pillars, brass foundries, and Dumbara handloom workshops',
      'Formal training in Kandyan Ves dance, Geta Bera drumming, and Nilame dress',
      'Sittara temple murals painted with mineral pigments and natural resin',
    ],
    summary:
      'Protected by highland passes for more than three centuries, the Kandyan kingdom supported guild villages, timber shrine architecture, and the annual Esala Perahera.',
  },
  {
    id: 'colonial',
    num: '04',
    catalogId: 'LV-ERA-004',
    label: 'Maritime Colonial Era',
    shortSpan: '1505 to 1948 CE',
    span: '1505 to 1948',
    capital: 'Colombo & Galle',
    region: 'Southern & Western Coast',
    coordinates: '06.0269° N, 80.2170° E',
    image: '/images/galle-fort.jpg',
    imageAlt: 'Galle Dutch Fort Lighthouse framed by coconut palms in Sri Lanka',
    monuments: ['Galle Dutch Fort', 'Star Fort Matara', 'Nine Arch Bridge', 'National Museum'],
    breakthroughs: [
      'Coral-stone and granite ramparts fitted with tidal brick drainage vaults',
      'Coastal Beeralu bobbin lace and teak verandah joinery',
      'Masonry viaducts and hill-country rail lines linking inland estates to ports',
    ],
    summary:
      'Portuguese, Dutch, and British rule added fortified coastal towns, courts, and railways alongside surviving Sinhala and Tamil craft and religious traditions.',
  },
  {
    id: 'living',
    num: '05',
    catalogId: 'LV-ERA-005',
    label: 'Living Preservation',
    shortSpan: '1948 to Present',
    span: '1948 to Present',
    capital: 'All Nine Provinces',
    region: 'Island-Wide Archive',
    coordinates: '07.8731° N, 80.7718° E',
    image: '/images/dumbara.jpg',
    imageAlt: 'Geometric threads stretched across a traditional Sri Lankan wooden handloom',
    monuments: ['Central Cultural Fund Sites', 'Ambalangoda Mask Quarter', 'Dumbara Village'],
    breakthroughs: [
      'Digital and multispectral photography monitoring Sigiriya cliff frescoes',
      'Apprenticeship support for Laksha lacquer and Dumbara weaving households',
      'Public online records indexing drum rhythms, craft steps, and family notes',
    ],
    summary:
      'Modern preservation combines archaeological maintenance with family-run craft workshops, oral history recording, and open digital archives.',
  },
]

export const REGION_NAMES = ['North Central', 'Central', 'Southern', 'Sabaragamuwa']

export const REGIONS = {
  'North Central': {
    coordinates: '08.1500° N, 80.5500° E',
    terrain: 'Dry-Zone Tank Plains',
    summary:
      'Flat agricultural plains built around earthen reservoirs, brick stupas, granite monasteries, and early rock inscriptions.',
    sites: ['Anuradhapura Sacred City', 'Polonnaruwa Vatadage', 'Mihintale', 'Ritigala Forest Monastery'],
    festivals: ['Poson Poya Pilgrimage', 'Aluth Sahal Mangallaya', 'Duruthu Monastic Chants'],
  },
  Central: {
    coordinates: '07.2936° N, 80.6413° E',
    terrain: 'Knuckles & Hill Country',
    summary:
      'Highland valleys housing the Temple of the Tooth, Sigiriya, Dumbara pit looms, and Pilimatalawa brass foundries.',
    sites: ['Sri Dalada Maligawa', 'Sigiriya Sky Palace', 'Embekke Devalaya', 'Dambulla Cave Temple'],
    festivals: ['Kandy Esala Perahera', 'Randoli Procession', 'Aluth Avurudu Hill Games'],
  },
  Southern: {
    coordinates: '06.0535° N, 80.2210° E',
    terrain: 'Coral Coast & Marshlands',
    summary:
      'Fortified port towns, Ambalangoda kaduru mask workshops, Weligama Beeralu verandahs, and low-country Yak Bera drumming.',
    sites: ['Galle Dutch Fort', 'Ambalangoda Mask Quarter', 'Star Fort Matara', 'Mulkirigala Rock Temple'],
    festivals: ['Daha Ata Sanniya', 'Kolam Folk Theater', 'Ruhunu Kataragama Esala'],
  },
  Sabaragamuwa: {
    coordinates: '06.6828° N, 80.3992° E',
    terrain: 'Rainforest Peaks & Gem Valleys',
    summary:
      'Pilgrim peaks, alluvial gem-mining valleys, prehistoric rock shelters, and regional Sabaragamuwa drum traditions.',
    sites: ['Sri Pada (Adam’s Peak)', 'Saman Devalaya Ratnapura', 'Batadombalena Cave', 'Kabaragala Forest'],
    festivals: ['Sri Pada Pilgrim Season', 'Ratnapura Saman Devale Perahera', 'Sabaragamuwa Drum Offerings'],
  },
}
