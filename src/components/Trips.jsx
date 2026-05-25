import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  MapPin, 
  Users, 
  Briefcase, 
  CheckSquare, 
  Plus, 
  Plane, 
  Hotel,
  Sun,
  ChevronRight,
  TrendingUp,
  AlertCircle,
  Search
} from 'lucide-react';
import { activeTrips } from '../data/mockData';

export default function Trips({ setActiveTab, searchQuery }) {
  const [filter, setFilter] = useState('upcoming'); // upcoming, past
  
  // Custom mock past trips for richness
  const pastTrips = [
    {
      id: 'trip-past-1',
      destination: 'Santorini, Greece',
      dates: 'Jun 14 - Jun 18, 2025',
      progress: 100,
      status: 'Completed',
      color: 'from-purple-500 to-rose-500',
      avatar: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=100&auto=format&fit=crop',
      coTravelers: 1,
      itemsPlanned: 18,
      flightsBooked: true,
      hotelBooked: true,
      weatherAlert: 'Sunny • 28°C'
    },
    {
      id: 'trip-past-2',
      destination: 'Amalfi Coast, Italy',
      dates: 'Sep 02 - Sep 08, 2024',
      progress: 100,
      status: 'Completed',
      color: 'from-amber-400 to-orange-500',
      avatar: 'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?q=80&w=100&auto=format&fit=crop',
      coTravelers: 3,
      itemsPlanned: 24,
      flightsBooked: true,
      hotelBooked: true,
      weatherAlert: 'Clear Sky • 25°C'
    }
  ];

  const currentList = filter === 'upcoming' ? activeTrips : pastTrips;

  // Filter list based on top search bar search query
  const filteredTrips = useMemo(() => {
    if (!searchQuery) return currentList;
    return currentList.filter(t => 
      t.destination.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.status.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [currentList, searchQuery]);

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header & Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" /> Your Planned Journeys
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Manage reservations, review packing guidelines, and access AI-generated visual agendas.
          </p>
        </div>

        {/* Action button & Tabs */}
        <div className="flex items-center gap-3">
          {/* Toggles */}
          <div className="flex items-center p-1 rounded-xl bg-white/5 border border-white/5">
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filter === 'upcoming' 
                  ? 'bg-indigo-500 text-white shadow' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition-all ${
                filter === 'past' 
                  ? 'bg-indigo-500 text-white shadow' 
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Past
            </button>
          </div>

          <button 
            onClick={() => setActiveTab('ai-planner')}
            className="p-2 sm:px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 flex items-center gap-1.5 shadow-[0_4px_10px_rgba(99,102,241,0.2)]"
          >
            <Plus className="w-4 h-4" /> <span className="hidden sm:inline">New Plan</span>
          </button>
        </div>
      </div>

      {/* Empty State */}
      {filteredTrips.length === 0 && (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white/5 space-y-4 max-w-md mx-auto mt-8">
          <AlertCircle className="w-12 h-12 text-indigo-400 mx-auto opacity-50" />
          <h3 className="text-lg font-bold text-white">No Trips Found</h3>
          <p className="text-xs text-gray-400 leading-relaxed font-sans">
            No matching itineraries were discovered for "{searchQuery}". Create a brand new travel schedule using our AI Planner!
          </p>
          <button 
            onClick={() => setActiveTab('ai-planner')}
            className="mx-auto py-2 px-4 bg-indigo-500 text-white rounded-xl text-xs font-bold"
          >
            Launch AI Planner
          </button>
        </div>
      )}

      {/* Trips list */}
      <div className="space-y-5">
        {filteredTrips.map((trip) => (
          <div 
            key={trip.id}
            className="glass-panel rounded-3xl border border-white/5 p-6 hover:border-white/10 transition-all duration-350 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-bl-full blur-2xl group-hover:scale-110 transition-transform duration-500" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center relative z-10">
              
              {/* Col 1: Photo & Destination header (Takes 4 cols) */}
              <div className="lg:col-span-4 flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl overflow-hidden relative border border-white/10 shrink-0">
                  <img 
                    src={trip.avatar} 
                    alt={trip.destination} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/10" />
                </div>
                <div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 border border-white/5 text-indigo-300`}>
                    {trip.status}
                  </span>
                  <h3 className="text-xl font-bold text-white font-sans mt-2">{trip.destination}</h3>
                  <p className="text-xs text-gray-400 mt-1 font-sans flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-gray-500" /> {trip.dates}
                  </p>
                </div>
              </div>

              {/* Col 2: Progress Indicator (Takes 3 cols) */}
              <div className="lg:col-span-3 space-y-2">
                <div className="flex justify-between items-center text-xs font-sans">
                  <span className="text-gray-400">Preparation & Tickets</span>
                  <span className="font-semibold text-white">{trip.progress}%</span>
                </div>
                <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-700" 
                    style={{ width: `${trip.progress}%` }}
                  />
                </div>
                <p className="text-[10px] text-gray-400 font-sans">
                  {trip.itemsPlanned} checkpoints completed.
                </p>
              </div>

              {/* Col 3: Status details (Takes 3 cols) */}
              <div className="lg:col-span-3 grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 block uppercase">Arrangement</span>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                    <Plane className={`w-3.5 h-3.5 ${trip.flightsBooked ? 'text-emerald-400' : 'text-gray-500'}`} />
                    <span>Flight: {trip.flightsBooked ? 'Booked' : 'Missing'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300 font-medium mt-1">
                    <Hotel className={`w-3.5 h-3.5 ${trip.hotelBooked ? 'text-emerald-400' : 'text-gray-500'}`} />
                    <span>Hotel: {trip.hotelBooked ? 'Booked' : 'Missing'}</span>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[10px] text-gray-500 block uppercase">Details</span>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300 font-medium">
                    <Users className="w-3.5 h-3.5 text-indigo-400" />
                    <span>{trip.coTravelers > 0 ? `${trip.coTravelers} Co-Travelers` : 'Solo Traveler'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-300 font-medium mt-1">
                    <Sun className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                    <span>{trip.weatherAlert}</span>
                  </div>
                </div>
              </div>

              {/* Col 4: Action button (Takes 2 cols) */}
              <div className="lg:col-span-2 text-right">
                {trip.progress < 100 ? (
                  <button 
                    onClick={() => setActiveTab('ai-planner')}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/10 transition-all duration-300 flex items-center justify-center gap-1.5"
                  >
                    Complete Plan <ChevronRight className="w-4 h-4 text-indigo-400" />
                  </button>
                ) : (
                  <button 
                    onClick={() => setActiveTab('explore')}
                    className="w-full py-2.5 px-4 rounded-xl text-xs font-bold text-white bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 flex items-center justify-center gap-1.5"
                  >
                    Plan Another <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </div>

            {/* Checklists expandable snippet */}
            {trip.progress < 100 && (
              <div className="mt-5 pt-4 border-t border-white/5 grid grid-cols-1 sm:grid-cols-4 gap-3">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-xs font-sans text-emerald-400">
                  <CheckSquare className="w-4 h-4 shrink-0 text-emerald-400" /> Flights Secured
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-white/5 text-xs font-sans text-emerald-400">
                  <CheckSquare className="w-4 h-4 shrink-0 text-emerald-400" /> Transit Visa Ready
                </div>
                <div className={`flex items-center gap-2 p-2 rounded-lg text-xs font-sans ${trip.hotelBooked ? 'bg-white/5 text-emerald-400' : 'bg-amber-500/5 text-amber-300 border border-amber-500/10'}`}>
                  <CheckSquare className={`w-4 h-4 shrink-0 ${trip.hotelBooked ? 'text-emerald-400' : 'text-amber-400'}`} /> {trip.hotelBooked ? 'Luxury Villa Booked' : 'Hotel Unreserved'}
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-amber-500/5 text-xs font-sans text-amber-300 border border-amber-500/10">
                  <CheckSquare className="w-4 h-4 shrink-0 text-amber-400" /> Custom Packing Check
                </div>
              </div>
            )}
            
          </div>
        ))}
      </div>
    </div>
  );
}
