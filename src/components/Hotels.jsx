import React, { useState, useEffect } from 'react';
import { 
  Hotel, 
  Star, 
  MapPin, 
  Calendar, 
  Users, 
  Sparkles, 
  Heart,
  CheckCircle,
  X,
  Check,
  Search,
  SlidersHorizontal
} from 'lucide-react';
import { hotels } from '../data/mockData';

export default function Hotels({ searchQuery, toggleFavorite, favorites }) {
  const [destination, setDestination] = useState('');
  const [guestsCount, setGuestsCount] = useState(2);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedHotel, setSelectedHotel] = useState(null);

  // Loader state
  const [searching, setSearching] = useState(false);
  const [activeHotels, setActiveHotels] = useState(hotels);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      // Filter list
      const matches = hotels.filter(h => 
        h.location.toLowerCase().includes(destination.toLowerCase()) ||
        h.name.toLowerCase().includes(destination.toLowerCase())
      );
      setActiveHotels(matches.length > 0 ? matches : hotels);
    }, 1200);
  };

  const handleBook = (hotel) => {
    setSelectedHotel(hotel);
    setBookingSuccess(true);
  };

  const closeBookingModal = () => {
    setBookingSuccess(false);
    setSelectedHotel(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Hotel className="w-6 h-6 text-indigo-400" /> Premium Lodges & Retreats
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-sans">
          Bespoke AI room negotiations, real-time vacancies, and local dining and safety metrics.
        </p>
      </div>

      {/* Query Console form */}
      <form 
        onSubmit={handleSearchSubmit}
        className="glass-panel rounded-3xl border border-white/5 p-5 bg-gradient-to-br from-indigo-950/20 via-[#0a0f1d]/50 to-darkBg"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Destination */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Where to?</label>
            <input 
              type="text" 
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
              placeholder="e.g. Dubai, Singapore, Paris, Tokyo"
            />
          </div>

          {/* Dates */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Stay Dates</label>
            <div className="relative">
              <input 
                type="text" 
                defaultValue="Oct 13 - Oct 17, 2026"
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 bottom-2.5" />
            </div>
          </div>

          {/* Guests */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Guests</label>
            <div className="relative">
              <select 
                value={guestsCount}
                onChange={(e) => setGuestsCount(parseInt(e.target.value))}
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
              >
                <option value={1} className="bg-[#0b1528] text-white">1 Guest</option>
                <option value={2} className="bg-[#0b1528] text-white">2 Guests</option>
                <option value={4} className="bg-[#0b1528] text-white">4 Guests (Family)</option>
              </select>
              <Users className="w-4 h-4 text-gray-400 absolute right-3 bottom-2.5 pointer-events-none" />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full mt-4 py-3 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.25)] flex items-center justify-center gap-1.5"
        >
          <Search className="w-4 h-4" /> Scout Suite Vacancies
        </button>
      </form>

      {/* Filters indicator */}
      <div className="flex items-center justify-between text-xs font-sans text-indigo-300">
        <span>Trending: <span className="text-cyan-300 font-bold">Ultra-Luxury Suites</span> are seeing 15% booking surges this autumn.</span>
        <div className="flex items-center gap-1.5 text-gray-400 hover:text-white cursor-pointer transition-colors">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
        </div>
      </div>

      {/* Loading Skeletons */}
      {searching && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="glass-panel rounded-3xl border border-white/5 h-96 shimmer-skeleton" />
          ))}
        </div>
      )}

      {/* Hotel Cards grid with Touch Swipe/Snap scroll support */}
      {!searching && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 snap-x snap-mandatory overflow-x-auto md:overflow-x-visible pb-4">
          {activeHotels.map((hotel) => {
            const isFav = favorites.includes(hotel.id);
            return (
              <div 
                key={hotel.id}
                className="glass-panel rounded-3xl border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300 flex flex-col hover-lift snap-start shrink-0 w-full sm:w-auto"
              >
                {/* Photo section */}
                <div className="h-48 relative overflow-hidden shrink-0">
                  <img 
                    src={hotel.image} 
                    alt={hotel.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/10 to-transparent pointer-events-none" />

                  {/* Rating Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs font-bold text-white font-sans">{hotel.rating}</span>
                    <span className="text-[9.5px] text-gray-400 font-sans">({hotel.reviews})</span>
                  </div>

                  {/* Favorite Toggle button */}
                  <button 
                    onClick={() => toggleFavorite(hotel.id)}
                    className="absolute top-4 right-4 p-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-gray-300 hover:text-rose-500 hover:scale-110 transition-all duration-300"
                  >
                    <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                  </button>

                  <div className="absolute bottom-4 left-4">
                    <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest bg-indigo-950/40 border border-indigo-500/20 px-2.5 py-0.5 rounded">
                      {hotel.tag}
                    </span>
                    <h3 className="text-lg font-bold text-white font-sans mt-2">{hotel.name}</h3>
                  </div>
                </div>

                {/* Info & booking details */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-1.5 text-xs text-gray-400 font-sans">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400" /> {hotel.location}
                    </div>
                    
                    <p className="text-xs text-gray-400 leading-relaxed min-h-[40px]">
                      {hotel.description}
                    </p>

                    {/* Amenities list */}
                    <div className="pt-1">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Amenities Included</div>
                      <div className="flex flex-wrap gap-1.5">
                        {hotel.amenities.map((amenity, idx) => (
                          <span 
                            key={idx} 
                            className="text-[9.5px] font-medium text-gray-300 bg-white/5 border border-white/5 rounded px-2.5 py-0.5 flex items-center gap-1"
                          >
                            <Check className="w-2.5 h-2.5 text-indigo-400" /> {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase">Nightly rate</span>
                      <span className="text-lg font-black text-white">${hotel.price} <span className="text-[10px] text-gray-400 font-normal">/ night</span></span>
                    </div>

                    <button 
                      onClick={() => handleBook(hotel)}
                      className="py-2 px-5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-md shadow-indigo-500/10"
                    >
                      Book Suite
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Booking Success Modal Dialog */}
      {bookingSuccess && selectedHotel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div 
            className="fixed inset-0" 
            onClick={closeBookingModal}
          />
          
          <div className="glass-panel-heavy rounded-3xl border border-white/10 p-6 max-w-sm w-full text-center relative z-10 shadow-2xl animate-in zoom-in-95 duration-250">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce mb-3" />
            
            <h3 className="text-xl font-bold text-white font-sans">Suite Reserved!</h3>
            <p className="text-xs text-gray-400 leading-relaxed mt-2 font-sans">
              Your suite reservation at <span className="text-white font-semibold">{selectedHotel.name}</span> is confirmed. Pre-stay check-in triggers 24 hours prior.
            </p>
            
            <div className="mt-4 p-3 bg-white/5 border border-white/5 rounded-xl text-left text-xs font-sans space-y-1.5">
              <div className="flex justify-between"><span className="text-gray-400">Retreat:</span> <span className="text-white font-semibold truncate max-w-[150px]">{selectedHotel.name}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Amenities:</span> <span className="text-indigo-300 font-semibold">{selectedHotel.amenities[0]}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Guests booked:</span> <span className="text-white font-semibold">{guestsCount} Adult(s)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Total charge:</span> <span className="text-emerald-400 font-bold">${selectedHotel.price} / night</span></div>
            </div>

            <button 
              onClick={closeBookingModal}
              className="mt-6 w-full py-2.5 px-4 text-xs font-bold text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-all"
            >
              Return to dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
