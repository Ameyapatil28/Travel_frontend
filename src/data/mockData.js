// Premium mock data for TravelAI SaaS Dashboard

export const destinations = [
  {
    id: 'dest-1',
    name: 'Kyoto, Japan',
    image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop',
    rating: 4.9,
    reviews: 1420,
    cost: '$1,200',
    days: '5 Days',
    tag: 'Culture & Zen',
    description: 'Immerse yourself in bamboo forests, thousands of golden shrines, and historic wooden geisha districts.',
    badge: 'Trending #1',
    vibe: 'Cultural',
    weather: '22°C • Clear Sky',
    activities: ['Arashiyama Bamboo Grove', 'Fushimi Inari-taisha Shrines', 'Gion District tea ceremony', 'Golden Pavilion (Kinkaku-ji)']
  },
  {
    id: 'dest-2',
    name: 'Reykjavik, Iceland',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=600&auto=format&fit=crop',
    rating: 4.85,
    reviews: 980,
    cost: '$1,850',
    days: '7 Days',
    tag: 'Adventure & Ice',
    description: 'Witness the dance of the Northern Lights, thermal blue lagoons, and majestic rushing waterfalls.',
    badge: 'Adventure High',
    vibe: 'Adventure',
    weather: '4°C • Light Snow',
    activities: ['Northern Lights Expedition', 'Blue Lagoon Thermal Spa', 'Golden Circle Waterfall Tour', 'Black Sand Beach Walk']
  },
  {
    id: 'dest-3',
    name: 'Santorini, Greece',
    image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=600&auto=format&fit=crop',
    rating: 4.92,
    reviews: 2150,
    cost: '$2,100',
    days: '4 Days',
    tag: 'Relaxation & Sun',
    description: 'Indulge in whitewashed villas overlooking cobalt waters, stunning sunsets, and Mediterranean fine dining.',
    badge: 'Luxury Select',
    vibe: 'Relaxation',
    weather: '26°C • Sunny',
    activities: ['Caldera Sunset Catamaran Cruise', 'Oia Village Cliff Walk', 'Volcanic Beach Swimming', 'Local Wine Tasting Tour']
  },
  {
    id: 'dest-4',
    name: 'Amalfi Coast, Italy',
    image: 'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?q=80&w=600&auto=format&fit=crop',
    rating: 4.78,
    reviews: 1105,
    cost: '$1,950',
    days: '6 Days',
    tag: 'Culinary & Views',
    description: 'Bask in cliffside citrus orchards, historic pastel colored villages, and world-class fresh seafood.',
    badge: 'Most Romantic',
    vibe: 'Culinary',
    weather: '24°C • Breezy',
    activities: ['Positano Beachfront Dinner', 'Path of the Gods Hiking', 'Capri Island Boat Excursion', 'Limoncello Workshop']
  },
  {
    id: 'dest-5',
    name: 'Bali, Indonesia',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop',
    rating: 4.88,
    reviews: 3240,
    cost: '$850',
    days: '6 Days',
    tag: 'Tropical Retreat',
    description: 'Explore scenic terraced rice fields, ornate water temples, and surf the pristine breaks of Uluwatu.',
    badge: 'Best Value',
    vibe: 'Relaxation',
    weather: '30°C • Humid',
    activities: ['Tegallalang Rice Terraces', 'Ubud Sacred Monkey Forest', 'Tanah Lot Sunset Temple', 'Uluwatu Surfing Session']
  },
  {
    id: 'dest-6',
    name: 'Queenstown, New Zealand',
    image: 'https://images.unsplash.com/photo-1589871189143-b1374530c841?q=80&w=600&auto=format&fit=crop',
    rating: 4.95,
    reviews: 860,
    cost: '$2,300',
    days: '8 Days',
    tag: 'Ultimate Thrills',
    description: 'The adventure capital of the world. Think bungee jumps, jet boating, glacial hikes, and supreme ski slopes.',
    badge: 'Adrenaline Plus',
    vibe: 'Adventure',
    weather: '12°C • Partly Cloudy',
    activities: ['Nevis Swing Bungee Jump', 'Shotover Jet Boating', 'Remarkables Peak Heli-Hike', 'Milford Sound Day Cruise']
  },
  {
    id: 'dest-7',
    name: 'Paris, France',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=600&auto=format&fit=crop',
    rating: 4.87,
    reviews: 1820,
    cost: '$1,650',
    days: '5 Days',
    tag: 'Romantic & Arts',
    description: 'Bask in legendary Louvre galleries, glowing Eiffel heights, and world-class patisseries.',
    badge: 'Popular Choice',
    vibe: 'Romantic',
    weather: '16°C • Partly Cloudy',
    activities: ['Eiffel Tower Summit Access', 'Louvre Museum Guided Tour', 'Seine River Cruise', 'Montmartre Artists Walk']
  }
];

