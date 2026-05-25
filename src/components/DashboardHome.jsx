import React, { useState, useEffect, useRef } from 'react';
import { 
  DollarSign, 
  MapPin, 
  Plane, 
  Sparkles, 
  Calendar, 
  ArrowRight, 
  TrendingUp, 
  Sun, 
  Clock, 
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Heart,
  Compass,
  Quote,
  Star,
  Luggage,
  CalendarDays,
  Globe,
  Users,
  CloudSun,
  Hotel,
  ArrowUpRight,
  Sparkle
} from 'lucide-react';
import { activeTrips, destinations } from '../data/mockData';
import WorldMap, { mapDestinations } from './WorldMap';

// Premium carousel database containing custom graphics tags and budgets
const carouselSlides = [
  {
    id: 'slide-bali',
    name: 'Bali, Indonesia 🇮🇩',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Deep rainforest sanctuaries and spiritual shorelines.',
    budget: '$850',
    duration: '6 Days',
    vibe: 'Relaxation & Zen',
    aiScore: 98,
    stats: { temp: '30°C', season: 'Apr - Oct', matches: 'Zen Match' }
  },
  {
    id: 'slide-tokyo',
    name: 'Tokyo, Japan 🇯🇵',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Where neon cyber structures match ancient golden shrines.',
    budget: '$1,400',
    duration: '5 Days',
    vibe: 'Retro-Futurism',
    aiScore: 97,
    stats: { temp: '18°C', season: 'Oct - Nov', matches: 'Culture Match' }
  },
  {
    id: 'slide-swiss',
    name: 'Zermatt, Switzerland 🇨🇭',
    image: 'https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Snow-capped alpine cottages beneath the majestic Matterhorn.',
    budget: '$2,200',
    duration: '7 Days',
    vibe: 'Alpine Solitude',
    aiScore: 95,
    stats: { temp: '4°C', season: 'Dec - Feb', matches: 'Ski Match' }
  },
  {
    id: 'slide-dubai',
    name: 'Dubai, UAE 🇦🇪',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=1200&auto=format&fit=crop',
    tagline: 'High-fashion desert retreats and towering architecture.',
    budget: '$1,900',
    duration: '4 Days',
    vibe: 'Ultraluxury Oasis',
    aiScore: 92,
    stats: { temp: '32°C', season: 'Nov - Mar', matches: 'Shopping Match' }
  },
  {
    id: 'slide-iceland',
    name: 'Reykjavik, Iceland 🇮🇸',
    image: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1200&auto=format&fit=crop',
    tagline: 'Dancing Northern Lights over boiling thermal pools.',
    budget: '$1,800',
    duration: '7 Days',
    vibe: 'Volcanic Adventure',
    aiScore: 96,
    stats: { temp: '2°C', season: 'Nov - Mar', matches: 'Aurora Match' }
  }
];

const testimonials = [
  {
    id: 1,
    name: 'Liam Carter',
    role: 'Adventure Explorer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=100&auto=format&fit=crop',
    story: 'The AI Planner mapped out Iceland’s hidden volcanic thermal pools perfectly. Exposing flight dips saved us 14 hours in transit.',
    stars: 5,
    destination: 'Reykjavik, Iceland'
  },
  {
    id: 2,
    name: 'Sarah Jenkins',
    role: 'Zen & Culture Critic',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop',
    story: 'Kyoto Kaiseki guides were mindblowing. We skipped Gion crowds by visiting Kinkaku-ji at 7:30 AM as suggested by the neural tips!',
    stars: 5,
    destination: 'Kyoto, Japan'
  },
  {
    id: 3,
    name: 'Elena Rostova',
    role: 'Luxury Connoisseur',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=100&auto=format&fit=crop',
    story: 'Marina Bay Sands suite alert saved me $340 overnight. The platform’s coordinates map connects reservations seamlessly.',
    stars: 5,
    destination: 'Singapore'
  }
];

const loaderStatusUpdates = [
  'Establishing secure neural search nodes...',
  'Sifting global flight routes and pricing tables...',
  'Extracting boutique spa vacancies and safety ratings...',
  'Assembling hour-by-hour custom travel agenda...'
];

