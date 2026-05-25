import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Smile, 
  Compass, 
  Sun, 
  CheckSquare, 
  Luggage, 
  AlertCircle,
  Clock,
  Printer,
  Share2,
  ChevronRight,
  BookOpen,
  Heart
} from 'lucide-react';

const loadingSteps = [
  'Booting neural travel network...',
  'Sifting flight tariff statistics and fuel trends...',
  'Analyzing Boutique spa reviews and local safety indices...',
  'Extracting seasonal culture festivals and dining paths...',
  'Constructing personalized multi-day visual agenda...'
];

export default function AIPlanner({ plannerDestination, setPlannerDestination, savedItineraries, setSavedItineraries }) {
  const [destination, setDestination] = useState(plannerDestination || 'Kyoto, Japan');
  const [duration, setDuration] = useState('5 Days');
  const [budget, setBudget] = useState('Balanced');
  const [vibe, setVibe] = useState('Cultural');
  
  const [loading, setLoading] = useState(false);
  const [loadingIndex, setLoadingIndex] = useState(0);
  const [itinerary, setItinerary] = useState(null);

  // Sync destination if passed from Explore quick plan
  useEffect(() => {
    if (plannerDestination) {
      setDestination(plannerDestination);
      // Clear it so if user edits, they aren't forced back
      setPlannerDestination('');
    }
  }, [plannerDestination]);

  // Loading animation scroll
  useEffect(() => {
    let timer;
    if (loading) {
      if (loadingIndex < loadingSteps.length - 1) {
        timer = setTimeout(() => {
          setLoadingIndex(prev => prev + 1);
        }, 850);
      } else {
        timer = setTimeout(() => {
          setLoading(false);
          generateItineraryData();
        }, 1000);
      }
    }
    return () => clearTimeout(timer);
  }, [loading, loadingIndex]);

  const handleGenerate = (e) => {
    e.preventDefault();
    setLoading(true);
    setLoadingIndex(0);
    setItinerary(null);
  };

  const generateItineraryData = () => {
    // Generate realistic custom itinerary based on input parameters
    const city = destination.split(',')[0].trim();
    
    // Custom activities based on Vibe
    let daysArray = [];
    const isAdventure = vibe === 'Adventure' || vibe === 'Thrills';
    
    if (city.toLowerCase() === 'kyoto' || vibe === 'Cultural') {
      daysArray = [
        {
          day: 'Day 1: Golden Shrines & Bamboo Paths',
          morning: '07:30 AM - Early walk in Arashiyama Bamboo Grove to beat the tourist rush. Enjoy matcha espresso at %Arabica.',
          afternoon: '01:00 PM - Visit Kinkaku-ji (The Golden Pavilion) and relax in the historic rock gardens of Ryoan-ji Temple.',
          evening: '06:00 PM - Culinary food walk in the narrow alleys of Pontocho. Sample local yakitori and fresh hand-rolled sushi.'
        },
        {
          day: 'Day 2: Torii Gates & Sake Tastings',
          morning: '08:00 AM - Hike through the iconic 10,000 orange Torii gates of Fushimi Inari-taisha Shrine to the summit overlook.',
          afternoon: '02:00 PM - Explore the Fushimi Sake Brewing District. Enjoy a guided tasting of four premium, locally-sourced sakes.',
          evening: '07:00 PM - Dinner at Gion Karyo for a traditional multi-course Kaiseki meal celebrating local seasonal vegetables.'
        },
        {
          day: 'Day 3: Scenic Temple Heights & Gion Walkways',
          morning: '09:00 AM - Explore the massive wooden architecture of Kiyomizu-dera Temple and drink from the Otowa spring waterfall.',
          afternoon: '01:30 PM - Stroll the historic stone lanes of Sannenzaka and Ninenzaka. Drop by a traditional tea ceremony room.',
          evening: '06:30 PM - Walk along the Shirakawa canal in Gion. Spot geishas heading to evening tea houses and enjoy fine dining.'
        }
      ];
    } else if (city.toLowerCase() === 'reykjavik' || vibe === 'Adventure') {
      daysArray = [
        {
          day: 'Day 1: Cascading Falls & Glacial Overviews',
          morning: '08:30 AM - Drive the Golden Circle route. Witness the Gullfoss double waterfall and Strokkur active steam geyser.',
          afternoon: '01:30 PM - Guided glacier hiking walk on Solheimajokull. Equip spikes, harness, and explore deep-blue ice shelves.',
          evening: '06:30 PM - Return to Reykjavik. Relish Icelandic seafood soup at the old harbor and grab local hot dogs.'
        },
        {
          day: 'Day 2: Black Sand Shorelines & Lava Caves',
          morning: '08:00 AM - Walk along the black basalt sand beaches of Reynisfjara. View dramatic offshore sea stack formations.',
          afternoon: '02:00 PM - Gear up for lava tube caving inside Leidarendi cave. Learn about underground magma and geological history.',
          evening: '07:00 PM - Dip in the thermal waters of Sky Lagoon overlooking the North Atlantic ocean during twilight sunset.'
        },
        {
          day: 'Day 3: Aurora Hunting & Fireside Dinners',
          morning: '09:30 AM - Explore downtown Reykjavik Hallgrimskirkja cathedral tower. Walk the colorful boutique streets.',
          afternoon: '02:00 PM - Superjeep offroad tour across local ash plains and active river beds. Perfect scenery for photography.',
          evening: '08:30 PM - Set off with the AI Auroral Spotter Jeep into dark valleys for a magical Northern Lights expedition.'
        }
      ];
    } else {
      // Default template
      daysArray = [
        {
          day: 'Day 1: Dynamic Arrival & Local Scouting',
          morning: '09:00 AM - Breakfast in the central square. Pick up local transport passes and walk historic surrounding streets.',
          afternoon: '02:00 PM - Guided walking architecture tour. Sift historic museums and sample local street vendor pastries.',
          evening: '06:30 PM - Skyline sunset view dinner. Enjoy cocktails at a premium glassmorphic rooftop lounge.'
        },
        {
          day: 'Day 2: Cultural Depth & Foodie Excursions',
          morning: '08:30 AM - Guided market tour. Gather organic local cooking ingredients from farmers and fishmongers.',
          afternoon: '01:30 PM - Traditional culinary workshop. Learn local preparation secrets from a resident master chef.',
          evening: '07:00 PM - Dine at a hidden courtyard bistro. Experience live local acoustic music and authentic cuisine.'
        },
        {
          day: 'Day 3: Wellness Retreat & Sunsets',
          morning: '09:00 AM - Indulge in a hot thermal bath spa and therapeutic deep massage utilizing local herbs and oils.',
          afternoon: '02:30 PM - Coastal or park bicycle trail ride. Stop by botanical conservatory gardens.',
          evening: '06:00 PM - Private sunset sailing cruise along the shoreline with fresh seafood and sparkling drinks.'
        }
      ];
    }

    setItinerary({
      city,
      country: destination.includes(',') ? destination.split(',')[1].trim() : 'Global Spot',
      vibe,
      duration,
      budget,
      days: daysArray,
      packing: [
        'Comfortable water-resistant walking shoes',
        'Universal power socket adapter',
        'Light thermal layers (for breeze/temperature drops)',
        'Compact umbrella & day-pack backpack'
      ],
      cultureTips: 'Tipping is not customary and sometimes considered offensive in East Asia. Standard greetings always involve a slight bow of respect.'
    });
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-indigo-400" /> AI Travel Architect
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-sans">
          Generate bespoke, hour-by-hour visual travel plans tailored to your direct budget, style, and seasonal calendars.
        </p>
      </div>

      {/* Main Grid: Form Left, Itinerary Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Form Container (Takes 4 cols) */}
        <form 
          onSubmit={handleGenerate}
          className="lg:col-span-4 glass-panel rounded-3xl border border-white/5 p-5 space-y-5 bg-gradient-to-b from-[#0e1424] to-darkBg"
        >
          {/* Destination */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider font-sans">Destination</label>
            <div className="relative">
              <input 
                type="text" 
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl pl-9 pr-3.5 py-2.5 text-xs text-white outline-none font-sans"
                placeholder="e.g. Kyoto, Japan or Rome, Italy"
              />
              <MapPin className="w-4 h-4 text-indigo-400 absolute left-3 top-3 pointer-events-none" />
            </div>
          </div>

          {/* Duration */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider font-sans">Trip Length</label>
            <div className="grid grid-cols-3 gap-2">
              {['3 Days', '5 Days', '7 Days'].map((day) => (
                <button
                  key={day}
                  type="button"
                  onClick={() => setDuration(day)}
                  className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                    duration === day 
                      ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/20' 
                      : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {day}
                </button>
              ))}
            </div>
          </div>

          {/* Budget */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider font-sans">Budget Vibe</label>
            <div className="grid grid-cols-3 gap-2">
              {['Budget', 'Balanced', 'Luxury'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBudget(b)}
                  className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                    budget === b 
                      ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/20' 
                      : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Vibe Category */}
          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 block uppercase tracking-wider font-sans">Journey Theme</label>
            <div className="grid grid-cols-2 gap-2">
              {['Adventure', 'Cultural', 'Relaxation', 'Culinary'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setVibe(v)}
                  className={`py-2 text-xs font-semibold rounded-xl border transition-all ${
                    vibe === v 
                      ? 'bg-indigo-500 text-white border-indigo-500 shadow-md shadow-indigo-500/20' 
                      : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-3 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 disabled:opacity-50 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.25)] flex items-center justify-center gap-2 hover:translate-x-0.5"
          >
            <Sparkles className="w-4 h-4 text-cyan-300 animate-pulse" /> Generate AI Itinerary
          </button>
        </form>

        {/* Output Itinerary (Takes 8 cols) */}
        <div className="lg:col-span-8">
          
          {/* Initial View */}
          {!loading && !itinerary && (
            <div className="glass-panel rounded-3xl border border-white/5 p-12 text-center space-y-4 bg-gradient-to-br from-indigo-950/10 via-darkBg to-darkBg">
              <Compass className="w-12 h-12 text-indigo-400 mx-auto opacity-50 animate-float" />
              <h3 className="text-lg font-bold text-white font-sans">Itinerary Workspace Empty</h3>
              <p className="text-xs text-gray-400 leading-relaxed font-sans max-w-sm mx-auto">
                Fill out the travel parameters on the left and submit to launch our neural network travel planner.
              </p>
            </div>
          )}

          {/* Futuristic Loading screen */}
          {loading && (
            <div className="glass-panel rounded-3xl border border-white/5 p-12 text-center space-y-6 bg-gradient-to-br from-indigo-950/20 to-darkBg">
              {/* Spinner */}
              <div className="relative w-16 h-16 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-indigo-500/10" />
                <div className="absolute inset-0 rounded-full border-4 border-t-indigo-500 border-r-purple-500 animate-spin" />
                <Sparkles className="w-6 h-6 text-cyan-400 absolute top-5 left-5 animate-pulse" />
              </div>

              <div className="space-y-2">
                <h4 className="text-base font-bold text-white font-sans">Synthesizing Travel Path</h4>
                <p className="text-xs text-gray-400 font-sans h-4 transition-all duration-300">
                  {loadingSteps[loadingIndex]}
                </p>
              </div>

              {/* Steps progression bars */}
              <div className="max-w-xs mx-auto flex items-center justify-center gap-1.5">
                {loadingSteps.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`h-1.5 rounded-full transition-all duration-500 ${
                      idx <= loadingIndex ? 'w-6 bg-indigo-500' : 'w-2 bg-white/10'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Done: Render Rich Itinerary */}
          {!loading && itinerary && (
            <div className="space-y-6 animate-in fade-in zoom-in-98 duration-300">
              
              {/* Summary overview card */}
              <div className="glass-panel rounded-3xl border border-white/5 p-6 relative overflow-hidden bg-gradient-to-r from-indigo-950/30 via-darkBg to-darkBg">
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400">AI Agenda Compiled</span>
                    <h3 className="text-2xl font-black text-white font-sans mt-1">
                      {itinerary.city}, {itinerary.country}
                    </h3>
                  </div>
                  
                  {/* Action buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const isAlreadySaved = savedItineraries?.some(
                          (item) =>
                            item.city === itinerary.city &&
                            item.vibe === itinerary.vibe &&
                            item.duration === itinerary.duration
                        );
                        if (isAlreadySaved) {
                          setSavedItineraries(prev =>
                            prev.filter(
                              item =>
                                !(
                                  item.city === itinerary.city &&
                                  item.vibe === itinerary.vibe &&
                                  item.duration === itinerary.duration
                                )
                            )
                          );
                        } else {
                          const newItin = {
                            id: `saved-itinerary-${Date.now()}`,
                            city: itinerary.city,
                            country: itinerary.country,
                            duration: itinerary.duration,
                            budget: itinerary.budget,
                            vibe: itinerary.vibe,
                            weather: '22°C • Clear',
                            totalCost: itinerary.budget === 'Luxury' ? '$3,200' : itinerary.budget === 'Budget' ? '$950' : '$1,850',
                            days: itinerary.days,
                            hotel: itinerary.hotel || {
                              name: 'The Glass Dome Suites',
                              stars: 5,
                              price: '$540/night',
                              desc: 'Futuristic glass-dome architectural suites capturing panoramic sunset views and private spa terraces.',
                              image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=300&auto=format&fit=crop'
                            }
                          };
                          setSavedItineraries(prev => [...prev, newItin]);
                        }
                      }}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[11px] font-bold transition-all duration-300 ${
                        savedItineraries?.some(
                          (item) =>
                            item.city === itinerary.city &&
                            item.vibe === itinerary.vibe &&
                            item.duration === itinerary.duration
                        )
                          ? 'bg-rose-500/20 text-rose-300 border-rose-500/30 hover:bg-rose-500 hover:text-white'
                          : 'bg-indigo-500/20 text-indigo-300 border-indigo-500/30 hover:bg-indigo-500 hover:text-white'
                      }`}
                    >
                      <Heart
                        className={`w-3.5 h-3.5 ${
                          savedItineraries?.some(
                            (item) =>
                              item.city === itinerary.city &&
                              item.vibe === itinerary.vibe &&
                              item.duration === itinerary.duration
                          )
                            ? 'fill-rose-400 text-rose-400'
                            : 'text-indigo-400'
                        }`}
                      />
                      {savedItineraries?.some(
                        (item) =>
                          item.city === itinerary.city &&
                          item.vibe === itinerary.vibe &&
                          item.duration === itinerary.duration
                      )
                        ? 'Saved'
                        : 'Save Itinerary'}
                    </button>
                    <button className="p-2 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl transition-all">
                      <Printer className="w-4 h-4" />
                    </button>
                    <button className="p-2 bg-white/5 border border-white/5 text-gray-400 hover:text-white rounded-xl transition-all">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                  <div>
                    <span className="text-gray-500 block">Stay Duration</span>
                    <span className="text-white font-semibold mt-0.5 block">{itinerary.duration}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Vibe Selection</span>
                    <span className="text-indigo-400 font-semibold mt-0.5 block">{itinerary.vibe} Vibe</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Budget Mode</span>
                    <span className="text-emerald-400 font-bold mt-0.5 block">{itinerary.budget} Pricing</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block">Weather Predictor</span>
                    <span className="text-white font-semibold mt-0.5 block flex items-center gap-1"><Sun className="w-3.5 h-3.5 text-amber-400" /> 22°C Clear</span>
                  </div>
                </div>
              </div>

              {/* Day Breakdowns */}
              <div className="space-y-4">
                {itinerary.days.map((dayItem, idx) => (
                  <div key={idx} className="glass-panel rounded-2xl border border-white/5 p-5 space-y-4">
                    <h4 className="text-sm font-bold text-white font-sans flex items-center gap-2 pb-2.5 border-b border-white/5">
                      <ChevronRight className="w-4 h-4 text-indigo-400" /> {dayItem.day}
                    </h4>

                    <div className="space-y-3 pl-4 border-l border-white/10">
                      {/* Morning */}
                      <div>
                        <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-wide block">Morning Slot</span>
                        <p className="text-xs text-gray-300 mt-1 font-sans leading-relaxed">{dayItem.morning}</p>
                      </div>

                      {/* Afternoon */}
                      <div className="pt-2">
                        <span className="text-[10px] font-bold text-purple-400 uppercase tracking-wide block">Afternoon Slot</span>
                        <p className="text-xs text-gray-300 mt-1 font-sans leading-relaxed">{dayItem.afternoon}</p>
                      </div>

                      {/* Evening */}
                      <div className="pt-2">
                        <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wide block">Evening Slot</span>
                        <p className="text-xs text-gray-300 mt-1 font-sans leading-relaxed">{dayItem.evening}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Packing Advice and Cultural Tips */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Packing */}
                <div className="glass-panel rounded-2xl border border-white/5 p-5 space-y-3">
                  <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <Luggage className="w-4 h-4 text-indigo-400" /> Packing Suggestions
                  </h4>
                  <ul className="space-y-1.5 text-xs text-gray-400 font-sans">
                    {itinerary.packing.map((packItem, idx) => (
                      <li key={idx} className="flex items-center gap-2">
                        <CheckSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" /> {packItem}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Cultural tips */}
                <div className="glass-panel rounded-2xl border border-white/5 p-5 space-y-3 bg-gradient-to-br from-indigo-950/10 to-darkBg">
                  <h4 className="text-xs font-bold text-gray-300 uppercase tracking-wider flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-purple-400" /> Local Cultural Etiquette
                  </h4>
                  <p className="text-xs text-gray-400 leading-relaxed font-sans">
                    {itinerary.cultureTips}
                  </p>
                </div>
              </div>

            </div>
          )}
        </div>
      </div>
    </div>
  );
}
