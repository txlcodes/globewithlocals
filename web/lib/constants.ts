import { PLACEHOLDER_IMG } from './placeholder';
// Types
export interface CityData {
  id: string;
  name: string;
  image: string;
  localAngle: string;
  guidesCount: number;
}

export interface AttractionData {
  id: string;
  title: string;
  location: string;
  whyLocal: string;
  experts: number;
  image: string;
}

export const CITIES: CityData[] = [
  // City by city launch. Only cities with live tours appear here; add the next
  // one the day its supply is imported and reviewed.
  { id: 'rome', name: 'Rome', image: 'https://images.globewithlocals.com/site/city-rome/1600.webp', localAngle: 'Colosseum, Vatican and day trips', guidesCount: 299 },
  { id: 'florence', name: 'Florence', image: 'https://images.globewithlocals.com/site/city-florence/1600.webp', localAngle: 'Pasta classes, the Duomo and Chianti trips', guidesCount: 300 },
  { id: 'venice', name: 'Venice', image: 'https://images.globewithlocals.com/site/city-venice/1600.webp', localAngle: 'Canals, lagoon islands and gondolas', guidesCount: 300 },
  { id: 'milan', name: 'Milan', image: 'https://images.globewithlocals.com/site/city-milan/1600.webp', localAngle: 'The Last Supper, the Duomo and Lake Como', guidesCount: 300 },
  { id: 'naples', name: 'Naples', image: 'https://images.globewithlocals.com/site/city-naples/1600.webp', localAngle: 'Pompeii, Capri and pizza classes', guidesCount: 300 },
  { id: 'paris', name: 'Paris', image: 'https://images.globewithlocals.com/site/city-paris/1600.webp', localAngle: 'The Louvre, the Eiffel Tower and Versailles', guidesCount: 302 },
  { id: 'barcelona', name: 'Barcelona', image: 'https://images.globewithlocals.com/site/city-barcelona/1600.webp', localAngle: 'Gaudi, tapas and Montserrat', guidesCount: 302 },
];

export const ATTRACTIONS: AttractionData[] = [
  { id: 'a1', title: 'Colosseum', location: 'Rome', whyLocal: 'Gladiator history beyond the audio guide', experts: 0, image: 'https://images.globewithlocals.com/rome/colosseum-roman-forum-and-palatine-hill-walk-with-a-local-guide/1.webp' },
  { id: 'a2', title: 'Vatican Museums', location: 'Rome', whyLocal: 'The Sistine Chapel without the wandering', experts: 0, image: 'https://images.globewithlocals.com/rome/guided-vatican-museums-and-sistine-chapel-visit-with-basilica-and-dome-options/2.webp' },
  { id: 'a3', title: 'Pantheon', location: 'Rome', whyLocal: 'Nearly two thousand years under one dome', experts: 0, image: 'https://images.globewithlocals.com/rome/pantheon-entry-with-audio-guide-and-host-support/1.webp' },
  { id: 'a4', title: 'Catacombs of Rome', location: 'Rome', whyLocal: 'Early Christian Rome, underground', experts: 0, image: 'https://images.globewithlocals.com/rome/underground-rome-st-callixtus-catacombs-with-a-guide/1.webp' },
  { id: 'a5', title: 'Trevi Fountain', location: 'Rome', whyLocal: 'The aqueduct beneath the fountain', experts: 0, image: 'https://images.globewithlocals.com/rome/trevi-fountain-visit-with-a-descent-into-the-underground-aqueduct/1.webp' },
  { id: 'a6', title: "Tivoli and Hadrian's Villa", location: 'Rome', whyLocal: "An emperor's retreat outside Rome", experts: 0, image: 'https://images.globewithlocals.com/rome/half-day-excursion-to-tivoli-s-hadrian-s-villa-and-renaissance-gardens/1.webp' },
];

// Moved to lib/cityCountryMap.ts so middleware.ts can import it without
// pulling this entire file into the Edge bundle. Re-exported here so all the
// existing `from '@/lib/constants'` imports keep working unchanged.
export { CITY_URL_MAP, VALID_COUNTRIES } from './cityCountryMap';
import { CITY_URL_MAP } from './cityCountryMap';

export function getCityUrl(cityName: string, cityId: string): string {
  const mapping = CITY_URL_MAP[cityId.toLowerCase()];
  if (mapping) {
    return `/${mapping.country}/${mapping.city}`;
  }
  const citySlug = cityName.toLowerCase().replace(/\s+/g, '-');
  return `/italy/${citySlug}`;
}

export const AGRA_INFO_SLUGS = [
  'things-to-do-in-agra', 'places-to-visit-in-agra', '1-day-agra-itinerary',
  'taj-mahal-ticket-price-2026', 'taj-mahal-opening-time', 'is-taj-mahal-closed-on-friday',
  'agra-travel-guide-2026', 'taj-mahal', 'agra-fort', 'fatehpur-sikri',
  'agra-gatimaan-entry-ticket', 'delhi-to-agra', 'same-day-agra-tour-from-delhi',
  'best-time-to-visit-agra'
];

export const DELHI_INFO_SLUGS = [
  'delhi-travel-guide-2026', 'red-fort', 'qutub-minar', 'humayuns-tomb',
  'india-gate', 'things-to-do-in-delhi', 'delhi-1-day-itinerary'
];

export const JAIPUR_INFO_SLUGS = [
  'things-to-do-in-jaipur', 'jaipur-travel-guide-2026',
  '1-day-jaipur-itinerary', 'amber-fort', 'hawa-mahal',
  'city-palace-jaipur', 'nahargarh-fort', 'places-to-visit-in-jaipur',
  'jantar-mantar-jaipur', 'jal-mahal', 'jaipur-shopping-guide',
  'best-time-to-visit-jaipur', '2-day-jaipur-itinerary'
];

export const PHUKET_INFO_SLUGS = [
  'things-to-do-in-phuket', 'phuket-travel-guide-2026',
  'big-buddha-phuket', 'wat-chalong', 'phuket-old-town',
  'phuket-1-day-itinerary', 'phi-phi-islands', 'phang-nga-bay',
  'james-bond-island-phuket', 'phuket-island-hopping',
  'muay-thai-training-phuket',
  // Authority pages batch 2 (2026-08)
  'best-time-to-visit-phuket', 'phuket-beaches-guide', 'phuket-3-day-itinerary',
  'maya-bay-phuket', 'phuket-elephant-sanctuary-guide', 'phuket-food-guide',
  'phuket-diving-snorkeling-guide'
];

