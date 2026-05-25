import React, { useState, useMemo } from 'react';
import { 
  Star, 
  Clock, 
  Compass, 
  Sparkles, 
  Heart,
  Plane,
  Hotel,
  Filter,
  Search
} from 'lucide-react';
import { destinations } from '../data/mockData';

const categories = ['All', 'Adventure', 'Cultural', 'Relaxation', 'Culinary'];

export default function Explore({ setActiveTab, toggleFavorite, favorites, searchQuery, setPlannerDestination }) {
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter destinations based on search query and selected category chip
  const filteredDestinations = useMemo(() => {
    return destinations.filter((dest) => {
      const matchesSearch = searchQuery
        ? dest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dest.tag.toLowerCase().includes(searchQuery.toLowerCase()) ||
          dest.description.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      
      const matchesCategory = selectedCategory === 'All' 
        ? true 
        : dest.vibe === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const handleQuickPlan = (destName) => {
    if (setPlannerDestination) {
      setPlannerDestination(destName);
    }
    setActiveTab('ai-planner');
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Compass className="w-6 h-6 text-indigo-400" /> Explore Trending Escapes
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            AI sifts daily reviews, flight changes, and social trends to recommend boutique getaways.
          </p>
        </div>

        {/* Categories Chips */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-1.5 text-xs font-semibold rounded-full border transition-all duration-300 ${
                selectedCategory === category 
                  ? 'bg-indigo-500 text-white border-indigo-500 shadow-[0_0_12px_rgba(99,102,241,0.25)]' 
                  : 'bg-white/5 text-gray-400 border-white/5 hover:text-white hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Empty State */}
      {filteredDestinations.length === 0 && (
        <div className="glass-panel rounded-3xl p-12 text-center border border-white/5 space-y-4 max-w-md mx-auto mt-8">
          <Search className="w-12 h-12 text-indigo-400 mx-auto opacity-50" />
          <h3 className="text-lg font-bold text-white">No Escapes Found</h3>
          <p className="text-xs text-gray-400 leading-relaxed">
            We couldn't find destinations matching "{searchQuery}" under "{selectedCategory}". Try updating your search keywords!
          </p>
        </div>
      )}

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((dest) => {
          const isFav = favorites.includes(dest.id);
          return (
            <div 
              key={dest.id}
              className="glass-panel rounded-3xl border border-white/5 overflow-hidden group hover:border-white/10 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_12px_30px_rgba(0,0,0,0.4)] flex flex-col h-full"
            >
              {/* Photo section */}
              <div className="h-52 relative overflow-hidden">
                <img 
                  src={dest.image} 
                  alt={dest.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Visual dark-gradients overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-darkBg via-darkBg/10 to-transparent" />
                
                {/* Rating Badge */}
                <div className="absolute top-4 left-4 flex items-center gap-1 px-2.5 py-1 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span className="text-xs font-bold text-white font-sans">{dest.rating}</span>
                  <span className="text-[10px] text-gray-400 font-sans">({dest.reviews})</span>
                </div>

                {/* Favorite Toggle button */}
                <button 
                  onClick={() => toggleFavorite(dest.id)}
                  className="absolute top-4 right-4 p-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 text-gray-300 hover:text-rose-500 hover:scale-110 transition-all duration-300"
                >
                  <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                {/* Weather widget */}
                <span className="absolute bottom-4 right-4 text-[10px] font-bold px-2.5 py-1 bg-white/5 border border-white/10 backdrop-blur-md rounded-lg text-white font-sans">
                  {dest.weather}
                </span>

                {/* Bottom title text overlay */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-[9px] font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded">
                    {dest.vibe}
                  </span>
                  <h3 className="text-xl font-bold text-white font-sans mt-2">{dest.name}</h3>
                </div>
              </div>

              {/* Card info section */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div className="space-y-3">
                  <p className="text-xs text-gray-400 leading-relaxed">
                    {dest.description}
                  </p>

                  {/* Highlights checklist */}
                  <div className="pt-2">
                    <div className="text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-2">Activities Included</div>
                    <div className="flex flex-wrap gap-1.5">
                      {dest.activities.slice(0, 3).map((act, idx) => (
                        <span 
                          key={idx} 
                          className="text-[9.5px] font-medium text-gray-300 bg-white/5 border border-white/5 rounded-md px-2 py-0.5"
                        >
                          {act}
                        </span>
                      ))}
                      {dest.activities.length > 3 && (
                        <span className="text-[9.5px] font-bold text-indigo-400 bg-indigo-500/10 rounded-md px-2 py-0.5">
                          +{dest.activities.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                  {/* Budget */}
                  <div>
                    <span className="text-[10px] text-gray-500 block uppercase">Estimated Spend</span>
                    <span className="text-lg font-black text-white">{dest.cost}</span>
                  </div>

                  {/* Timeframe */}
                  <div className="text-right">
                    <span className="text-[10px] text-gray-500 block uppercase">Rec. Stay</span>
                    <span className="text-xs font-bold text-gray-300 flex items-center justify-end gap-1.5 mt-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-400" /> {dest.days}
                    </span>
                  </div>
                </div>

                {/* Call to Actions */}
                <div className="mt-4 pt-4 border-t border-white/5 grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => handleQuickPlan(dest.name)}
                    className="w-full py-2 px-3 text-[11px] font-bold text-white bg-indigo-500 hover:bg-indigo-600 rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 shadow-md shadow-indigo-500/10"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" /> Plan with AI
                  </button>
                  <button 
                    onClick={() => setActiveTab('flights')}
                    className="w-full py-2 px-3 text-[11px] font-semibold text-gray-300 hover:text-white bg-white/5 hover:bg-white/10 rounded-xl transition-all duration-300 border border-white/5 flex items-center justify-center gap-1"
                  >
                    <Plane className="w-3.5 h-3.5 text-indigo-400" /> Book Flights
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