export default function DashboardHome({ setActiveTab, toggleFavorite, favorites, setPlannerDestination, savedItineraries, setSavedItineraries }) {
  const primaryTrip = activeTrips[0];
  const plannerRef = useRef(null);

  // SECTION 1: Carousel states
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const autoPlayTimer = useRef(null);

  // Touch gestures for Hero Carousel
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  // SECTION 2: Map states (pre-initialize with Japan for high initial fidelity)
  const [selectedCountry, setSelectedCountry] = useState(mapDestinations.japan);

  // SECTION 3: Testimonial states
  const [activeTesti, setActiveTesti] = useState(0);
  const [testiHovered, setTestiHovered] = useState(false);
  const testiPlayTimer = useRef(null);

  // Testimonial swipe gesture states
  const [testiTouchStart, setTestiTouchStart] = useState(null);
  const [testiTouchEnd, setTestiTouchEnd] = useState(null);

  const handlePrevTesti = () => {
    setActiveTesti((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNextTesti = () => {
    setActiveTesti((prev) => (prev + 1) % testimonials.length);
  };

  const handleTestiTouchStart = (e) => {
    setTestiTouchStart(e.targetTouches[0].clientX);
  };

  const handleTestiTouchMove = (e) => {
    setTestiTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTestiTouchEnd = () => {
    if (!testiTouchStart || !testiTouchEnd) return;
    const distance = testiTouchStart - testiTouchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) handleNextTesti();
    if (isRightSwipe) handlePrevTesti();

    setTestiTouchStart(null);
    setTestiTouchEnd(null);
  };

  // Testimonial Autoplay loop
  useEffect(() => {
    if (!testiHovered) {
      testiPlayTimer.current = setInterval(() => {
        setActiveTesti((prev) => (prev + 1) % testimonials.length);
      }, 6000);
    }
    return () => {
      if (testiPlayTimer.current) clearInterval(testiPlayTimer.current);
    };
  }, [testiHovered]);

  // SECTION 3: Inline AI Planner states
  const [plannerDest, setPlannerDest] = useState('Kyoto, Japan');
  const [plannerDuration, setPlannerDuration] = useState('5 Days');
  const [plannerBudget, setPlannerBudget] = useState('Balanced');
  const [plannerVibe, setPlannerVibe] = useState('Cultural');
  const [plannerSeason, setPlannerSeason] = useState('Autumn');
  
  const [plannerLoading, setPlannerLoading] = useState(false);
  const [plannerLoadingIdx, setPlannerLoadingIdx] = useState(0);
  const [generatedItinerary, setGeneratedItinerary] = useState(null);

  // Carousel Autoplay loop
  useEffect(() => {
    if (!isHovered) {
      autoPlayTimer.current = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
      }, 5000);
    }
    return () => {
      if (autoPlayTimer.current) clearInterval(autoPlayTimer.current);
    };
  }, [isHovered]);

  // AI Planner loader updates
  useEffect(() => {
    let timer;
    if (plannerLoading) {
      if (plannerLoadingIdx < loaderStatusUpdates.length - 1) {
        timer = setTimeout(() => {
          setPlannerLoadingIdx(prev => prev + 1);
        }, 700);
      } else {
        timer = setTimeout(() => {
          setPlannerLoading(false);
          generateInlineItinerary();
        }, 800);
      }
    }
    return () => clearTimeout(timer);
  }, [plannerLoading, plannerLoadingIdx]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? carouselSlides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % carouselSlides.length);
  };

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) handleNextSlide();
    if (isRightSwipe) handlePrevSlide();

    setTouchStart(null);
    setTouchEnd(null);
  };

  const handleQuickPlan = (destName) => {
    if (setPlannerDestination) {
      setPlannerDestination(destName);
    }
    setActiveTab('ai-planner');
  };

  const scrollToPlanner = () => {
    plannerRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handlePlannerSubmit = (e) => {
    e.preventDefault();
    setPlannerLoading(true);
    setPlannerLoadingIdx(0);
    setGeneratedItinerary(null);
  };

  const generateInlineItinerary = () => {
    const city = plannerDest.split(',')[0].trim();
    
    // Custom dynamic outcomes based on inputs
    let timeline = [];
    let hotelInfo = {};

    if (city.toLowerCase() === 'paris' || plannerVibe === 'Romantic') {
      timeline = [
        {
          day: 'Day 1: Skyline Lights & French Breads',
          morning: '09:00 AM - Indulge in warm croissants at Carette, followed by a morning stroll in the Trocadéro gardens.',
          afternoon: '01:30 PM - Eiffel Tower Summit skip-the-line elevator tour to capture full skyline panoramas.',
          evening: '06:30 PM - Romantic candle-lit dinner cruise along the Seine River, enjoying champagne and French cheeses.'
        },
        {
          day: 'Day 2: Master Art Galleries & Secret Alleys',
          morning: '08:30 AM - Early entry to the Louvre Museum. View the Mona Lisa and Winged Victory masterpieces.',
          afternoon: '02:00 PM - Explore the narrow, stone-paved lanes of Montmartre. Climb to the Sacré-Cœur Basilica.',
          evening: '07:30 PM - Exquisite bistro dining at Le Train Bleu. Savor roasted duck breast and chocolate soufflé.'
        }
      ];
      hotelInfo = {
        name: 'Hotel Plaza Athénée',
        stars: 5,
        price: '$920/night',
        desc: 'Stunning luxury hotel featuring classic red balconies, views of the Eiffel Tower, and Michelin dining.',
        image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=300&auto=format&fit=crop'
      };
    } else if (city.toLowerCase() === 'kyoto' || plannerVibe === 'Cultural') {
      timeline = [
        {
          day: 'Day 1: Arashiyama Groves & Zen Gardens',
          morning: '07:30 AM - Walk under towering green shafts in Arashiyama Bamboo Grove. Stroll the historic bridge.',
          afternoon: '01:30 PM - Relax at Ryoan-ji temple, looking over the world’s most celebrated Zen stone dry-garden.',
          evening: '06:00 PM - Guided culinary street food walk through the narrow wooden canals of Pontocho Alley.'
        },
        {
          day: 'Day 2: Golden Pavilion & Gion Shrines',
          morning: '08:30 AM - Tour Kinkaku-ji (The Golden Pavilion), reflecting over a pristine mirror-like lake.',
          afternoon: '02:00 PM - Stroll the Ninenzaka preservation lanes. Enjoy a traditional tea ceremony match.',
          evening: '07:00 PM - Dinner at Gion Karyo for a multi-course Kaiseki tasting featuring local seasonal ingredients.'
        }
      ];
      hotelInfo = {
        name: 'Aman Kyoto Sanctuary',
        stars: 5,
        price: '$890/night',
        desc: 'A secret resort nestled in a wooded valley, offering outdoor thermal onsens and traditional gardens.',
        image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=300&auto=format&fit=crop'
      };
    } else {
      // Default
      timeline = [
        {
          day: 'Day 1: Central Discoveries',
          morning: '09:00 AM - Enjoy local breakfast at the central plaza. Pick up passes and take a walking tour.',
          afternoon: '02:00 PM - Stroll local history museums, botanical conservatories, and craft street markets.',
          evening: '07:00 PM - Dine at a panoramic glassmorphic rooftop restaurant, overlooking harbor horizons.'
        },
        {
          day: 'Day 2: Coastal Paths',
          morning: '08:30 AM - Bike ride along coastal pathways or wooded valley trails. Stop for a picnic.',
          afternoon: '02:00 PM - Indulge in a thermal mud bath spa and therapeutic massage using local oils.',
          evening: '06:30 PM - Sunset yacht cruise, sipping local drinks and tasting fresh regional catches.'
        }
      ];
      hotelInfo = {
        name: 'The Glass Dome Suites',
        stars: 5,
        price: '$540/night',
        desc: 'Futuristic glass-dome architectural suites capturing panoramic sunset views and private spa terraces.',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=300&auto=format&fit=crop'
      };
    }

    setGeneratedItinerary({
      city,
      country: plannerDest.includes(',') ? plannerDest.split(',')[1].trim() : 'Explorer Hub',
      vibe: plannerVibe,
      duration: plannerDuration,
      budget: plannerBudget,
      season: plannerSeason,
      weather: '22°C • Clear Sky',
      totalCost: plannerBudget === 'Luxury' ? '$3,200' : plannerBudget === 'Budget' ? '$950' : '$1,850',
      days: timeline,
      hotel: hotelInfo
    });
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-350">
      
      {/* SECTION 1 — Cinematic Hero Travel Carousel */}
      <div 
        className="relative h-[360px] sm:h-[420px] rounded-3xl overflow-hidden border border-white/5 shadow-2xl group/carousel select-none cursor-grab active:cursor-grabbing"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Carousel slides wrapper */}
        <div className="absolute inset-0 w-full h-full">
          {carouselSlides.map((slide, index) => {
            const isActive = index === currentSlide;
            return (
              <div 
                key={slide.id}
                className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {/* Image */}
                <img 
                  src={slide.image} 
                  alt={slide.name}
                  className={`w-full h-full object-cover transition-transform duration-[8000ms] ease-out ${
                    isActive ? 'scale-105' : 'scale-100'
                  }`}
                />

                {/* Dark gradients overlay suitable for premium dark-theme */}
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/30 to-black/40" />
                <div className="absolute inset-0 bg-gradient-to-r from-darkBg/60 via-transparent to-transparent" />

                {/* Floating details cards & titles */}
                <div className="absolute inset-0 z-20 flex items-end p-6 sm:p-10 max-w-3xl">
                  <div className="space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-700">
                    
                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 text-xs font-semibold backdrop-blur-md">
                      <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" /> {slide.vibe}
                    </div>

                    <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight font-sans tracking-tight">
                      {slide.name}
                    </h2>

                    <p className="text-sm sm:text-base text-gray-300 font-medium leading-relaxed max-w-xl">
                      {slide.tagline}
                    </p>

                    {/* Stats pill overlay card */}
                    <div className="grid grid-cols-3 gap-3 sm:gap-5 p-3 rounded-2xl glass-panel border border-white/5 max-w-md text-xs font-sans mt-2">
                      <div>
                        <span className="text-gray-400 block">Est. Cost</span>
                        <span className="text-white font-extrabold text-sm mt-0.5 block">{slide.budget}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">Rec. Stay</span>
                        <span className="text-white font-semibold text-sm mt-0.5 block">{slide.duration}</span>
                      </div>
                      <div>
                        <span className="text-gray-400 block">AI Vibe Match</span>
                        <span className="text-cyan-300 font-black text-sm mt-0.5 block flex items-center gap-1">
                          ★ {slide.aiScore}%
                        </span>
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 pt-2">
                      <button 
                        onClick={() => handleQuickPlan(slide.name)}
                        className="py-2.5 px-5 text-xs sm:text-sm font-bold rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.3)] flex items-center gap-2 hover:translate-x-0.5"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-cyan-300" /> Plan with AI
                      </button>
                      <button 
                        onClick={() => setActiveTab('explore')}
                        className="py-2.5 px-5 text-xs sm:text-sm font-bold rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-md transition-all duration-300 flex items-center gap-1.5"
                      >
                        View Details <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            );
          })}
        </div>

        {/* Carousel controls - arrows */}
        <button 
          onClick={handlePrevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button 
          onClick={handleNextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 z-30 p-2.5 rounded-full bg-black/40 hover:bg-black/60 border border-white/10 text-white opacity-0 group-hover/carousel:opacity-100 transition-opacity duration-300"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Carousel pagination indicators */}
        <div className="absolute bottom-4 right-6 z-30 flex gap-2">
          {carouselSlides.map((_, index) => (
            <button 
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === currentSlide ? 'w-6 bg-indigo-400' : 'w-2 bg-white/30 hover:bg-white/60'
              }`}
            />
          ))}
        </div>

      </div>

      {/* SECTION 3 — Modern Travel Statistics Widgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Stat 1: Countries Explored */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-indigo-500/5 rounded-bl-3xl group-hover:bg-indigo-500/10 transition-colors" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 font-sans tracking-wide">Countries Explored</span>
            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-xl"><Globe className="w-4 h-4" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-white font-sans flex items-baseline gap-1">
            24 <span className="text-xs text-indigo-400 font-bold">states</span>
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-semibold font-sans mt-2">
            <TrendingUp className="w-3.5 h-3.5" /> +3 locations this year
          </div>
        </div>

        {/* Stat 2: AI Trips Generated */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-purple-500/5 rounded-bl-3xl group-hover:bg-purple-500/10 transition-colors" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 font-sans tracking-wide">AI Trips Generated</span>
            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-xl"><Sparkles className="w-4 h-4" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-white font-sans flex items-baseline gap-1">
            142 <span className="text-xs text-purple-400 font-bold">agendas</span>
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-purple-300 font-semibold font-sans mt-2">
            ★ 98% positive reviews
          </div>
        </div>

        {/* Stat 3: Active Travelers */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-cyan-500/5 rounded-bl-3xl group-hover:bg-cyan-500/10 transition-colors" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 font-sans tracking-wide">Active Travelers</span>
            <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-xl"><Users className="w-4 h-4" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-white font-sans flex items-baseline gap-1">
            12,480 <span className="text-xs text-cyan-400 font-bold">online</span>
          </h3>
          <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-sans font-semibold mt-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-ping mr-1" /> Live Sync Active
          </div>
        </div>

        {/* Stat 4: Popular Destination */}
        <div className="glass-panel p-5 rounded-2xl border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
          <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-bl-3xl group-hover:bg-amber-500/10 transition-colors" />
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-400 font-sans tracking-wide">Popular Destination</span>
            <div className="p-2 bg-amber-500/10 text-amber-400 rounded-xl"><Compass className="w-4 h-4" /></div>
          </div>
          <h3 className="text-3xl font-extrabold text-white font-sans">Tokyo, JP</h3>
          <div className="flex items-center gap-1 text-[11px] text-amber-400 font-semibold font-sans mt-2">
            ★ 97% AI recommendation matching
          </div>
        </div>
      </div>

      {/* SECTION 1 — Futuristic Inline AI Trip Planner */}
      <div 
        ref={plannerRef}
        className="space-y-5 pt-4 scroll-mt-20"
      >
        <div>
          <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
            <Sparkles className="w-5.5 h-5.5 text-indigo-400 animate-pulse" /> Neural Network Itinerary Engine
          </h3>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Input parameters to synthesize high-end chronological travel timelines, stay lodgings, and estimated expenses.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Planner Form Left (Takes 5 cols) */}
          <form 
            onSubmit={handlePlannerSubmit}
            className="lg:col-span-5 glass-panel rounded-3xl border border-white/5 p-6 space-y-4 bg-gradient-to-b from-[#0f1424]/60 to-[#04060b] relative overflow-hidden"
          >
            {/* Destination Selection */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans tracking-wider">Select Destination</label>
              <select 
                value={plannerDest}
                onChange={(e) => setPlannerDest(e.target.value)}
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
              >
                <option value="Kyoto, Japan" className="bg-[#0b1528] text-white">Kyoto, Japan</option>
                <option value="Paris, France" className="bg-[#0b1528] text-white">Paris, France</option>
                <option value="Reykjavik, Iceland" className="bg-[#0b1528] text-white">Reykjavik, Iceland</option>
                <option value="Santorini, Greece" className="bg-[#0b1528] text-white">Santorini, Greece</option>
                <option value="Dubai, UAE" className="bg-[#0b1528] text-white">Dubai, UAE</option>
                <option value="Bali, Indonesia" className="bg-[#0b1528] text-white">Bali, Indonesia</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Duration Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans tracking-wider">Duration</label>
                <select 
                  value={plannerDuration}
                  onChange={(e) => setPlannerDuration(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
                >
                  <option value="3 Days" className="bg-[#0b1528] text-white">3 Days</option>
                  <option value="5 Days" className="bg-[#0b1528] text-white">5 Days</option>
                  <option value="7 Days" className="bg-[#0b1528] text-white">7 Days</option>
                </select>
              </div>

              {/* Budget Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans tracking-wider">Budget Vibe</label>
                <select 
                  value={plannerBudget}
                  onChange={(e) => setPlannerBudget(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
                >
                  <option value="Budget" className="bg-[#0b1528] text-white">Budget Smart</option>
                  <option value="Balanced" className="bg-[#0b1528] text-white">Balanced Premium</option>
                  <option value="Luxury" className="bg-[#0b1528] text-white">Luxury Elite</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Vibe Theme Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans tracking-wider">Travel Vibe</label>
                <select 
                  value={plannerVibe}
                  onChange={(e) => setPlannerVibe(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
                >
                  <option value="Cultural" className="bg-[#0b1528] text-white">Cultural & Zen</option>
                  <option value="Adventure" className="bg-[#0b1528] text-white">Adventure & Thrill</option>
                  <option value="Relaxation" className="bg-[#0b1528] text-white">Relaxation & Spas</option>
                  <option value="Luxury" className="bg-[#0b1528] text-white">Luxury & Splurge</option>
                  <option value="Romantic" className="bg-[#0b1528] text-white">Romantic Escape</option>
                  <option value="Solo Travel" className="bg-[#0b1528] text-white">Solo Wandering</option>
                </select>
              </div>

              {/* Season Selector */}
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans tracking-wider">Season</label>
                <select 
                  value={plannerSeason}
                  onChange={(e) => setPlannerSeason(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
                >
                  <option value="Spring" className="bg-[#0b1528] text-white">Spring (Mar - May)</option>
                  <option value="Summer" className="bg-[#0b1528] text-white">Summer (Jun - Aug)</option>
                  <option value="Autumn" className="bg-[#0b1528] text-white">Autumn (Sep - Nov)</option>
                  <option value="Winter" className="bg-[#0b1528] text-white">Winter (Dec - Feb)</option>
                </select>
              </div>
            </div>

            <button 
              type="submit"
              disabled={plannerLoading}
              className="w-full py-3.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-60 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2 hover:translate-x-0.5 mt-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" /> Generate AI Itinerary
            </button>
          </form>

          {/* Planner Output Right (Takes 7 cols) */}
          <div className="lg:col-span-7">
            
            {/* Empty State */}
            {!plannerLoading && !generatedItinerary && (
              <div className="glass-panel rounded-3xl border border-white/5 p-12 text-center space-y-4 bg-gradient-to-br from-indigo-950/10 via-darkBg to-darkBg h-full flex flex-col justify-center min-h-[300px]">
                <Compass className="w-12 h-12 text-indigo-400 mx-auto opacity-50 animate-float" />
                <h3 className="text-lg font-bold text-white font-sans">AI Planner Workspace</h3>
                <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm mx-auto">
                  Configure your holiday vibe metrics on the left, then click synthesize to construct your custom detailed itinerary.
                </p>
              </div>
            )}

            {/* Neural Loading Animation overlay */}
            {plannerLoading && (
              <div className="glass-panel rounded-3xl border border-white/5 p-12 text-center space-y-6 bg-gradient-to-br from-indigo-950/20 to-darkBg h-full flex flex-col justify-center min-h-[300px]">
                <div className="relative w-16 h-16 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10 animate-pulse" />
                  <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-purple-500 animate-spin" />
                  <Sparkles className="w-6 h-6 text-cyan-400 absolute top-5 left-5 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <h4 className="text-base font-bold text-white font-sans">Synthesizing Itinerary Grid</h4>
                  <p className="text-xs text-gray-400 font-sans h-4 transition-all duration-300">
                    {loaderStatusUpdates[plannerLoadingIdx]}
                  </p>
                </div>

                <div className="max-w-xs mx-auto flex items-center justify-center gap-1.5">
                  {loaderStatusUpdates.map((_, idx) => (
                    <div 
                      key={idx}
                      className={`h-1.5 rounded-full transition-all duration-500 ${
                        idx <= plannerLoadingIdx ? 'w-6 bg-indigo-500' : 'w-2 bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* AI Generated Itinerary Cards */}
            {!plannerLoading && generatedItinerary && (
              <div className="space-y-5 animate-in fade-in zoom-in-98 duration-350">
                
                {/* Summary Card Header */}
                <div className="glass-panel rounded-3xl border border-white/5 p-5 bg-gradient-to-r from-[#0f1424]/80 via-darkBg to-darkBg relative overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start border-b border-white/5 pb-3 mb-3 gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">Custom Generated Agenda</span>
                      <h4 className="text-xl font-bold text-white mt-1 font-sans">{generatedItinerary.city}, {generatedItinerary.country}</h4>
                    </div>
                    <div className="flex items-center gap-2 self-start sm:self-auto">
                      <button
                        onClick={() => {
                          const isAlreadySaved = savedItineraries?.some(
                            (item) =>
                              item.city === generatedItinerary.city &&
                              item.vibe === generatedItinerary.vibe &&
                              item.duration === generatedItinerary.duration
                          );
                          if (isAlreadySaved) {
                            setSavedItineraries(prev =>
                              prev.filter(
                                item =>
                                  !(
                                    item.city === generatedItinerary.city &&
                                    item.vibe === generatedItinerary.vibe &&
                                    item.duration === generatedItinerary.duration
                                  )
                              )
                            );
                          } else {
                            const newItin = {
                              id: `saved-itinerary-${Date.now()}`,
                              city: generatedItinerary.city,
                              country: generatedItinerary.country,
                              duration: generatedItinerary.duration,
                              budget: generatedItinerary.budget,
                              vibe: generatedItinerary.vibe,
                              weather: generatedItinerary.weather,
                              totalCost: generatedItinerary.totalCost,
                              days: generatedItinerary.days,
                              hotel: generatedItinerary.hotel
                            };
                            setSavedItineraries(prev => [...prev, newItin]);
                          }
                        }}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-xl border text-[11px] font-bold transition-all duration-300 ${
                          savedItineraries?.some(
                            (item) =>
                              item.city === generatedItinerary.city &&
                              item.vibe === generatedItinerary.vibe &&
                              item.duration === generatedItinerary.duration
                          )
                            ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 hover:bg-rose-500 hover:text-white'
                            : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500 hover:text-white'
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            savedItineraries?.some(
                              (item) =>
                                item.city === generatedItinerary.city &&
                                item.vibe === generatedItinerary.vibe &&
                                item.duration === generatedItinerary.duration
                            )
                              ? 'fill-rose-400 text-rose-400'
                              : 'text-indigo-400'
                          }`}
                        />
                        {savedItineraries?.some(
                          (item) =>
                            item.city === generatedItinerary.city &&
                            item.vibe === generatedItinerary.vibe &&
                            item.duration === generatedItinerary.duration
                        )
                          ? 'Saved'
                          : 'Save Itinerary'}
                      </button>
                      <div className="flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/5 border border-white/5 text-xs text-gray-300 font-medium">
                        <CloudSun className="w-4 h-4 text-amber-400" /> {generatedItinerary.weather}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                    <div>
                      <span className="text-gray-500 block">Rec. Spending</span>
                      <span className="text-emerald-400 font-extrabold mt-0.5 block">{generatedItinerary.totalCost}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Stay Duration</span>
                      <span className="text-white font-semibold mt-0.5 block">{generatedItinerary.duration}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Travel Vibe</span>
                      <span className="text-indigo-400 font-semibold mt-0.5 block">{generatedItinerary.vibe}</span>
                    </div>
                    <div>
                      <span className="text-gray-500 block">Season</span>
                      <span className="text-white font-semibold mt-0.5 block">{generatedItinerary.season}</span>
                    </div>
                  </div>
                </div>

                {/* Day Timelines list */}
                <div className="space-y-4">
                  {generatedItinerary.days.map((dayItem, idx) => (
                    <div key={idx} className="glass-panel rounded-2xl border border-white/5 p-4 space-y-3 bg-[#0a0e19]/40">
                      <h5 className="text-xs font-bold text-white font-sans flex items-center gap-1.5 pb-2 border-b border-white/5">
                        <Sparkle className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> {dayItem.day}
                      </h5>

                      <div className="space-y-2.5 pl-3.5 border-l border-white/10 text-xs font-sans">
                        <div>
                          <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">Morning</span>
                          <p className="text-gray-300 mt-0.5 leading-relaxed">{dayItem.morning}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-purple-400 font-bold uppercase tracking-wider block">Afternoon</span>
                          <p className="text-gray-300 mt-0.5 leading-relaxed">{dayItem.afternoon}</p>
                        </div>
                        <div>
                          <span className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider block">Evening</span>
                          <p className="text-gray-300 mt-0.5 leading-relaxed">{dayItem.evening}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Hotel recommendation */}
                <div className="glass-panel rounded-2xl border border-white/5 p-4 flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-indigo-950/20 to-darkBg">
                  <img 
                    src={generatedItinerary.hotel.image} 
                    alt={generatedItinerary.hotel.name}
                    className="w-full sm:w-24 h-24 rounded-xl object-cover border border-white/10 shrink-0"
                  />
                  <div className="flex-1 text-center sm:text-left min-w-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                      <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                        <Hotel className="w-3 h-3" /> AI Lodging Match
                      </span>
                      <div className="flex gap-0.5">
                        {[...Array(generatedItinerary.hotel.stars)].map((_, i) => (
                          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                    </div>
                    <h5 className="text-sm font-bold text-white truncate font-sans">{generatedItinerary.hotel.name}</h5>
                    <p className="text-xs text-gray-400 line-clamp-2">{generatedItinerary.hotel.desc}</p>
                  </div>
                  <div className="text-center sm:text-right pl-0 sm:pl-4 border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 shrink-0">
                    <span className="text-[9px] text-gray-500 uppercase block">Est. rate</span>
                    <span className="text-sm font-black text-white block mt-0.5">{generatedItinerary.hotel.price}</span>
                    <button 
                      onClick={() => setActiveTab('hotels')}
                      className="mt-2 text-[10px] font-bold text-indigo-400 hover:text-white flex items-center gap-1 transition-colors mx-auto sm:ml-auto"
                    >
                      Book Suite <ArrowUpRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>

              </div>
            )}
          </div>

        </div>
      </div>

      {/* SECTION 2 — Horizontal Touch-Responsive Trending Destinations Slider */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
              <Compass className="w-5.5 h-5.5 text-indigo-400" /> Hot Trending Escapes
            </h3>
            <p className="text-xs text-gray-400 mt-1 font-sans">
              Drag or swipe horizontally to discover autumn pricing lists and AI recommended getaways.
            </p>
          </div>
        </div>

        {/* Horizontal scroll container with hide-scrollbar and swipe support */}
        <div className="overflow-x-auto flex gap-6 pb-5 pt-2 px-1 scroll-smooth select-none cursor-grab active:cursor-grabbing snap-x snap-mandatory">
          {destinations.map((dest) => {
            const isFav = favorites.includes(dest.id);
            return (
              <div 
                key={dest.id}
                className="w-[280px] shrink-0 glass-panel rounded-3xl border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300 hover:-translate-y-1.5 snap-start flex flex-col justify-between"
              >
                {/* Photo Header */}
                <div className="h-44 relative overflow-hidden shrink-0">
                  <img 
                    src={dest.image} 
                    alt={dest.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/10 to-transparent" />
                  
                  {/* Rating Tag */}
                  <div className="absolute top-3 left-3 flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/40 backdrop-blur-sm border border-white/10">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[10px] font-bold text-white">{dest.rating}</span>
                  </div>

                  {/* Favorite Toggle button */}
                  <button 
                    onClick={() => toggleFavorite(dest.id)}
                    className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-gray-300 hover:text-rose-500 hover:scale-105 transition-all duration-300"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  <div className="absolute bottom-3 left-3.5">
                    <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded">
                      {dest.vibe}
                    </span>
                    <h4 className="text-base font-bold text-white font-sans mt-1.5 truncate max-w-[240px]">{dest.name}</h4>
                  </div>
                </div>

                {/* Info body */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[10px] text-gray-400 font-sans">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> stay {dest.days}</span>
                      <span className="text-white font-semibold">{dest.weather.split(' • ')[0]} Sunny</span>
                    </div>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {dest.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[9px] text-gray-500 uppercase block">Starting at</span>
                      <span className="text-base font-black text-white">{dest.cost}</span>
                    </div>

                    <button 
                      onClick={() => handleQuickPlan(`${dest.name.split(',')[0]}, ${dest.name.split(',')[1]?.trim() || ''}`)}
                      className="py-1.5 px-3 rounded-xl text-[10px] font-bold text-white bg-indigo-500 hover:bg-indigo-600 transition-all flex items-center gap-1"
                    >
                      <Sparkles className="w-3 h-3 text-cyan-300 animate-pulse" /> Plan
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION 2 — Interactive World Map & Details Panel */}
      <div className="space-y-4 pt-4">
        <div>
          <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
            <Compass className="w-5.5 h-5.5 text-indigo-400 animate-pulse" /> Explore Destinations by Map
          </h3>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Click glowing locator target nodes to retrieve real-time flight thresholds, average budgets, and AI recommendations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Map display left (Takes 2 cols) */}
          <div className="lg:col-span-2">
            <WorldMap 
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
            />
          </div>

          {/* Details card right (Takes 1 col) */}
          <div className="lg:col-span-1">
            {selectedCountry ? (
              <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-5 bg-gradient-to-b from-[#0f1424]/60 to-[#04060b] relative overflow-hidden animate-in fade-in zoom-in-98 duration-200">
                
                {/* Glow outline accent */}
                <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-600" />
                
                {/* Country title */}
                <div className="flex justify-between items-start pb-3.5 border-b border-white/5">
                  <div>
                    <span className="text-[10px] font-bold text-indigo-400 tracking-wider uppercase font-sans">Focus Location</span>
                    <h4 className="text-xl font-bold text-white mt-1 font-sans">{selectedCountry.country}</h4>
                  </div>
                  
                  {/* AI rating score badge */}
                  <div className="text-right">
                    <div className="text-[10px] font-bold text-gray-500 uppercase tracking-wide">AI Score</div>
                    <span className="inline-block mt-1.5 text-xs font-black text-white bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-lg border border-indigo-500/30">
                      ★ {selectedCountry.score}% Match
                    </span>
                  </div>
                </div>

                <p className="text-xs text-gray-400 leading-relaxed font-sans">
                  {selectedCountry.desc}
                </p>

                {/* Key parameters */}
                <div className="space-y-3 pt-2">
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-gray-500 flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-indigo-400" /> Suggested Hub</span>
                    <span className="font-semibold text-white">{selectedCountry.city}</span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-gray-500 flex items-center gap-1"><DollarSign className="w-3.5 h-3.5 text-emerald-400" /> Est. Cost</span>
                    <span className="font-semibold text-emerald-400 font-bold">{selectedCountry.budget}</span>
                  </div>

                  <div className="flex items-center justify-between text-xs font-sans">
                    <span className="text-gray-500 flex items-center gap-1"><CalendarDays className="w-3.5 h-3.5 text-purple-400" /> Best Season</span>
                    <span className="font-semibold text-white">{selectedCountry.season}</span>
                  </div>
                </div>

                {/* Travel Tags */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[10px] font-bold text-gray-500 block uppercase font-sans">Travel Tags</span>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCountry.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="text-[9.5px] font-bold text-cyan-300 bg-cyan-950/40 border border-cyan-500/20 rounded px-2.5 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Direct CTA action to planner */}
                <button 
                  onClick={() => handleQuickPlan(`${selectedCountry.city}, ${selectedCountry.country.split(' ')[0]}`)}
                  className="w-full mt-4 py-2.5 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 shadow-[0_4px_12px_rgba(99,102,241,0.2)]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" /> Launch AI Planner with {selectedCountry.city}
                </button>

              </div>
            ) : (
              <div className="glass-panel rounded-3xl border border-white/5 p-6 text-center space-y-2">
                <p className="text-xs text-gray-400">Select a glowing node on the world map to retrieve stats.</p>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Preparation timeline area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Active Itinerary Track (Takes 2 cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-2xl border border-white/5 p-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-5">
              <div>
                <h3 className="text-base font-bold text-white font-sans flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-indigo-400" /> Upcoming Active Trip
                </h3>
                <p className="text-xs text-gray-400 mt-1 font-sans">Review your visual timeline and checklist.</p>
              </div>
              <button 
                onClick={() => setActiveTab('trips')}
                className="text-xs text-indigo-400 hover:text-indigo-300 font-medium font-sans flex items-center gap-1"
              >
                View all <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {primaryTrip ? (
              <div className="space-y-6 relative">
                {/* Trip Header card */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex items-center gap-3">
                    <img 
                      src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=150&auto=format&fit=crop" 
                      alt="Kyoto"
                      className="w-12.5 h-12.5 rounded-lg object-cover"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white font-sans">{primaryTrip.destination}</h4>
                      <p className="text-xs text-gray-400 font-sans mt-0.5">{primaryTrip.dates}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 sm:text-right">
                    <div>
                      <div className="text-xs text-gray-400 font-sans">Status</div>
                      <div className="text-xs font-semibold text-emerald-400 flex items-center gap-1 mt-0.5">
                        <ShieldCheck className="w-3.5 h-3.5" /> {primaryTrip.status}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Progress bar */}
                <div>
                  <div className="flex items-center justify-between text-xs mb-1.5 font-sans">
                    <span className="text-gray-400">Preparation Progress</span>
                    <span className="font-semibold text-white">{primaryTrip.progress}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000" 
                      style={{ width: `${primaryTrip.progress}%` }}
                    />
                  </div>
                </div>

                {/* Visual Trip Timeline */}
                <div className="space-y-4 pt-2">
                  <h5 className="text-xs font-bold text-gray-300 font-sans tracking-wide uppercase">Journey Timeline</h5>
                  
                  <div className="relative pl-6 border-l border-white/10 space-y-4">
                    {/* Timeline Node 1 */}
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 bg-indigo-500 rounded-full border-4 border-[#090e1a] shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
                      <div className="flex items-center justify-between">
                        <h6 className="text-xs font-bold text-white font-sans">Flight Departure: JFK Terminal 4</h6>
                        <span className="text-[10px] text-gray-400 font-sans">Oct 12, 10:45 AM</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-0.5">Seat 12A • AeroLux AL-904 • Checked in online</p>
                    </div>

                    {/* Timeline Node 2 */}
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 bg-purple-500 rounded-full border-4 border-[#090e1a] shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                      <div className="flex items-center justify-between">
                        <h6 className="text-xs font-bold text-white font-sans">Check-in Aman Kyoto Sanctuary</h6>
                        <span className="text-[10px] text-gray-400 font-sans">Oct 13, 04:00 PM</span>
                      </div>
                      <p className="text-[11px] text-gray-400 mt-0.5">Private Onsen Villa • Confirmation #7994-B</p>
                    </div>

                    {/* Timeline Node 3 */}
                    <div className="relative">
                      <div className="absolute -left-[30px] top-1.5 w-4 h-4 bg-gray-600 rounded-full border-4 border-[#090e1a]" />
                      <div className="flex items-center justify-between">
                        <h6 className="text-xs font-bold text-gray-400 font-sans">AI Curated Tour: Gion Tea Ceremony</h6>
                        <span className="text-[10px] text-gray-500 font-sans">Oct 14, 10:00 AM</span>
                      </div>
                      <p className="text-[11px] text-gray-500 mt-0.5">Unconfirmed • Select slots in AI Planner</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-sm text-gray-400">No active trips planned.</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Local Destination Weather & Flight Tracking (1 col) */}
        <div className="space-y-6">
          {/* Destination Tracker widget */}
          <div className="glass-panel rounded-2xl border border-white/5 p-5 relative overflow-hidden bg-gradient-to-b from-indigo-950/20 to-darkBg">
            <h4 className="text-xs font-bold text-gray-300 font-sans tracking-wide uppercase mb-4">Destination Insight</h4>
            
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-xl font-bold text-white font-sans flex items-center gap-1.5">
                  Kyoto, JP <span className="w-2 h-2 bg-emerald-500 rounded-full inline-block" />
                </h3>
                <p className="text-[11px] text-gray-400 font-sans mt-0.5">Current local status</p>
              </div>
              <div className="text-right">
                <div className="text-xl font-bold text-white flex items-center justify-end gap-1">
                  <Sun className="w-5 h-5 text-amber-400 animate-spin-slow" /> 22°C
                </div>
                <p className="text-[10px] text-gray-400 font-sans mt-0.5">Sunny & Breezy</p>
              </div>
            </div>

            <div className="space-y-3.5 border-t border-white/5 pt-4">
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5"><Clock className="w-4 h-4 text-cyan-400" /> Local Time</span>
                <span className="font-semibold text-white">09:48 AM (GMT+9)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-purple-400" /> Vibe Match</span>
                <span className="font-semibold text-indigo-300">98% Match (Zen)</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Travel Safety</span>
                <span className="font-semibold text-emerald-400">Level 1 - Excellent</span>
              </div>
            </div>
          </div>

          {/* Quick AI Tip Card */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-indigo-950/20 via-purple-950/10 to-darkBg border border-purple-500/20 relative overflow-hidden group">
            <Sparkles className="w-6 h-6 text-purple-400 animate-pulse absolute -right-2 -top-2 opacity-50" />
            <h4 className="text-xs font-bold text-purple-300 font-sans tracking-wide uppercase mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-cyan-400" /> TravelAI Pro Tip
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-3">
              "We noted temple visits are booked for noon. Gion Shrine is best experienced at 7:00 AM or after 6:00 PM for maximum peace and lighting."
            </p>
            <button 
              onClick={() => setActiveTab('ai-planner')}
              className="text-xs font-bold text-white hover:text-cyan-400 flex items-center gap-1 transition-colors mx-auto sm:ml-auto"
            >
              Optimize Itinerary <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* SECTION 3 — Testimonials / Traveler Stories */}
      <div className="space-y-4 pt-4">
        <div>
          <h3 className="text-lg font-bold text-white font-sans flex items-center gap-2">
            <Quote className="w-5.5 h-5.5 text-indigo-400" /> Traveler Success Stories
          </h3>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Real feedback from verified global explorers utilizing TravelAI neural network engines.
          </p>
        </div>

        <div 
          className="relative glass-panel rounded-3xl border border-white/5 p-6 bg-gradient-to-br from-[#0f1424]/40 to-[#04060b] overflow-hidden group/testi"
          onMouseEnter={() => setTestiHovered(true)}
          onMouseLeave={() => setTestiHovered(false)}
          onTouchStart={handleTestiTouchStart}
          onTouchMove={handleTestiTouchMove}
          onTouchEnd={handleTestiTouchEnd}
        >
          {/* Animated Quote Mark indicator */}
          <div className="absolute -top-6 -right-6 text-indigo-500/10 select-none pointer-events-none">
            <span className="text-[120px] font-black font-sans leading-none">“</span>
          </div>

          <div className="min-h-[140px] flex flex-col justify-between relative z-10 space-y-4">
            
            <div className="space-y-3">
              {/* Stars */}
              <div className="flex gap-0.5">
                {[...Array(testimonials[activeTesti].stars)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              
              {/* Success story text */}
              <p className="text-sm text-gray-300 italic leading-relaxed font-sans font-medium">
                "{testimonials[activeTesti].story}"
              </p>
            </div>

            {/* Author profile */}
            <div className="flex items-center justify-between border-t border-white/5 pt-3.5 mt-2">
              <div className="flex items-center gap-3">
                <img 
                  src={testimonials[activeTesti].avatar} 
                  alt={testimonials[activeTesti].name} 
                  className="w-10 h-10 rounded-xl object-cover border border-white/10 shrink-0"
                />
                <div>
                  <h5 className="text-xs font-bold text-white font-sans">{testimonials[activeTesti].name}</h5>
                  <span className="text-[10px] text-gray-400 font-sans block mt-0.5">{testimonials[activeTesti].role}</span>
                </div>
              </div>

              <div className="text-right">
                <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-wider bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded">
                  {testimonials[activeTesti].destination}
                </span>
              </div>
            </div>

          </div>

          {/* Testimonial slider navigation chevrons */}
          <button 
            onClick={handlePrevTesti}
            className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 text-white opacity-0 group-hover/testi:opacity-100 transition-all"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button 
            onClick={handleNextTesti}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 rounded-lg bg-black/40 hover:bg-black/60 border border-white/10 text-white opacity-0 group-hover/testi:opacity-100 transition-all"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Slider Paginations */}
          <div className="absolute top-4 right-4 flex gap-1.5">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setActiveTesti(idx)}
                className={`h-1 rounded-full transition-all duration-350 ${
                  idx === activeTesti ? 'w-4 bg-indigo-400' : 'w-1.5 bg-white/20 hover:bg-white/40'
                }`}
              />
            ))}
          </div>

        </div>
      </div>

      {/* SECTION 4 — Premium call-to-action Section */}
      <div className="relative rounded-3xl overflow-hidden border border-white/5 shadow-2xl p-8 bg-gradient-to-br from-indigo-950/30 via-slate-900/10 to-darkBg">
        <div className="glow-orb glow-orb-indigo w-60 h-60 -top-20 -right-20 animate-pulse-glow" />
        <div className="glow-orb glow-orb-cyan w-44 h-44 -bottom-20 -left-20 animate-pulse-glow" style={{ animationDelay: '3s' }} />

        <div className="relative z-10 max-w-xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" /> Unlock your dream locations immediately
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-tight font-sans">
            Ready to design your <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">next global getaway</span>?
          </h2>
          
          <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
            Choose whether to generate an automated multi-day itinerary immediately, or search and favorite customized flight rates and boutique villas first.
          </p>

          <div className="flex flex-wrap gap-4 pt-2.5">
            <button 
              onClick={scrollToPlanner}
              className="py-3 px-6 text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.3)] hover:translate-x-0.5 flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" /> Plan My Journey
            </button>

            <button 
              onClick={() => setActiveTab('explore')}
              className="py-3 px-6 text-xs sm:text-sm font-bold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all duration-300"
            >
              Explore Destinations
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