export const BANGKOK_INFO_SLUGS = [
  'things-to-do-in-bangkok', 'bangkok-travel-guide-2026',
  'grand-palace-bangkok', 'wat-pho', 'wat-arun',
  '1-day-bangkok-itinerary', 'floating-market-bangkok',
  'bangkok-canal-tour', 'chatuchak-weekend-market',
  'places-to-visit-in-bangkok',
  // Authority pages batch 2 (2026-08)
  'best-time-to-visit-bangkok', '3-day-bangkok-itinerary',
  'bangkok-ayutthaya-day-trip', 'chinatown-yaowarat-bangkok',
  'where-to-stay-in-bangkok', 'bangkok-street-food-guide',
  'khao-san-road-bangkok', 'bangkok-kanchanaburi-day-trip'
];

export const CHIANG_MAI_INFO_SLUGS = [
  'chiang-mai-burning-season-guide', 'best-time-to-visit-chiang-mai',
  'chiang-mai-3-day-itinerary', 'yi-peng-lantern-festival-chiang-mai',
  'doi-suthep-chiang-mai', 'khao-soi-chiang-mai-food-guide',
  'chiang-mai-elephant-sanctuary-guide'
];
export const PATTAYA_INFO_SLUGS = [
  'is-pattaya-worth-visiting', 'sanctuary-of-truth-pattaya',
  'koh-larn-island-guide', 'where-to-stay-in-pattaya',
  'best-time-to-visit-pattaya', 'nong-nooch-tropical-garden-pattaya',
  'pattaya-2-day-itinerary', 'pattaya-cabaret-shows-guide'
];
export const KRABI_INFO_SLUGS = [
  'best-time-to-visit-krabi', 'railay-beach-krabi',
  'krabi-4-islands-tour-guide', 'tiger-cave-temple-krabi',
  'where-to-stay-in-krabi', 'krabi-3-day-itinerary',
  'krabi-vs-phuket-which-to-visit'
];
// Re-add a slug here ONLY once its page exists in lib/tokyoInfoContent.ts.
// Registering a slug without content ships a live, indexable page that renders
// nothing but the title — worse for SEO than a 404.
export const TOKYO_INFO_SLUGS = [
  'best-time-to-visit-tokyo', 'tokyo-3-day-itinerary', 'getting-around-tokyo',
  'shibuya-crossing-guide', 'tokyo-go-kart-guide', 'mount-fuji-day-trip-from-tokyo',
  'tokyo-food-guide'
,
  'senso-ji-asakusa-guide',
  'tsukiji-toyosu-market-guide',
  'teamlab-tokyo-guide',
  'shinjuku-nightlife-guide',
  'tokyo-day-trips',
  'tokyo-sumo-guide',
  'akihabara-guide',
  'tokyo-with-kids',
  'where-to-stay-in-tokyo',
  'tokyo-onsen-and-sento-guide',
  'shibuya-sky-guide',
  'tokyo-samurai-and-ninja-experiences',
  'tokyo-photography-tours-guide',
  'tokyo-cycling-tours-guide',
  'tokyo-kimono-and-tea-ceremony-guide',
  'harajuku-guide',
  'kamakura-day-trip-from-tokyo',
  'nikko-day-trip-from-tokyo',
];

// Re-add a slug here ONLY once its page exists in lib/kyotoInfoContent.ts.
export const KYOTO_INFO_SLUGS = [
  'best-time-to-visit-kyoto', 'getting-around-kyoto', 'kyoto-3-day-itinerary',
  'fushimi-inari-guide', 'arashiyama-bamboo-forest-guide', 'gion-geisha-district-guide',
  'kyoto-food-guide'
,
  'kinkaku-ji-guide',
  'kiyomizu-dera-guide',
  'kyoto-autumn-foliage-guide',
  'kyoto-cherry-blossom-guide',
  'nishiki-market-guide',
  'uji-tea-guide',
  'kyoto-with-kids',
  'where-to-stay-in-kyoto',
  'kyoto-workshops-and-crafts',
  'kyoto-tea-ceremony-guide',
  'kyoto-geisha-maiko-experiences',
  'kyoto-kimono-rental-guide',
  'kyoto-cycling-guide',
  'kyoto-night-tours-guide',
  'kyoto-zen-meditation-guide',
  'nijo-castle-guide',
  'kyoto-sake-guide',
];

// Re-add a slug here ONLY once its page exists in lib/sapporoInfoContent.ts.
export const SAPPORO_INFO_SLUGS = [
  'best-time-to-visit-sapporo', 'sapporo-snow-festival-guide', 'getting-around-sapporo',
  'sapporo-food-guide', 'otaru-day-trip-from-sapporo', 'niseko-and-hokkaido-ski-guide',
  'sapporo-3-day-itinerary'
,
  'furano-biei-guide',
  'noboribetsu-onsen-guide',
  'asahiyama-zoo-guide',
  'sapporo-beer-chocolate-factories',
  'lake-toya-shikotsu-guide',
  'where-to-stay-in-sapporo',
  'sapporo-with-kids'];

// Re-add a slug here ONLY once its page exists in lib/naraInfoContent.ts.
export const NARA_INFO_SLUGS = [
  'best-time-to-visit-nara', 'nara-deer-park-guide', 'todai-ji-temple-guide',
  'nara-day-trip-from-kyoto-osaka', 'nara-half-day-itinerary'
,
  'kasuga-taisha-guide',
  'naramachi-guide',
  'nara-food-guide',
  'getting-around-nara',
  'mount-yoshino-cherry-blossom-guide',
  'nara-workshops-and-crafts',
  'should-you-stay-overnight-in-nara'];

