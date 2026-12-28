export const ERAS = [
  {
    id: 'ancient',
    num: '01',
    catalogId: 'LV-ERA-001',
    label: 'Ancient Kingdoms',
    span: '377 BCE to 1017 CE',
    shortSpan: '377 BCE – 1017 CE',
    capital: 'Anuradhapura',
    region: 'North Central Province',
    coordinates: '08.3500° N, 80.3880° E',
    monuments: ['Ruwanwelisaya', 'Sigiriya Sky Palace', 'Jetavanaramaya', 'Mihintale'],
    breakthroughs: [
      'Bisokotuwa sluice valve pits revolutionizing monsoon reservoir storage',
      'Towering brick stupas engineered with lime-pozzolana earthquake cushions',
      'Brahmi rock inscriptions and palm-leaf Pali chronicle preservation',
    ],
    summary:
      'Over nearly fourteen centuries, dry-zone sovereigns united hydraulic engineering with monastic scholarship, linking terraced paddy plains to sky-piercing brick dagobas and cliff-top palaces.',
  },
  {
    id: 'polonnaruwa',
    num: '02',
    catalogId: 'LV-ERA-002',
    label: 'Polonnaruwa Golden Age',
    shortSpan: '1017 – 1236 CE',
    span: '1017 to 1236 CE',
    capital: 'Polonnaruwa',
    region: 'North Central Province',
    coordinates: '07.9403° N, 81.0188° E',
    monuments: ['Gal Vihara', 'Parakrama Samudra', 'Vatadage', 'Rankoth Vehera'],
    breakthroughs: [
      'Consolidation of five ancient reservoirs into the 2,400-hectare Parakrama Samudra',
      'Monolithic granite Buddha sculptures carved in serene meditative relief',
      'Sophisticated medieval hospitals with stone medicine troughs and surgical tools',
    ],
    summary:
      'Under King Parakramabahu I and his successors, Polonnaruwa blossomed as a garden capital where bronze casting, circular relic houses, and expansive canal networks achieved unmatched refinement.',
  },
  {
    id: 'kandyan',
    num: '03',
    catalogId: 'LV-ERA-003',
    label: 'Kandyan Kingdom',
    shortSpan: '1469 – 1815 CE',
    span: '1469 to 1815 CE',
    capital: 'Mahanuwara (Kandy)',
    region: 'Central Highlands',
    coordinates: '07.2936° N, 80.6413° E',
    monuments: ['Sri Dalada Maligawa', 'Embekke Devalaya', 'Lankatilaka', 'Royal Palace'],
    breakthroughs: [
      'Intricate timber pillar carving, gilded brasswork, and Dumbara handloom guilds',
      'Codification of Kandyan Ves choreography, Geta Bera drumming, and Nilame dress',
      'Sittara temple murals painted with natural mineral pigments and tree resin',
    ],
    summary:
      'Shielded by misted mountain passes for over three centuries, the last sovereign kingdom nurtured distinct highland architecture, royal craft villages, and the enduring Esala Perahera pageant.',
  },
  {
    id: 'colonial',
    num: '04',
    catalogId: 'LV-ERA-004',
    label: 'Maritime Colonial Era',
    shortSpan: '1505 – 1948 CE',
    span: '1505 to 1948',
    capital: 'Colombo & Galle',
    region: 'Southern & Western Coast',
    coordinates: '06.0269° N, 80.2170° E',
    monuments: ['Galle Dutch Fort', 'Star Fort Matara', 'Nine Arch Bridge', 'National Museum'],
    breakthroughs: [
      'Hybrid coral-stone bastion masonry engineered with tidal sewer drainage vaults',
      'Fusion of coastal Beeralu bobbin lace and carved teak verandah joinery',
      'Island-wide stone viaducts and mountain railways linking estates to seaports',
    ],
    summary:
      'Four centuries of Portuguese, Dutch, and British rule layered European fortifications, maritime law, and tea-country infrastructure atop resilient coastal and highland Sinhala-Tamil traditions.',
  },
  {
    id: 'living',
    num: '05',
    catalogId: 'LV-ERA-005',
    label: 'Living Preservation',
    shortSpan: '1948 – Present',
    span: '1948 to Present',
    capital: 'All Nine Provinces',
    region: 'Island-Wide Archive',
    coordinates: '07.8731° N, 80.7718° E',
    monuments: ['Central Cultural Fund Sites', 'Ambalangoda Mask Quarter', 'Dumbara Village'],
    breakthroughs: [
      'Laser scanning and multispectral imaging protecting fragile Sigiriya frescoes',
      'Community apprenticeship grants reviving endangered Laksha and Dumbara looms',
      'Open-access digital repositories indexing oral verse, drums, and family memories',
    ],
    summary:
      'Post-independence stewardship shifts from static museum glass toward living ecosystems—pairing conservation science with family-led craft guilds and participatory digital archiving.',
  },
]

export const REGION_NAMES = ['North Central', 'Central', 'Southern', 'Sabaragamuwa']

export const REGIONS = {
  'North Central': {
    coordinates: '08.1500° N, 80.5500° E',
    terrain: 'Dry-Zone Tank Plains',
    summary:
      'Heartland of Sri Lanka’s hydraulic antiquity, where vast earthen reservoirs mirror colossal stupas, forested monasteries, and carved granite sanctuaries.',
    sites: ['Anuradhapura Sacred City', 'Polonnaruwa Vatadage', 'Mihintale Sanctuary', 'Ritigala Forest Monastery'],
    festivals: ['Poson Poya Pilgrimage', 'Aluth Sahal Mangallaya', 'Duruthu Monastic Chants'],
  },
  Central: {
    coordinates: '07.2936° N, 80.6413° E',
    terrain: 'Knuckles & Hill Country',
    summary:
      'Misted valleys cradling royal Kandyan shrines, Dumbara pit looms, Pilimatalawa brass foundries, and high-elevation tea terraces.',
    sites: ['Sri Dalada Maligawa', 'Sigiriya Sky Palace', 'Embekke Devalaya', 'Dambulla Cave Temple'],
    festivals: ['Kandy Esala Perahera', 'Randoli Procession', 'Aluth Avurudu Hill Games'],
  },
  Southern: {
    coordinates: '06.0535° N, 80.2210° E',
    terrain: 'Coral Coast & Marshlands',
    summary:
      'Spice-port bastions, timber mask-carving towns, coastal Beeralu verandahs, and twilight courtyards echoing low-country Yak Bera drums.',
    sites: ['Galle Dutch Fort', 'Ambalangoda Mask Quarter', 'Star Fort Matara', 'Mulkirigala Rock Temple'],
    festivals: ['Daha Ata Sanniya', 'Kolam Folk Theater', 'Ruhunu Kataragama Esala'],
  },
  Sabaragamuwa: {
    coordinates: '06.6828° N, 80.3992° E',
    terrain: 'Rainforest Peaks & Gem Valleys',
    summary:
      'Home to sacred pilgrim peaks, heirloom gem-cutting lore, ancient cave shelters, and Sabaragamuwa’s sweeping ceremonial dance lineages.',
    sites: ['Sri Pada (Adam’s Peak)', 'Saman Devalaya Ratnapura', 'Batadombalena Cave', 'Kabaragala Forest'],
    festivals: ['Sri Pada Pilgrim Season', 'Ratnapura Saman Devale Perahera', 'Sabaragamuwa Drum Offerings'],
  },
}
