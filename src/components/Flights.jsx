import React, { useState, useEffect } from 'react';
import { 
  Plane, 
  Search, 
  Calendar, 
  ArrowLeftRight, 
  Sparkles, 
  Heart,
  TrendingUp,
  CheckCircle,
  X,
  SlidersHorizontal,
  ChevronDown,
  Users,
  Compass,
  AlertTriangle
} from 'lucide-react';
import { flights } from '../data/mockData';

export default function Flights({ searchQuery, toggleFavorite, favorites }) {
  const [fromAirport, setFromAirport] = useState('JFK (New York)');
  const [toAirport, setToAirport] = useState('Tokyo (HND)');
  const [travelersCount, setTravelersCount] = useState(1);
  const [seatClass, setSeatClass] = useState('Economy');
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedFlight, setSelectedFlight] = useState(null);
  
  // Search state & loaders
  const [searching, setSearching] = useState(false);
  const [activeFlights, setActiveFlights] = useState(flights);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearching(true);
    setTimeout(() => {
      setSearching(false);
      // Filter list based on target inputs
      const matches = flights.filter(f => 
        f.to.toLowerCase().includes(toAirport.toLowerCase().split(' ')[0])
      );
      setActiveFlights(matches.length > 0 ? matches : flights);
    }, 1200);
  };

  const handleBook = (flight) => {
    setSelectedFlight(flight);
    setBookingSuccess(true);
  };

  const closeBookingModal = () => {
    setBookingSuccess(false);
    setSelectedFlight(null);
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white flex items-center gap-2">
          <Plane className="w-6 h-6 text-indigo-400" /> Smart Flight Deal Engine
        </h2>
        <p className="text-xs text-gray-400 mt-1 font-sans">
          Real-time price forecasting, eco-offsets tracking, and AI-assisted seating recommendations.
        </p>
      </div>

      {/* Futuristic search console */}
      <form 
        onSubmit={handleSearchSubmit}
        className="glass-panel rounded-3xl border border-white/5 p-6 bg-gradient-to-br from-[#0e1424]/80 via-[#060a14]/60 to-darkBg space-y-4"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* From */}
          <div className="relative">
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">From</label>
            <input 
              type="text" 
              value={fromAirport}
              onChange={(e) => setFromAirport(e.target.value)}
              className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
              placeholder="e.g. JFK, LAX"
            />
            <button type="button" className="absolute right-2.5 bottom-2.5 text-gray-400 hover:text-white">
              <ArrowLeftRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* To */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">To</label>
            <input 
              type="text" 
              value={toAirport}
              onChange={(e) => setToAirport(e.target.value)}
              className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
              placeholder="e.g. Tokyo (HND), KEF"
            />
          </div>

          {/* Departure Date */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Departure Date</label>
            <div className="relative">
              <input 
                type="text" 
                defaultValue="2026-10-12"
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
              />
              <Calendar className="w-4 h-4 text-gray-400 absolute right-3 bottom-2.5" />
            </div>
          </div>

          {/* Travelers Selector */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Travelers</label>
            <div className="relative">
              <select 
                value={travelersCount}
                onChange={(e) => setTravelersCount(parseInt(e.target.value))}
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
              >
                <option value={1} className="bg-[#0b1528] text-white">1 Adult</option>
                <option value={2} className="bg-[#0b1528] text-white">2 Adults</option>
                <option value={4} className="bg-[#0b1528] text-white">4 Adults</option>
              </select>
              <Users className="w-4 h-4 text-gray-400 absolute right-3 bottom-2.5 pointer-events-none" />
            </div>
          </div>

          {/* Seat Class */}
          <div>
            <label className="text-[10px] font-bold text-gray-400 block uppercase mb-1.5 font-sans tracking-wider">Class</label>
            <select 
              value={seatClass}
              onChange={(e) => setSeatClass(e.target.value)}
              className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
            >
              <option value="Economy" className="bg-[#0b1528] text-white">Economy Smart</option>
              <option value="Business" className="bg-[#0b1528] text-white">Business Premium</option>
              <option value="First Class" className="bg-[#0b1528] text-white">First Class Elite</option>
            </select>
          </div>
        </div>

        <button 
          type="submit"
          className="w-full py-3 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 via-indigo-600 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.25)] flex items-center justify-center gap-1.5"
        >
          <Search className="w-4 h-4" /> Search Flight Options
        </button>
      </form>

      {/* Pricing trend alert */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-sans text-indigo-300">
        <div className="flex items-center gap-2">
          <TrendingUp className="w-4 h-4 text-emerald-400" />
          <span>Price Forecast: <span className="text-emerald-400 font-bold">Good time to buy!</span> (Rates projected to increase in 3 days)</span>
        </div>
        <div className="flex items-center gap-1.5 text-gray-400 hover:text-white cursor-pointer transition-colors">
          <SlidersHorizontal className="w-3.5 h-3.5" /> Filters
        </div>
      </div>

      {/* Loading Skeletons */}
      {searching && (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="glass-panel rounded-3xl border border-white/5 p-6 h-36 shimmer-skeleton flex flex-col justify-between" />
          ))}
        </div>
      )}

      {/* Flight Cards list */}
      {!searching && (
        <div className="space-y-4">
          {activeFlights.map((flight) => {
            const isFav = favorites.includes(flight.id);
            return (
              <div 
                key={flight.id}
                className="glass-panel rounded-3xl border border-white/5 p-5 hover:border-white/10 transition-all duration-300 relative overflow-hidden group hover-lift"
              >
                {/* Floating seat alert */}
                <div className="absolute top-0 right-0 py-1 px-3 bg-amber-500/10 border-bl border-white/5 text-[9px] font-bold text-amber-400 uppercase tracking-widest flex items-center gap-1 font-sans rounded-bl-xl">
                  <AlertTriangle className="w-3 h-3" /> Only 2 seats left!
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                  
                  {/* Airline details (3 cols) */}
                  <div className="md:col-span-3 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 font-bold font-sans text-sm flex items-center justify-center shrink-0">
                      {flight.logo}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-sans">{flight.airline}</h4>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider">{seatClass}</span>
                        <span className="text-gray-600">•</span>
                        <span className="text-[10px] text-gray-400 font-semibold">★ {flight.score} rating</span>
                      </div>
                    </div>
                  </div>

                  {/* Route & Times & SVG Curved paths (4 cols) */}
                  <div className="md:col-span-4 flex items-center justify-between gap-4">
                    {/* Takeoff */}
                    <div className="text-left">
                      <h5 className="text-sm font-bold text-white font-sans">{flight.departureTime}</h5>
                      <span className="text-xs text-gray-400 font-semibold">{flight.from}</span>
                    </div>

                    {/* SVG Flight Path Indicator */}
                    <div className="flex-1 flex flex-col items-center relative min-w-[100px]">
                      <span className="text-[9px] text-gray-500 font-sans block mb-1">{flight.duration}</span>
                      <div className="w-full h-8 relative">
                        <svg className="absolute inset-0 w-full h-full text-indigo-500/30 overflow-visible" viewBox="0 0 100 30">
                          {/* Curved flight path */}
                          <path 
                            d="M 5,25 Q 50,5 95,25" 
                            fill="none" 
                            stroke="currentColor" 
                            strokeWidth="1.5" 
                            strokeDasharray="4,4"
                          />
                          {/* Glowing pulsing point */}
                          <circle cx="50" cy="15" r="2.5" fill="#a855f7" className="animate-ping" />
                        </svg>
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[8px] p-0.5 bg-indigo-500 rounded-full border border-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.6)]">
                          <Plane className="w-2.5 h-2.5 text-white" />
                        </div>
                      </div>
                      <span className="text-[9px] text-gray-400 font-bold block mt-1.5">{flight.type}</span>
                    </div>

                    {/* Landing */}
                    <div className="text-right">
                      <h5 className="text-sm font-bold text-white font-sans">{flight.arrivalTime}</h5>
                      <span className="text-xs text-gray-400 font-semibold">{flight.to}</span>
                    </div>
                  </div>

                  {/* Carbon offset (2 cols) */}
                  <div className="md:col-span-2 flex flex-col md:items-center text-left md:text-center gap-1 border-l border-white/5 md:pl-4">
                    <span className="text-[10px] text-gray-500 uppercase font-sans">Smart Index</span>
                    <span className="text-xs font-bold text-indigo-300">Eco Smart</span>
                    <span className="text-[10px] text-emerald-400 font-bold font-sans">
                      {flight.emissions} Co2
                    </span>
                  </div>

                  {/* Pricing & checkout actions (3 cols) */}
                  <div className="md:col-span-3 flex items-center justify-between md:justify-end gap-4 border-l border-white/5 pl-0 md:pl-5">
                    <div className="text-left md:text-right">
                      <span className="text-[10px] text-gray-500 uppercase block font-sans">Best Rate</span>
                      <span className="text-xl font-black text-white font-sans">${flight.price * travelersCount}</span>
                      {travelersCount > 1 && (
                        <span className="text-[9px] text-gray-400 font-sans block mt-0.5">(${flight.price} x {travelersCount})</span>
                      )}
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Favorites click */}
                      <button 
                        onClick={() => toggleFavorite(flight.id)}
                        className="p-2.5 rounded-xl bg-white/5 border border-white/5 text-gray-400 hover:text-rose-500 hover:scale-105 transition-all duration-300"
                      >
                        <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                      </button>

                      {/* Select click */}
                      <button 
                        onClick={() => handleBook(flight)}
                        className="py-2 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-md shadow-indigo-500/10"
                      >
                        Select
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Booking Checkout Modal Dialog */}
      {bookingSuccess && selectedFlight && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
          <div 
            className="fixed inset-0" 
            onClick={closeBookingModal}
          />
          
          <div className="glass-panel-heavy rounded-3xl border border-white/10 p-6 max-w-sm w-full text-center relative z-10 shadow-2xl animate-in zoom-in-95 duration-250">
            <CheckCircle className="w-12 h-12 text-emerald-400 mx-auto animate-bounce mb-3" />
            
            <h3 className="text-xl font-bold text-white font-sans">Flight Spot Locked!</h3>
            <p className="text-xs text-gray-400 leading-relaxed mt-2 font-sans">
              Your {selectedFlight.airline} ticket from <span className="text-white font-semibold">{selectedFlight.from}</span> to <span className="text-white font-semibold">{selectedFlight.to}</span> is locked under reservation record **T-AI7881**.
            </p>
            
            <div className="mt-4 p-3 bg-white/5 border border-white/5 rounded-xl text-left text-xs font-sans space-y-1.5">
              <div className="flex justify-between"><span className="text-gray-400">Class:</span> <span className="text-white font-semibold">{seatClass}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Travelers:</span> <span className="text-white font-semibold">{travelersCount} Adult(s)</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Departure:</span> <span className="text-white font-semibold">{selectedFlight.departureTime}</span></div>
              <div className="flex justify-between"><span className="text-gray-400">Cost charged:</span> <span className="text-emerald-400 font-bold">${selectedFlight.price * travelersCount}</span></div>
            </div>

            <button 
              onClick={closeBookingModal}
              className="mt-6 w-full py-2.5 px-4 text-xs font-bold text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-all"
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