// Re-add a slug here ONLY once its page exists in lib/nagoyaInfoContent.ts.
export const NAGOYA_INFO_SLUGS = [
  'best-time-to-visit-nagoya', 'nagoya-castle-guide', 'getting-around-nagoya',
  'nagoya-food-guide', 'nagoya-day-trips', 'nagoya-2-day-itinerary'
,
  'ghibli-park-guide',
  'nagoya-castle-keep-closure',
  'atsuta-shrine-guide',
  'toyota-museums-guide',
  'nakasendo-magome-tsumago-guide',
  'is-nagoya-worth-visiting',
  'where-to-stay-in-nagoya',
  'takayama-shirakawago-day-trip-from-nagoya',
  'nagoya-samurai-experiences',
];

// Re-add a slug here ONLY once its page exists in lib/ellaInfoContent.ts.
export const ELLA_INFO_SLUGS = [
  'nine-arch-bridge-guide',
  'little-adams-peak-and-ella-rock',
  'ella-city-guide',
  'getting-to-ella',
  'best-time-to-visit-ella',
  'ella-2-day-itinerary',
  'yala-vs-udawalawe-from-ella',
  'liptons-seat-and-ella-tea-country',
  'ella-waterfalls-and-day-tours',
  'leaving-ella-onward-transfers'
];

// Re-add a slug here ONLY once its page exists in lib/galleInfoContent.ts.
export const GALLE_INFO_SLUGS = [
  'galle-fort-guide',
  'mirissa-whale-watching-guide',
  'south-coast-beaches-guide',
  'galle-2-day-itinerary'
];

// Re-add a slug here ONLY once its page exists in lib/negomboInfoContent.ts.
export const NEGOMBO_INFO_SLUGS = [
  'negombo-airport-guide',
  'negombo-lagoon-guide'
];

// Re-add a slug here ONLY once its page exists in lib/nuwaraEliyaInfoContent.ts.
export const NUWARA_ELIYA_INFO_SLUGS = [
  'nuwara-eliya-tea-guide',
  'horton-plains-guide'
];

// Re-add a slug here ONLY once its page exists in lib/bentotaInfoContent.ts.
export const BENTOTA_INFO_SLUGS = [
  'madu-river-safari-guide',
  'bentota-guide'
];

// Re-add a slug here ONLY once its page exists in lib/mirissaInfoContent.ts.
export const MIRISSA_INFO_SLUGS = [
  'mirissa-guide'
];

// Re-add a slug here ONLY once its page exists in lib/sigiriyaInfoContent.ts.
export const SIGIRIYA_INFO_SLUGS = [
  'sigiriya-rock-guide', 'dambulla-cave-temple-guide', 'minneriya-elephant-gathering-guide', 'sigiriya-2-day-itinerary',
  'best-time-to-visit-sigiriya', 'getting-around-sigiriya', 'polonnaruwa-guide', 'anuradhapura-guide'
];

// Re-add a slug here ONLY once its page exists in lib/kandyInfoContent.ts.
export const KANDY_INFO_SLUGS = [
  'temple-of-the-tooth-guide',
  'kandy-to-ella-train-guide',
  'kandy-esala-perahera-guide',
  'best-time-to-visit-kandy',
  'kandy-city-guide',
  'getting-around-kandy',
  'day-trips-from-kandy',
  'kandy-2-day-itinerary',
  'leaving-kandy-onward-transfers'
];

// Re-add a slug here ONLY once its page exists in lib/colomboInfoContent.ts.
export const COLOMBO_INFO_SLUGS = [
  'best-time-to-visit-colombo', 'colombo-city-guide', 'getting-around-colombo',
  'colombo-food-guide', 'day-trips-from-colombo', 'colombo-2-day-itinerary',
  'pettah-market-guide', 'galle-face-green-guide'
];

// Re-add a slug here ONLY once its page exists in lib/hakoneInfoContent.ts.
export const HAKONE_INFO_SLUGS = [
  'best-time-to-visit-hakone', 'getting-around-hakone',
  'hakone-onsen-guide', 'hakone-2-day-itinerary',
  'hakone-open-air-museum-guide',
  'owakudani-black-eggs-guide',
  'hakone-yosegi-marquetry-guide',
  'where-to-stay-in-hakone',
  'hakone-or-kawaguchiko-for-mount-fuji'
];

// Fuji content that was sitting under Hakone. The page bodies still live in
// lib/hakoneInfoContent.ts because that lookup is by slug and city-agnostic;
// only the routing and the sitemap needed to change.
// Re-add a slug here ONLY once its page exists in a *InfoContent.ts file.
export const MOUNT_FUJI_INFO_SLUGS = [
  'climbing-mount-fuji-guide',
  'mount-fuji-viewpoints',
  'chureito-pagoda-guide',
  'kawaguchiko-guide',
  'best-time-to-visit-mount-fuji',
  'oshino-hakkai-guide',
  'fuji-five-lakes-guide',
  'mount-fuji-day-tour-routes',
];

// Re-add a slug here ONLY once its page exists in lib/hiroshimaInfoContent.ts.
export const HIROSHIMA_INFO_SLUGS = [
  'best-time-to-visit-hiroshima', 'hiroshima-2-day-itinerary', 'getting-around-hiroshima',
  'peace-memorial-park-guide', 'miyajima-island-guide', 'hiroshima-food-guide',
  'hiroshima-day-trips'
,
  'shimanami-kaido-cycling-guide',
  'onomichi-guide',
  'hiroshima-castle-guide',
  'shukkeien-garden-guide',
  'kure-yamato-museum-guide',
  'hiroshima-with-children',
  'where-to-stay-in-hiroshima'];

// Re-add a slug here ONLY once its page exists in lib/osakaInfoContent.ts.
export const OSAKA_INFO_SLUGS = [
  'best-time-to-visit-osaka', 'osaka-3-day-itinerary', 'getting-around-osaka',
  'osaka-castle-guide', 'dotonbori-guide', 'osaka-food-guide',
  'osaka-to-nara-day-trip', 'osaka-to-kyoto-day-trip', 'shinsekai-guide',
  'osaka-nightlife-guide'
,
  'kuromon-market-guide',
  'osaka-with-kids',
  'where-to-stay-in-osaka',
  'osaka-day-trips',
  'osaka-cooking-classes-guide',
  'osaka-photography-tours-guide',
  'osaka-onsen-and-spa-guide',
  'kobe-day-trip-from-osaka',
  'osaka-kimono-rental-guide',
];