export const flights = [
  {
    id: 'flt-1',
    airline: 'AeroLux Airways',
    logo: 'AL',
    from: 'JFK',
    to: 'HND',
    departureTime: '10:45 AM',
    arrivalTime: '02:15 PM (+1)',
    duration: '14h 30m',
    type: 'Non-stop',
    price: 920,
    class: 'Business Premium',
    emissions: '-18% Co2',
    score: 9.4
  },
  {
    id: 'flt-2',
    airline: 'Zenith Express',
    logo: 'ZE',
    from: 'JFK',
    to: 'KIX',
    departureTime: '01:30 PM',
    arrivalTime: '06:45 PM (+1)',
    duration: '16h 15m',
    type: '1 Stop (NRT)',
    price: 780,
    class: 'Economy Smart',
    emissions: '-5% Co2',
    score: 8.7
  },
  {
    id: 'flt-3',
    airline: 'Vanguard Jet',
    logo: 'VJ',
    from: 'JFK',
    to: 'KEF',
    departureTime: '08:15 PM',
    arrivalTime: '06:10 AM',
    duration: '5h 55m',
    type: 'Non-stop',
    price: 450,
    class: 'Economy Standard',
    emissions: '-12% Co2',
    score: 9.1
  },
  {
    id: 'flt-4',
    airline: 'Aetheria Airline',
    logo: 'AA',
    from: 'JFK',
    to: 'ATH',
    departureTime: '04:20 PM',
    arrivalTime: '08:45 AM (+1)',
    duration: '9h 25m',
    type: 'Non-stop',
    price: 1150,
    class: 'Premium Economy',
    emissions: '-10% Co2',
    score: 8.9
  },
  {
    id: 'flt-5',
    airline: 'Nordic Wing',
    logo: 'NW',
    from: 'JFK',
    to: 'KEF',
    departureTime: '09:00 AM',
    arrivalTime: '06:30 PM',
    duration: '5h 30m',
    type: 'Non-stop',
    price: 610,
    class: 'Business Comfort',
    emissions: '-15% Co2',
    score: 9.2
  }
];

export const hotels = [
  {
    id: 'htl-1',
    name: 'Marina Bay Sands',
    location: 'Singapore 🇸🇬',
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=600&auto=format&fit=crop',
    rating: 4.93,
    reviews: 4210,
    price: 650,
    stars: 5,
    amenities: ['Skyline Infinity Pool', 'Michelin Star Dining', 'Casino Elite Access', 'Rooftop Lounge'],
    tag: 'Iconic Luxury',
    description: 'Bask in the world’s largest rooftop infinity pool, suspended across three high-rise architectural towers.'
  },
  {
    id: 'htl-2',
    name: 'Burj Al Arab',
    location: 'Dubai, UAE 🇦🇪',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=600&auto=format&fit=crop',
    rating: 4.97,
    reviews: 1420,
    price: 1850,
    stars: 5,
    amenities: ['Private Beach Cove', '24K Gold iPads', 'Helipad Access', 'Underwater Restaurant'],
    tag: 'Ultra-Luxury',
    description: 'Experience 7-star legendary Arabic hospitality, featuring private butlers, gold-leaf architectures, and underwater dining.'
  },
  {
    id: 'htl-3',
    name: 'Four Seasons Tokyo',
    location: 'Tokyo, Japan 🇯🇵',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop',
    rating: 4.91,
    reviews: 860,
    price: 980,
    stars: 5,
    amenities: ['Zen Gardens Spa', 'Skyline Sake Tasting', 'Imperial Palace views', 'Onsen Hot Springs'],
    tag: 'Urban Sanctuary',
    description: 'Enjoy elevated serenity suspended over the bustling heart of Otemachi, looking out over the Imperial Palace gardens.'
  },
  {
    id: 'htl-4',
    name: 'The Ritz Paris',
    location: 'Paris, France 🇫🇷',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop',
    rating: 4.88,
    reviews: 1105,
    price: 1200,
    stars: 5,
    amenities: ['Chanel Salon Spa', 'Historic Ritz Bar', 'Private Courtyard Gardens', 'Grand Opera Ballroom'],
    tag: 'Grande Dame',
    description: 'Indulge in classical Parisian elegance and high-fashion heritage, historically favored by Coco Chanel and Hemingway.'
  },
  {
    id: 'htl-5',
    name: 'Blue Lagoon Retreat',
    location: 'Reykjavik, Iceland 🇮🇸',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=600&auto=format&fit=crop',
    rating: 4.95,
    reviews: 678,
    price: 890,
    stars: 5,
    amenities: ['Private Silica Lagoon', 'Subterranean Spa', 'Aurora Glass Lounge', 'Geothermal Massage'],
    tag: 'Geothermal Spa',
    description: 'Unwind in a private volcanic thermal oasis carved directly into rich Icelandic black lava rocks.'
  }
];

export const activeTrips = [
  {
    id: 'trip-1',
    destination: 'Kyoto, Japan',
    dates: 'Oct 12 - Oct 17, 2026',
    progress: 75,
    status: 'Confirmed',
    color: 'from-indigo-500 to-purple-600',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
    coTravelers: 2,
    itemsPlanned: 12,
    flightsBooked: true,
    hotelBooked: true,
    weatherAlert: 'Sunny • 21°C'
  },
  {
    id: 'trip-2',
    destination: 'Reykjavik, Iceland',
    dates: 'Dec 05 - Dec 12, 2026',
    progress: 30,
    status: 'Planning',
    color: 'from-cyan-400 to-emerald-500',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    coTravelers: 0,
    itemsPlanned: 4,
    flightsBooked: true,
    hotelBooked: false,
    weatherAlert: 'Freezing • -2°C'
  }
];

export const mockAlerts = [
  {
    id: 'alert-1',
    title: 'Kyoto Flight Confirmed',
    message: 'AeroLux AL-904 JFK to HND seat 12A is checked and locked.',
    time: '2 hours ago',
    type: 'success'
  },
  {
    id: 'alert-2',
    title: 'Aurora Borealis Alert',
    message: 'Iceland solar activity forecast index is High (Kp 5) for Dec 06.',
    time: '5 hours ago',
    type: 'info'
  },
  {
    id: 'alert-3',
    title: 'Hotel Price Drop!',
    message: 'Oia Cliffside Suites, Greece dropped by 15% for your dates.',
    time: '1 day ago',
    type: 'warning'
  }
];
