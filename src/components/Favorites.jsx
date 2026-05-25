import React, { useState } from 'react';
import { 
  Heart, 
  Compass, 
  Plane, 
  Hotel, 
  Star, 
  Trash2, 
  Sparkles, 
  ArrowRight,
  MapPin,
  Clock,
  ChevronDown,
  ChevronUp,
  Square,
  CheckSquare,
  CloudSun,
  Sparkle,
  DollarSign
} from 'lucide-react';
import { destinations, flights, hotels } from '../data/mockData';

export default function Favorites({ 
  favorites, 
  toggleFavorite, 
  setActiveTab, 
  setPlannerDestination,
  savedItineraries = [],
  setSavedItineraries 
}) {
  // Extract favorited elements using ID matching
  const savedDestinations = destinations.filter(d => favorites.includes(d.id));
  const savedFlights = flights.filter(f => favorites.includes(f.id));
  const savedHotels = hotels.filter(h => favorites.includes(h.id));

  // Expanded Itinerary state
  const [expandedItin, setExpandedItin] = useState(null);

  // Checked itinerary activities state
  const [checkedActivities, setCheckedActivities] = useState({});

  const totalCount = savedDestinations.length + savedFlights.length + savedHotels.length + (savedItineraries?.length || 0);

  const handleQuickPlan = (destName) => {
    if (setPlannerDestination) {
      setPlannerDestination(destName);
    }
    setActiveTab('ai-planner');
  };

  const handleDeleteItinerary = (id) => {
    if (setSavedItineraries) {
      setSavedItineraries(prev => prev.filter(item => item.id !== id));
      if (expandedItin === id) {
        setExpandedItin(null);
      }
    }
  };

  const toggleActivity = (itinId, dayIdx, slot) => {
    const key = `${itinId}-${dayIdx}-${slot}`;
    setCheckedActivities(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const isActivityChecked = (itinId, dayIdx, slot) => {
    return !!checkedActivities[`${itinId}-${dayIdx}-${slot}`];
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Heart className="w-6 h-6 text-rose-500 fill-rose-500 animate-pulse" /> Saved Travel Assets
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-sans">
          Your active collection of negotiated flight routes, luxury resorts, and custom trip templates.
        </p>
      </div>

      {totalCount === 0 ? (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white/5 space-y-4 max-w-md mx-auto mt-8 bg-gradient-to-br from-indigo-950/10 via-darkBg to-darkBg">
          <Heart className="w-12 h-12 text-gray-500 mx-auto opacity-50" />
          <h3 className="text-lg font-bold text-white">Your Favorites is Empty</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-sans font-medium">
            Start compiling your custom travel grid by clicking the heart button on flight quotes, trending hotels, or dream destinations!
          </p>
          <div className="pt-2">
            <button 
              onClick={() => setActiveTab('explore')}
              className="mx-auto py-2.5 px-4 bg-indigo-500 text-white rounded-xl text-xs font-bold transition-all hover:bg-indigo-600 shadow-[0_4px_10px_rgba(99,102,241,0.25)] hover:scale-102 duration-200"
            >
              Discover Destinations
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-8">
          
          {/* Section 0: AI Saved Itineraries */}
          {savedItineraries && savedItineraries.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 font-sans">
                <Sparkles className="w-4 h-4 text-indigo-400 animate-pulse" /> Saved AI Itineraries ({savedItineraries.length})
              </h3>

              <div className="space-y-4">
                {savedItineraries.map((itin) => {
                  const isExpanded = expandedItin === itin.id;
                  return (
                    <div 
                      key={itin.id} 
                      className="glass-panel rounded-3xl border border-white/5 overflow-hidden transition-all duration-300 bg-[#0f1424]/40 hover:border-white/10"
                    >
                      {/* Card Header - Clickable to expand */}
                      <div 
                        onClick={() => setExpandedItin(isExpanded ? null : itin.id)}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer hover:bg-white/[0.02] transition-colors"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 bg-indigo-500/10 rounded-2xl flex items-center justify-center border border-indigo-500/20 shrink-0">
                            <Sparkles className="w-5 h-5 text-indigo-400" />
                          </div>
                          <div>
                            <h4 className="text-base font-bold text-white font-sans flex items-center gap-2 flex-wrap">
                              {itin.city}, {itin.country}
                              <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded">
                                {itin.vibe} Vibe
                              </span>
                            </h4>
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-[11px] text-gray-400 font-sans">
                              <span className="flex items-center gap-1">
                                <Clock className="w-3.5 h-3.5 text-gray-500" /> {itin.duration}
                              </span>
                              <span className="flex items-center gap-1">
                                <DollarSign className="w-3.5 h-3.5 text-emerald-400" /> {itin.budget} Mode
                              </span>
                              <span className="flex items-center gap-1">
                                <CloudSun className="w-3.5 h-3.5 text-amber-400" /> {itin.weather}
                              </span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 self-end sm:self-auto">
                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // prevent expanding
                              handleDeleteItinerary(itin.id);
                            }}
                            className="p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all shrink-0"
                            title="Delete Itinerary"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                          <div className="p-2 rounded-xl bg-white/5 border border-white/5 text-gray-400 shrink-0">
                            {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                          </div>
                        </div>
                      </div>

                      {/* Expandable Body */}
                      {isExpanded && (
                        <div className="border-t border-white/5 p-5 bg-[#080c16]/60 animate-in fade-in slide-in-from-top-2 duration-350 space-y-6">
                          
                          {/* Daily checklists */}
                          <div className="space-y-3">
                            <h5 className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest flex items-center gap-1 font-sans">
                              <Sparkle className="w-3 h-3 text-cyan-300 animate-pulse" /> Interactive Route Checklist
                            </h5>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {itin.days?.map((dayItem, dayIdx) => (
                                <div key={dayIdx} className="glass-panel rounded-2xl border border-white/5 p-4 space-y-3 bg-[#0c1224]/30">
                                  <h6 className="text-xs font-bold text-white flex items-center gap-1.5 pb-2 border-b border-white/5 font-sans">
                                    <Sparkle className="w-3.5 h-3.5 text-indigo-400 shrink-0" /> {dayItem.day}
                                  </h6>

                                  <div className="space-y-3 pl-1 font-sans text-xs">
                                    {/* Morning Slot */}
                                    {dayItem.morning && (
                                      <div className="flex items-start gap-2.5 group/slot">
                                        <button
                                          onClick={() => toggleActivity(itin.id, dayIdx, 'morning')}
                                          className="mt-0.5 shrink-0 transition-all focus:outline-none"
                                        >
                                          {isActivityChecked(itin.id, dayIdx, 'morning') ? (
                                            <CheckSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" />
                                          ) : (
                                            <Square className="w-4 h-4 text-gray-500 hover:text-white" />
                                          )}
                                        </button>
                                        <div className="min-w-0 flex-1">
                                          <span className={`text-[9px] font-bold uppercase tracking-wider block transition-colors ${isActivityChecked(itin.id, dayIdx, 'morning') ? 'text-gray-600 line-through' : 'text-indigo-400'}`}>Morning</span>
                                          <p className={`mt-0.5 leading-relaxed transition-all ${isActivityChecked(itin.id, dayIdx, 'morning') ? 'text-gray-500 line-through opacity-60' : 'text-gray-300'}`}>
                                            {dayItem.morning}
                                          </p>
                                        </div>
                                      </div>
                                    )}

                                    {/* Afternoon Slot */}
                                    {dayItem.afternoon && (
                                      <div className="flex items-start gap-2.5 group/slot">
                                        <button
                                          onClick={() => toggleActivity(itin.id, dayIdx, 'afternoon')}
                                          className="mt-0.5 shrink-0 transition-all focus:outline-none"
                                        >
                                          {isActivityChecked(itin.id, dayIdx, 'afternoon') ? (
                                            <CheckSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" />
                                          ) : (
                                            <Square className="w-4 h-4 text-gray-500 hover:text-white" />
                                          )}
                                        </button>
                                        <div className="min-w-0 flex-1">
                                          <span className={`text-[9px] font-bold uppercase tracking-wider block transition-colors ${isActivityChecked(itin.id, dayIdx, 'afternoon') ? 'text-gray-600 line-through' : 'text-purple-400'}`}>Afternoon</span>
                                          <p className={`mt-0.5 leading-relaxed transition-all ${isActivityChecked(itin.id, dayIdx, 'afternoon') ? 'text-gray-500 line-through opacity-60' : 'text-gray-300'}`}>
                                            {dayItem.afternoon}
                                          </p>
                                        </div>
                                      </div>
                                    )}

                                    {/* Evening Slot */}
                                    {dayItem.evening && (
                                      <div className="flex items-start gap-2.5 group/slot">
                                        <button
                                          onClick={() => toggleActivity(itin.id, dayIdx, 'evening')}
                                          className="mt-0.5 shrink-0 transition-all focus:outline-none"
                                        >
                                          {isActivityChecked(itin.id, dayIdx, 'evening') ? (
                                            <CheckSquare className="w-4 h-4 text-emerald-400 fill-emerald-400/10" />
                                          ) : (
                                            <Square className="w-4 h-4 text-gray-500 hover:text-white" />
                                          )}
                                        </button>
                                        <div className="min-w-0 flex-1">
                                          <span className={`text-[9px] font-bold uppercase tracking-wider block transition-colors ${isActivityChecked(itin.id, dayIdx, 'evening') ? 'text-gray-600 line-through' : 'text-cyan-400'}`}>Evening</span>
                                          <p className={`mt-0.5 leading-relaxed transition-all ${isActivityChecked(itin.id, dayIdx, 'evening') ? 'text-gray-500 line-through opacity-60' : 'text-gray-300'}`}>
                                            {dayItem.evening}
                                          </p>
                                        </div>
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Hotel Recommendation */}
                          {itin.hotel && (
                            <div className="glass-panel rounded-2xl border border-white/5 p-4 flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-indigo-950/20 to-darkBg/60">
                              <img 
                                src={itin.hotel.image} 
                                alt={itin.hotel.name}
                                className="w-full sm:w-20 h-20 rounded-xl object-cover border border-white/10 shrink-0"
                              />
                              <div className="flex-1 text-center sm:text-left min-w-0 space-y-1">
                                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                                  <span className="text-[8px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-500/20 px-2 py-0.5 rounded flex items-center gap-1">
                                    <Hotel className="w-2.5 h-2.5" /> Booked Lodging Match
                                  </span>
                                  <div className="flex gap-0.5">
                                    {[...Array(itin.hotel.stars || 5)].map((_, i) => (
                                      <Star key={i} className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                                    ))}
                                  </div>
                                </div>
                                <h5 className="text-xs font-bold text-white truncate font-sans">{itin.hotel.name}</h5>
                                <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">{itin.hotel.desc}</p>
                              </div>
                              <div className="text-center sm:text-right pl-0 sm:pl-4 border-t sm:border-t-0 sm:border-l border-white/5 pt-3 sm:pt-0 shrink-0">
                                <span className="text-[9px] text-gray-500 uppercase block font-sans">Est. Rate</span>
                                <span className="text-xs font-black text-white block mt-0.5">{itin.hotel.price}</span>
                                <button 
                                  onClick={() => setActiveTab('hotels')}
                                  className="mt-2 text-[10px] font-bold text-indigo-400 hover:text-white flex items-center gap-1 transition-colors mx-auto sm:ml-auto"
                                >
                                  Book Suite <ArrowRight className="w-2.5 h-2.5" />
                                </button>
                              </div>
                            </div>
                          )}

                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section 1: Destinations */}
          {savedDestinations.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 font-sans">
                <Compass className="w-4 h-4 text-indigo-400" /> Dream Escapes ({savedDestinations.length})
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedDestinations.map((dest) => (
                  <div 
                    key={dest.id} 
                    className="glass-panel rounded-2xl border border-white/5 overflow-hidden group hover:border-white/10 hover:shadow-xl transition-all duration-300"
                  >
                    <div className="h-40 relative overflow-hidden">
                      <img src={dest.image} alt={dest.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-108" />
                      <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/10 to-transparent" />
                      <button 
                        onClick={() => toggleFavorite(dest.id)}
                        className="absolute top-3 right-3 p-1.5 rounded-lg bg-black/40 backdrop-blur-md border border-white/10 text-rose-500 hover:text-rose-400 hover:bg-rose-500/10 transition-all duration-200"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                      <div className="absolute bottom-3 left-4">
                        <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-wider">{dest.tag}</span>
                        <h4 className="text-base font-bold text-white font-sans">{dest.name}</h4>
                      </div>
                    </div>
                    <div className="p-4 space-y-4">
                      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{dest.description}</p>
                      
                      <div className="flex items-center justify-between border-t border-white/5 pt-3.5">
                        <div>
                          <span className="text-[10px] text-gray-500 uppercase block font-sans">Est. Cost</span>
                          <span className="text-sm font-bold text-white">{dest.cost}</span>
                        </div>
                        <button 
                          onClick={() => handleQuickPlan(dest.name)}
                          className="py-1.5 px-3 rounded-lg text-[10px] font-bold text-white bg-indigo-500 hover:bg-indigo-600 flex items-center gap-1 transition-all"
                        >
                          <Sparkles className="w-3 h-3 text-cyan-300 animate-pulse" /> Plan with AI
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 2: Flights */}
          {savedFlights.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 font-sans">
                <Plane className="w-4 h-4 text-indigo-400" /> Flight Deals Watched ({savedFlights.length})
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {savedFlights.map((flight) => (
                  <div key={flight.id} className="glass-panel rounded-2xl border border-white/5 p-4 flex items-center justify-between gap-4 bg-[#0a0e19]/40 hover:border-white/10 transition-all duration-300">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-indigo-500/10 rounded-xl flex items-center justify-center font-bold text-xs text-indigo-400 font-sans border border-indigo-500/20">{flight.logo}</div>
                      <div>
                        <h4 className="text-xs font-bold text-white font-sans">{flight.airline}</h4>
                        <span className="text-[10px] text-gray-400">{flight.from} → {flight.to} ({flight.type})</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-[10px] text-gray-500 block font-sans">Locked Price</span>
                        <span className="text-sm font-black text-white">${flight.price}</span>
                      </div>
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => toggleFavorite(flight.id)}
                          className="p-2 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button 
                          onClick={() => setActiveTab('flights')}
                          className="py-1.5 px-3 rounded-lg text-[10px] font-bold text-white bg-indigo-500 hover:bg-indigo-600 transition-all"
                        >
                          Book
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Section 3: Hotels */}
          {savedHotels.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 font-sans">
                <Hotel className="w-4 h-4 text-indigo-400" /> Selected Lodgings & Resorts ({savedHotels.length})
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedHotels.map((hotel) => (
                  <div key={hotel.id} className="glass-panel rounded-2xl border border-white/5 p-4 flex gap-4 items-center bg-[#0a0e19]/40 hover:border-white/10 transition-all duration-300">
                    <img src={hotel.image} alt={hotel.name} className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0" />
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-white font-sans truncate">{hotel.name}</h4>
                      <p className="text-[10px] text-gray-400 flex items-center gap-1 mt-1 font-sans">
                        <MapPin className="w-3 h-3 text-indigo-400 font-sans" /> {hotel.location}
                      </p>
                      <div className="flex items-center gap-1 mt-1.5">
                        <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                        <span className="text-[10px] font-bold text-white font-sans">{hotel.rating}</span>
                      </div>
                    </div>

                    <div className="text-right pl-3 border-l border-white/5">
                      <span className="text-[9px] text-gray-500 block font-sans">Nightly rate</span>
                      <span className="text-sm font-black text-white">${hotel.price}</span>
                      <div className="flex gap-1 mt-2 justify-end">
                        <button 
                          onClick={() => toggleFavorite(hotel.id)}
                          className="p-1.5 rounded-lg bg-white/5 border border-white/5 text-gray-400 hover:text-rose-500 hover:bg-rose-500/10 transition-all"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                        <button 
                          onClick={() => setActiveTab('hotels')}
                          className="p-1.5 rounded-lg bg-indigo-500 text-white hover:bg-indigo-600 transition-colors"
                        >
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