export const KASHMIR_INFO_SLUGS = [
  'kashmir-travel-guide-2026', 'things-to-do-in-kashmir',
  'places-to-visit-in-kashmir', 'best-time-to-visit-kashmir',
  'dal-lake-srinagar', 'gulmarg-travel-guide',
  'pahalgam-travel-guide', 'sonamarg-travel-guide',
  'mughal-gardens-srinagar', 'kashmir-houseboat-guide',
  'srinagar-travel-guide', 'kashmir-food-guide',
  'kashmir-in-winter', 'kashmir-in-summer',
  'kashmir-budget-guide'
];

// Shared city locations/places - used in both tour creation and city pages
export const CITY_LOCATIONS: Record<string, string[]> = {
  // --- SRI LANKA ---
  'Colombo': [
    'Gangaramaya Temple', 'Pettah Market', 'Galle Face Green', 'Old Dutch Hospital',
    'Independence Square', 'Red Mosque (Jami Ul-Alfar)', 'National Museum',
    'Viharamahadevi Park', 'Beira Lake', 'Mount Lavinia Beach'
  ],
  'Kandy': [
    'Temple of the Sacred Tooth Relic', 'Kandy Lake', 'Royal Botanical Gardens, Peradeniya',
    'Bahirawakanda Buddha Statue', 'Udawattakele Forest Reserve', 'Kandy View Point',
    'Ceylon Tea Museum', 'Kandy Market'
  ],
  'Galle': [
    'Galle Dutch Fort', 'Galle Lighthouse', 'Dutch Reformed Church', 'Maritime Museum',
    'Flag Rock', 'Unawatuna Beach', 'Jungle Beach', 'Japanese Peace Pagoda'
  ],
  'Sigiriya': [
    'Sigiriya Lion Rock', 'Sigiriya Frescoes', 'Pidurangala Rock', 'Dambulla Cave Temple',
    'Minneriya National Park', 'Kaudulla National Park', 'Sigiriya Museum', 'Water Gardens'
  ],
  'Ella': [
    'Nine Arches Bridge', "Little Adam's Peak", 'Ella Rock', 'Ravana Falls', 'Ravana Cave',
    'Demodara Loop', 'Tea Plantations', "Lipton's Seat"
  ],
  'Nuwara Eliya': [
    'Horton Plains National Park', "World's End", 'Gregory Lake', 'Pedro Tea Estate',
    'Hakgala Botanical Gardens', "Lover's Leap Waterfall", 'Victoria Park', 'Ambewela Farm'
  ],
  'Anuradhapura': [
    'Ruwanwelisaya', 'Sri Maha Bodhi', 'Jetavanaramaya', 'Abhayagiri Dagoba',
    'Isurumuniya Temple', 'Thuparamaya', 'Mihintale', 'Twin Ponds (Kuttam Pokuna)'
  ],
  // --- NEPAL ---
  'Kathmandu': [
    'Kathmandu Durbar Square', 'Swayambhunath (Monkey Temple)', 'Boudhanath Stupa',
    'Pashupatinath Temple', 'Thamel', 'Garden of Dreams', 'Asan Bazaar', 'Kopan Monastery'
  ],
  'Pokhara': [
    'Phewa Lake', 'Sarangkot', 'World Peace Pagoda', 'Davis Falls', 'Gupteshwor Cave',
    'Begnas Lake', 'International Mountain Museum', 'Bindhyabasini Temple'
  ],
  'Chitwan': [
    'Chitwan National Park', 'Rapti River', 'Elephant Breeding Centre', 'Tharu Village',
    'Bishazari Tal', 'Sauraha', 'Twenty Thousand Lakes'
  ],
  'Bhaktapur': [
    'Bhaktapur Durbar Square', 'Nyatapola Temple', 'Pottery Square', 'Dattatreya Square',
    '55-Window Palace', 'Taumadhi Square', 'Peacock Window'
  ],
  'Lumbini': [
    'Maya Devi Temple', 'Sacred Garden', 'Ashoka Pillar', 'Monastic Zone',
    'World Peace Pagoda', 'Lumbini Museum', 'Eternal Peace Flame', 'Bodhi Tree'
  ],
  'Nagarkot': [
    'Nagarkot View Tower', 'Sunrise Viewpoint', 'Nagarkot Nature Trail',
    'Mahakali Temple', 'Changu Narayan'
  ],
  'Delhi': [
    'India Gate', 'Jama Masjid', 'Qutb Minar', 'Chandni Chowk', "Humayun's Tomb",
    'Mehrauli New Delhi', 'Lotus Temple', 'Nizamuddin East New Delhi', 'Old Delhi',
    'Red Fort', 'Central Secretariat New Delhi', 'Rashtrapati Bhavan', 'Indira Gandhi International Airport',
    'Mahipalpur New Delhi', 'Raj Ghat', 'Connaught Place', 'Farash Khana New Delhi',
    'Gurudwara Bangla Sahib', 'Khari Baoli', 'Agrasen ki Baoli'
  ],
  'Mumbai': [
    'Gateway of India', 'Marine Drive', 'Elephanta Caves', 'Chhatrapati Shivaji Terminus',
    'Haji Ali Dargah', 'Juhu Beach', 'Colaba Causeway', 'Bandra-Worli Sea Link'
  ],
  'Agra': [
    'Taj Mahal', 'Agra Fort', 'Baby Taj', 'Mehtab Bagh', 'Jama Masjid',
    'Agra Railway Station', 'Agra Airport',
    'Tomb of Akbar the Great', 'Shri Mankameshwar Temple', 'Sadar Bazar', 'Kinari Bazar'
  ],
  'Jaipur': [
    'Hawa Mahal', 'City Palace', 'Amber Fort', 'Jantar Mantar', 'Jal Mahal',
    'Man Sagar Lake', 'Panna Meena ka Kund', 'Albert Hall Museum', 'Gaitor Ki Chhatriyan',
    'Jaipur International Airport', 'Nahargarh Fort', 'Bapu Bazaar', 'Chandra Mahal',
    'Monkey Temple', 'Maota Lake', 'Jaigarh Fort', 'Patrika Gate', 'Chokhi Dhani', 'Birla Mandir'
  ],
  'Bangkok': [
    'Grand Palace', 'Wat Phra Kaew', 'Wat Pho', 'Wat Arun', 'Chatuchak Weekend Market',
    'Yaowarat Chinatown', 'Jim Thompson House', 'Lumphini Park', 'Asiatique The Riverfront',
    'ICONSIAM', 'Suvarnabhumi Airport', 'Don Mueang Airport', 'MahaNakhon Tower',
    'Damnoen Saduak Floating Market', 'Amphawa Floating Market', 'Taling Chan Floating Market',
    'Khao San Road', 'Silom', 'Sukhumvit', 'Ari', 'Thong Lo', 'Ekkamai',
    'Tha Chang Pier', 'Tha Tien Pier', 'Sathorn Pier', 'Bang Krachao',
    'Vimanmek Teak Mansion', 'Dusit Palace', 'National Museum Bangkok',
    'Erawan Shrine', 'Terminal 21', 'Siam Paragon', 'Central Embassy'
  ],
  'Kerala': [
    'Backwaters', 'Munnar', 'Alleppey', 'Kochi', 'Wayanad',
    'Thekkady', 'Kovalam Beach', 'Varkala'
  ],
  'Jodhpur': [
    'Mehrangarh Fort', 'Jaswant Thada', 'Umaid Bhawan Palace', 'Clock Tower',
    'Mandore Gardens', 'Rao Jodha Desert Rock Park', 'Ghanta Ghar', 'Balsamand Lake',
    'Jodhpur Railway Station', 'Jodhpur Airport', 'Sardar Market', 'Toorji Ka Jhalra',
    'Chamunda Mata Temple', 'Mahamandir Temple', 'Kaylana Lake', 'Machia Biological Park',
    'Rao Jodha Desert Rock Park', 'Bishnoi Village'
  ],
  'Bikaner': [
    'Junagarh Fort', 'Karni Mata Temple', 'Lalgarh Palace', 'National Research Centre on Camel',
    'Gajner Palace', 'Laxmi Niwas Palace', 'Bikaner Camel Festival', 'Rampuria Havelis',
    'Bikaner Railway Station', 'Bikaner Airport', 'Kote Gate', 'Bhandasar Jain Temple',
    'Ganga Government Museum', 'Shri Laxminath Temple', 'Devi Kund Sagar', 'Camel Breeding Farm',
    'Sadul Singh Museum', 'Gajner Wildlife Sanctuary'
  ],
  'Mathura': [
    'Krishna Janmasthan Temple', 'Dwarkadhish Temple', 'Vrindavan', 'Govardhan Hill',
    'Banke Bihari Temple', 'Prem Mandir', 'ISKCON Temple', 'Radha Kund',
    'Mathura Railway Station', 'Mathura Junction', 'Vishram Ghat', 'Kusum Sarovar',
    'Gita Mandir', 'Rangji Temple', 'Seva Kunj', 'Nidhivan',
    'Mathura Museum', 'Barsana', 'Gokul'
  ],
  'Varanasi': [
    'Ganges River', 'Kashi Vishwanath Temple', 'Sarnath', 'Dashashwamedh Ghat',
    'Manikarnika Ghat', 'Assi Ghat', 'Banaras Hindu University', 'Varanasi Railway Station',
    'Varanasi Airport', 'Tulsi Manas Temple', 'Sankat Mochan Hanuman Temple', 'Durga Temple',
    'Ramnagar Fort', 'Bharat Mata Temple', 'New Vishwanath Temple', 'Man Mandir Observatory',
    'Alamgir Mosque', 'Chunar Fort', 'Vishalakshi Temple'
  ],
  'Khajuraho': [
    'Khajuraho Group of Monuments', 'Western Group of Temples', 'Eastern Group of Temples',
    'Southern Group of Temples', 'Archaeological Museum', 'Panna National Park', 'Raneh Falls',
    'Khajuraho Railway Station', 'Khajuraho Airport', 'Kandariya Mahadeva Temple', 'Lakshmana Temple',
    'Vishvanatha Temple', 'Chitragupta Temple', 'Adinath Temple', 'Parsvanath Temple',
    'Duladeo Temple', 'Chaturbhuj Temple', 'Beni Sagar Dam'
  ],
  'Gwalior': [
    'Gwalior Fort', 'Jai Vilas Palace', 'Teli Ka Mandir', 'Sas Bahu Temples',
    'Tansen Tomb', 'Gurudwara Data Bandi Chhod', 'Sun Temple', 'Scindia Museum',
    'Gwalior Railway Station', 'Gwalior Airport', 'Man Mandir Palace', 'Gurjari Mahal',
    'Gopachal Parvat', 'Tomb of Mohammad Ghaus', 'Gwalior Zoo', 'Phool Bagh',
    'Suraj Kund', 'Gwalior Trade Fair Ground', 'Maharaj Bada'
  ],
  'Aurangabad': [
    'Ajanta Caves', 'Ellora Caves', 'Bibi Ka Maqbara', 'Daulatabad Fort',
    'Grishneshwar Temple', 'Panchakki', 'Aurangabad Caves', 'Shivaji Museum',
    'Aurangabad Railway Station', 'Aurangabad Airport', 'Kailasa Temple', 'Buddhist Caves',
    'Jain Caves', 'Himroo Factory', 'Salim Ali Lake', 'Gautala Wildlife Sanctuary',
    'Pithalkora Caves', 'Lonar Crater Lake', 'Aurangabad Caves Complex'
  ],
  'Goa': [
    'Calangute Beach', 'Baga Beach', 'Anjuna Beach', 'Dudhsagar Falls',
    'Basilica of Bom Jesus', 'Fort Aguada', 'Spice Plantations', 'Goa Airport',
    'Goa Railway Station', 'Se Cathedral', 'Chapora Fort', 'Aguada Fort',
    'Dona Paula', 'Reis Magos Fort', 'Mangeshi Temple', 'Shri Shantadurga Temple',
    'Old Goa', 'Fontainhas', 'Candolim Beach', 'Vagator Beach'
  ],
  'Mysore': [
    'Mysore Palace', 'Chamundi Hill', 'Brindavan Gardens', "St. Philomena's Cathedral",
    'Mysore Zoo', 'Jaganmohan Palace', 'Karanji Lake', 'Railway Museum',
    'Mysore Railway Station', 'Mysore Airport', 'Chamundeshwari Temple', 'Lalitha Mahal Palace',
    'Krishnaraja Sagar Dam', 'Somnathpur Temple', 'Ranganathittu Bird Sanctuary', 'Melody World Wax Museum',
    'Sand Sculpture Museum', 'Devaraja Market', 'Mysore Silk Factory'
  ],
  'Bengaluru': [
    'Lalbagh Botanical Garden', 'Cubbon Park', 'Bangalore Palace', "Tipu Sultan's Summer Palace",
    'ISKCON Temple', 'Vidhana Soudha', 'Nandi Hills', 'Bannerghatta National Park',
    'Bangalore Railway Station', 'Bangalore Airport', 'Ulsoor Lake', 'Wonderla Amusement Park',
    'Innovation Film City', 'Bull Temple', 'Vidhana Soudha', 'UB City Mall',
    'Commercial Street', 'MG Road', 'Cubbon Park Metro Station', 'Bangalore Fort'
  ],
  'Kashmir': [
    'Dal Lake', 'Mughal Gardens', 'Shalimar Bagh', 'Nishat Bagh', 'Chashme Shahi',
    'Gulmarg Gondola', 'Pahalgam', 'Sonamarg', 'Betaab Valley', 'Aru Valley',
    'Shankaracharya Temple', 'Hazratbal Shrine', 'Pari Mahal', 'Yusmarg',
    'Dachigam National Park', 'Thajiwas Glacier', 'Wular Lake', 'Manasbal Lake',
    'Srinagar Old City', 'Lal Chowk'
  ],
  'Udaipur': [
    'City Palace', 'Lake Pichola', 'Jag Mandir', 'Jagdish Temple',
    'Monsoon Palace', 'Fateh Sagar Lake', 'Saheliyon Ki Bari'
  ],
  'Jaisalmer': [
    'Jaisalmer Fort', 'Patwon Ki Haveli', 'Sam Sand Dunes', 'Gadisar Lake',
    'Bada Bagh', 'Nathmal Ki Haveli', 'Salim Singh Ki Haveli', 'Desert Safari Camp'
  ],
  'Rishikesh': [
    'Laxman Jhula', 'Ram Jhula', 'Triveni Ghat', 'Neelkanth Mahadev Temple',
    'Beatles Ashram', 'Ganga Aarti', 'Adventure Activities'
  ],
  'Darjeeling': [
    'Tiger Hill', 'Darjeeling Himalayan Railway', 'Batasia Loop', 'Peace Pagoda',
    'Tea Gardens', 'Observatory Hill', 'Padmaja Naidu Himalayan Zoological Park'
  ],
  'Kolkata': [
    'Victoria Memorial', 'Howrah Bridge', 'Kalighat Temple', 'Dakshineswar Kali Temple',
    'Belur Math', 'Indian Museum', 'Marble Palace', 'Park Street',
    'College Street', 'Prinsep Ghat'
  ],
  'Amritsar': [
    'Golden Temple', 'Jallianwala Bagh', 'Wagah Border', 'Partition Museum',
    'Durgiana Temple', 'Gobindgarh Fort', 'Hall Bazaar', 'Khalsa College'
  ],
  'Tokyo': [
    'Senso-ji Temple', 'Tokyo Skytree', 'Shibuya Crossing', 'Meiji Shrine',
    'Tsukiji Outer Market', 'Imperial Palace', 'Harajuku', 'Ueno Park',
    'Tokyo Tower', 'Ginza District'
  ],
  'Kyoto': [
    'Fushimi Inari Shrine', 'Kiyomizu-dera Temple', 'Arashiyama Bamboo Grove', 'Kinkaku-ji (Golden Pavilion)',
    "Gion District", 'Nijo Castle', "Philosopher's Path", 'Tenryu-ji Temple',
    'Sanjusangendo Temple', 'Nishiki Market'
  ],
  'Osaka': [
    'Osaka Castle', 'Dotonbori', 'Universal Studios Japan', 'Shitennoji Temple',
    'Osaka Aquarium Kaiyukan', 'Umeda Sky Building', 'Shinsaibashi Shopping Street', 'Sumiyoshi Taisha',
    'Tempozan Ferris Wheel', 'Osaka Museum of History'
  ],
  'Hiroshima': [
    'Hiroshima Peace Memorial Park', 'Atomic Bomb Dome', 'Itsukushima Shrine (Miyajima)', 'Hiroshima Castle',
    'Shukkeien Garden', 'Mazda Museum', 'Hiroshima Peace Memorial Museum', 'Miyajima Island',
    'Okunoshima (Rabbit Island)', 'Hiroshima Museum of Art'
  ],
  'Nara': [
    'Todai-ji Temple', 'Nara Park', 'Kasuga Taisha Shrine', 'Kofuku-ji Temple',
    'Isuien Garden', 'Nara National Museum', 'Yoshikien Garden', 'Horyu-ji Temple',
    'Naramachi District', 'Mount Wakakusa'
  ],
  'Sapporo': [
    'Sapporo Snow Festival Site', 'Odori Park', 'Sapporo Beer Museum', 'Mount Moiwa',
    'Sapporo Clock Tower', 'Hokkaido Shrine', 'Sapporo TV Tower', 'Maruyama Park',
    'Susukino District', 'Historical Village of Hokkaido'
  ],
  'Yokohama': [
    'Yokohama Chinatown', 'Minato Mirai 21', 'Yokohama Landmark Tower', 'Sankeien Garden',
    'Yokohama Red Brick Warehouse', 'Yamashita Park', 'Yokohama Cosmo World', 'Yokohama Hakkeijima Sea Paradise',
    'Yokohama Museum of Art', 'Yokohama Port Museum'
  ],
  'Fukuoka': [
    'Fukuoka Castle Ruins', 'Ohori Park', 'Canal City Hakata', 'Dazaifu Tenmangu Shrine',
    'Fukuoka Tower', 'Kushida Shrine', 'Yatai Food Stalls', 'Uminonakamichi Seaside Park',
    'Fukuoka Asian Art Museum', 'Momochi Seaside Park'
  ],
  'Nagoya': [
    'Nagoya Castle', 'Atsuta Shrine', 'SCMAGLEV and Railway Park', 'Nagoya City Science Museum',
    'Osu Kannon Temple', 'Noritake Garden', 'Port of Nagoya Public Aquarium', 'Tokugawa Art Museum',
    'Shirotori Garden', 'Nagoya TV Tower'
  ],
  'Okinawa': [
    'Shuri Castle', 'Okinawa Churaumi Aquarium', 'Kokusai Street', 'Okinawa World',
    'Manza Beach', 'Nakagusuku Castle Ruins', 'Sefa Utaki', 'Okinawa Peace Memorial Park',
    'Cape Manzamo', 'Ryukyu Mura'
  ],
  'Chiang Mai': [
    'Doi Suthep', 'Old City Temples', 'Elephant Sanctuary (ethical only)', 'Doi Inthanon',
    'Sunday Walking Street', 'Night Bazaar', 'Sticky Waterfalls', 'Thai Cooking Class',
    'Chiang Rai (White Temple)', 'Nimmanhaemin Road'
  ],
  'Phuket': [
    'Phi Phi Islands', 'Phang Nga Bay / James Bond Island', 'Big Buddha', 'Wat Chalong',
    'Phuket Old Town', 'Promthep Cape', 'Private Speedboat Tour', 'Sunset Catamaran Cruise',
    'Elephant Sanctuary (ethical)', 'Patong Beach (optional)'
  ],
  'Pattaya': [
    'Sanctuary of Truth', 'Walking Street', 'Nong Nooch Botanical Garden', 'Pattaya Beach',
    'Jomtien Beach', 'Pattaya Floating Market', 'Koh Larn (Coral Island)', 'Mini Siam',
    'Art in Paradise', 'Big Buddha Temple'
  ],
  'Krabi': [
    'Railay Beach', 'Ao Nang', 'Emerald Pool (Thung Teao)', 'Tiger Cave Temple',
    'Koh Lanta', 'Krabi Town Night Market', 'Phra Nang Beach', 'Hong Islands',
    'Maya Bay', 'Khao Khanab Nam'
  ],
  'Ayutthaya': [
    'Wat Mahathat', 'Wat Phra Si Sanphet', 'Wat Chaiwatthanaram', 'Wat Yai Chai Mongkhon',
    'Ayutthaya Historical Park', 'Bang Pa-In Royal Palace', 'Wat Phra Ram', 'Wat Lokayasutharam',
    'Chao Sam Phraya National Museum', 'Chao Phraya River'
  ],
  'Sukhothai': [
    'Sukhothai Historical Park', 'Wat Mahathat', 'Wat Si Chum', 'Wat Sa Si',
    'Wat Phra Phai Luang', 'Ramkhamhaeng National Museum', 'Wat Sorasak', 'Wat Traphang Ngoen',
    'Si Satchanalai Historical Park', 'Sangkhalok Museum'
  ],
  'Hua Hin': [
    'Hua Hin Beach', 'Cicada Market', 'Hua Hin Railway Station', 'Khao Takiab',
    'Vana Nava Water Jungle', 'Monsoon Valley Vineyard', 'Phraya Nakhon Cave', 'Black Mountain Water Park',
    'Hua Hin Night Market', 'Maruekhathaiyawan Palace'
  ],
  'Ko Samui': [
    'Chaweng Beach', 'Lamai Beach', 'Big Buddha Temple (Wat Phra Yai)', "Fisherman's Village Bophut",
    'Hin Ta and Hin Yai Rocks', 'Na Muang Waterfalls', 'Ang Thong National Marine Park', 'Secret Buddha Garden',
    'Wat Plai Laem', 'Silver Beach'
  ],
  'Ko Phangan': [
    'Full Moon Party (Haad Rin)', 'Thong Sala Night Market', 'Bottle Beach', 'Salad Beach',
    'Phaeng Waterfall', 'Than Sadet National Park', 'Mae Haad Beach', 'Koh Ma',
    'Wat Phu Khao Noi', 'Secret Beach'
  ],
  'Ko Lanta': [
    'Long Beach (Phra Ae)', 'Klong Dao Beach', 'Mu Ko Lanta National Park', 'Lanta Old Town',
    'Klong Nin Beach', 'Bamboo Bay', 'Khlong Chak Waterfall', 'Koh Rok',
    'Sala Dan Pier', 'Sea Gypsy Village'
  ],
  'Phi Phi Islands': [
    'Maya Bay', 'Phi Phi Viewpoint', 'Bamboo Island', 'Monkey Beach', 'Viking Cave',
    'Tonsai Village', 'Loh Dalum Bay', 'Pi Leh Bay', 'Moo Dee Bay', 'Mosquito Island'
  ],
  'Pai': [
    'Pai Canyon', 'Tham Lod Cave', 'Yun Lai Viewpoint', 'Pai Walking Street', 'Mo Paeng Waterfall',
    'Tha Pai Hot Springs', 'Chedi Phra That Mae Yen (White Buddha)', 'Santichon Village', 'Bamboo Bridge', 'Pai River'
  ],
};

export const TRANSPORTATION_TYPES: string[] = [
  'Bike', 'Segway', 'Electric bike', 'Mountain bike', 'Motorcycle', 'Scooter',
  'Car', 'Limousine', 'Jeep / SUV', 'Van', 'Bus / coach', 'Electric car',
  'Vintage car', 'Black cab', 'Sailboat', 'Ferry', 'Gondola', 'Duck boat',
  'Sightseeing cruise', 'Water taxi', 'Jetski', 'Riverboat', 'Kayak', 'Raft',
  'Catamaran', 'Speedboat', 'Yacht', 'Canoe', 'Paddleboard', 'Surfboard',
  'Submarine', 'Other water transport', 'Glass bottom boat', 'Lake cruise',
  'Banana boat', 'Beer boat', 'Airboat', 'Dhow', 'Train', 'Tram', 'Subway',
  'Helicopter', 'Airplane', 'Balloon', 'Glider', 'Public transportation',
  'Cable car', 'Quad ATV', 'Pedicab / rickshaw', 'Horse carriage', 'Camel',
  'Snowmobile', 'Sled', 'Other animal', 'Beer bike', 'Trike', 'Tuk tuk',
  'Motorized tuk tuk', 'Golf cart', 'On foot', 'Horse'
];

export type EntryTicketOption = 'paid_included' | 'paid_not_included' | 'free_entry' | 'exterior_only';

export const ENTRY_TICKET_OPTIONS: Array<{
  value: EntryTicketOption;
  label: string;
  description: string;
}> = [
  {
    value: 'paid_included',
    label: 'Paid entry: ticket included',
    description: 'The activity enters the location, and the ticket is included in the activity price.'
  },
  {
    value: 'paid_not_included',
    label: 'Paid entry: ticket not included',
    description: 'The activity enters the location, but the ticket is not included in the activity price. Customers must pay the entrance fee during the activity.'
  },
  {
    value: 'free_entry',
    label: 'Free entry: no ticket required',
    description: 'The location is free to enter. No ticket is required.'
  },
  {
    value: 'exterior_only',
    label: 'No entry: exterior visit only',
    description: "The activity does not enter the location, but it is part of the experience (e.g. the attraction's exterior is visited or detailed during a guided tour, etc)."
  }
];

// Re-add a slug here ONLY once its page exists in lib/dubaiInfoContent.ts.
export const DUBAI_INFO_SLUGS = [
  'burj-khalifa-tickets-guide',
  'dubai-desert-safari-guide',
  'best-time-to-visit-dubai',
  'getting-around-dubai',
  'old-dubai-and-the-souks-guide',
  'dubai-2-day-itinerary',
  'dubai-with-kids-guide',
  'dubai-marina-and-the-palm-guide',
  'dubai-yacht-charter-guide',
  'dubai-helicopter-tours-guide',
  'day-trips-from-dubai',
  'dubai-water-sports-guide'
];

// Re-add a slug here ONLY once its page exists in lib/abuDhabiInfoContent.ts.
export const ABU_DHABI_INFO_SLUGS = [
  'sheikh-zayed-grand-mosque-guide',
  'louvre-abu-dhabi-guide',
  'qasr-al-watan-guide',
  'yas-island-parks-guide',
  'abu-dhabi-day-trip-from-dubai',
  'best-time-to-visit-abu-dhabi',
  'abu-dhabi-desert-safari-guide',
  'abu-dhabi-city-guide',
  'saadiyat-island-museums-guide',
  'abu-dhabi-with-kids-guide',
  'getting-around-abu-dhabi',
  'abu-dhabi-2-day-itinerary'
];

// Vietnam authority pages (2026-09)

export const HA_LONG_INFO_SLUGS = [
  'ha-long-bay-day-trip-or-overnight-cruise',
  'choosing-a-ha-long-bay-cruise',
  'getting-to-ha-long-bay-from-hanoi',
  'best-time-to-visit-ha-long-bay',
];

export const HANOI_INFO_SLUGS = [
  'hanoi-old-quarter-guide',
  'hanoi-street-food-guide',
  'day-trips-from-hanoi',
  'best-time-to-visit-hanoi',
];

export const SAPA_INFO_SLUGS = [
  'sapa-trekking-guide',
  'fansipan-cable-car-guide',
  'best-time-to-visit-sapa',
  'getting-to-sapa-from-hanoi',
];

export const HOI_AN_INFO_SLUGS = [
  'hoi-an-ancient-town-guide',
  'hoi-an-tailoring-guide',
  'my-son-sanctuary-guide',
  'best-time-to-visit-hoi-an',
];

export const UBUD_INFO_SLUGS = [
  'mount-batur-sunrise-guide',
  'tegallalang-rice-terrace-guide',
  'ubud-monkey-forest-guide',
  'ubud-waterfalls-guide',
  'best-time-to-visit-ubud',
  'ubud-temples-guide',
  'day-trips-from-ubud',
  'getting-around-ubud',
  'lempuyang-gate-of-heaven-guide',
  'tirta-empul-purification-guide',
  'tukad-cepung-waterfall-guide',
  'ubud-atv-and-rafting-guide',
  'ubud-cooking-class-guide',
  'ubud-swings-guide',
  'campuhan-ridge-walk-guide',
  'kintamani-and-penglipuran-guide',
  'ubud-art-villages-guide',
  'how-many-days-in-ubud',
  'ubud-with-kids',
];

export const CANGGU_INFO_SLUGS = [
  'canggu-surf-guide',
  'tanah-lot-guide',
  'canggu-beach-clubs-guide',
  'best-time-to-visit-canggu',
  'day-trips-from-canggu',
  'getting-around-canggu',
  'canggu-or-seminyak-or-uluwatu',
  'canggu-to-ubud-day-trip',
  'canggu-rice-field-walks-guide',
  'north-bali-day-trip-from-canggu',
  'canggu-nusa-penida-day-trip',
];

export const ULUWATU_INFO_SLUGS = [
  'uluwatu-temple-kecak-guide',
  'uluwatu-beaches-guide',
  'uluwatu-surf-guide',
  'best-time-to-visit-uluwatu',
  'day-trips-from-uluwatu',
  'getting-around-uluwatu',
  'gwk-cultural-park-guide',
  'jimbaran-seafood-dinner-guide',
  'melasti-beach-guide',
  'uluwatu-sunset-spots-guide',
];

export const NUSA_PENIDA_INFO_SLUGS = [
  'getting-to-nusa-penida',
  'kelingking-beach-guide',
  'nusa-penida-west-vs-east',
  'nusa-penida-manta-snorkelling-guide',
  'best-time-to-visit-nusa-penida',
  'nusa-penida-day-trip-or-overnight',
  'diamond-beach-and-atuh-guide',
  'broken-beach-angels-billabong-guide',
  'crystal-bay-guide',
  'nusa-lembongan-vs-nusa-penida',
  'nusa-penida-2-day-itinerary',
];

export const DA_NANG_INFO_SLUGS = [
  'ba-na-hills-golden-bridge-guide',
  'marble-mountains-guide',
  'getting-around-da-nang',
];

export const HO_CHI_MINH_CITY_INFO_SLUGS = [
  'cu-chi-tunnels-guide',
  'mekong-delta-day-trip-guide',
  'saigon-street-food-guide',
];
