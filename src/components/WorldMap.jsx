import React, { useState } from 'react';
import { ComposableMap, Geographies, Geography, Marker } from 'react-simple-maps';
import { MapPin, Navigation } from 'lucide-react';

// Destinations details database matching the map targets using actual Geographic Coordinates [Longitude, Latitude]
export const mapDestinations = {
  japan: {
    id: 'japan',
    country: 'Japan 🇯🇵',
    city: 'Tokyo',
    budget: '$1,400',
    season: 'Autumn (Oct - Nov)',
    tags: ['Zen', 'Tech', 'Culinary'],
    score: 97,
    coordinates: [139.6917, 35.6762],
    desc: 'Bask in neon lights, grand temples, and world-renowned dining grids.'
  },
  switzerland: {
    id: 'switzerland',
    country: 'Switzerland 🇨🇭',
    city: 'Zermatt',
    budget: '$2,200',
    season: 'Winter (Dec - Feb)',
    tags: ['Alpine', 'Snow', 'Lakes'],
    score: 95,
    coordinates: [7.7491, 46.0207],
    desc: 'Unwind in snowy ski villages under the majestic visual slopes of the Matterhorn.'
  },
  uae: {
    id: 'uae',
    country: 'United Arab Emirates 🇦🇪',
    city: 'Dubai',
    budget: '$1,900',
    season: 'Winter (Nov - Mar)',
    tags: ['Luxury', 'Desert', 'Architecture'],
    score: 92,
    coordinates: [55.2708, 25.2048],
    desc: 'Marvel at towering skyscrapers, dune bashing, and high-fashion shopping malls.'
  },
  indonesia: {
    id: 'indonesia',
    country: 'Indonesia 🇮🇩',
    city: 'Bali',
    budget: '$850',
    season: 'Dry Season (Apr - Oct)',
    tags: ['Tropical', 'Retreat', 'Surfing'],
    score: 98,
    coordinates: [115.1889, -8.4095],
    desc: 'Recharge in lush rainforest villas, spiritual water temples, and sandy coastlines.'
  },
  iceland: {
    id: 'iceland',
    country: 'Iceland 🇮🇸',
    city: 'Reykjavik',
    budget: '$1,800',
    season: 'Winter (Nov - Mar)',
    tags: ['Auroras', 'Glaciers', 'Adventure'],
    score: 96,
    coordinates: [-21.8277, 64.1265],
    desc: 'Witness the dance of the Northern Lights, volcanic sands, and geysers.'
  }
};

const geoUrl = "https://unpkg.com/world-atlas@2.0.2/countries-110m.json";

export default function WorldMap({ selectedCountry, setSelectedCountry }) {
  const [hoveredCountry, setHoveredCountry] = useState(null);

  const handleCountryClick = (countryKey) => {
    setSelectedCountry(mapDestinations[countryKey]);
  };

  return (
    <div className="relative w-full h-[320px] sm:h-[400px] glass-panel rounded-3xl border border-white/5 overflow-hidden bg-gradient-to-b from-[#090d16] to-[#04060b]">
      
      {/* Grid Pattern Mesh overlay */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none" 
        style={{
          backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)',
          backgroundSize: '16px 16px'
        }}
      />

      {/* Composable Political Map */}
      <div className="w-full h-full flex items-center justify-center pointer-events-auto">
        <ComposableMap
          projectionConfig={{
            scale: 140,
            center: [15, 8] // Center standardly to show a gorgeous global span
          }}
          className="w-full h-full"
        >
          {/* Countries outlines */}
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill="rgba(30, 41, 59, 0.3)" // Translucent dark slate
                  stroke="rgba(255, 255, 255, 0.06)" // Thin glowing border outlines
                  strokeWidth={0.5}
                  style={{
                    default: { outline: 'none', transition: 'fill 0.3s ease' },
                    hover: { fill: "rgba(99, 102, 241, 0.12)", outline: 'none', cursor: 'default' },
                    pressed: { outline: 'none' }
                  }}
                />
              ))
            }
          </Geographies>

          {/* Interactive Geographic Locator Targets */}
          {Object.keys(mapDestinations).map((key) => {
            const dest = mapDestinations[key];
            const isSelected = selectedCountry?.id === dest.id;
            const isHovered = hoveredCountry === dest.id;

            return (
              <Marker key={dest.id} coordinates={dest.coordinates}>
                <g
                  className="cursor-pointer pointer-events-auto"
                  onMouseEnter={() => setHoveredCountry(dest.id)}
                  onMouseLeave={() => setHoveredCountry(null)}
                  onClick={() => handleCountryClick(key)}
                >
                  {/* Ping animation ripple */}
                  <circle
                    cx="0"
                    cy="0"
                    r={isSelected || isHovered ? "14" : "0"}
                    fill="rgba(6, 182, 212, 0.2)"
                    className={isSelected || isHovered ? "animate-pulse" : ""}
                  />
                  {/* Outer circle border */}
                  <circle
                    cx="0"
                    cy="0"
                    r="7.5"
                    fill="rgba(10, 15, 30, 0.85)"
                    stroke={isSelected ? "#8B5CF6" : isHovered ? "#06B6D4" : "rgba(255, 255, 255, 0.35)"}
                    strokeWidth="1.5"
                    className="transition-colors duration-300"
                  />
                  {/* Inner glowing dot */}
                  <circle
                    cx="0"
                    cy="0"
                    r="2.5"
                    fill={isSelected ? "#A78BFA" : "#22D3EE"}
                  />
                </g>
              </Marker>
            );
          })}
        </ComposableMap>
      </div>

      {/* Hover Floating Tooltip */}
      {hoveredCountry && (
        <div className="absolute top-4 right-4 px-3 py-1.5 rounded-xl glass-panel-heavy border border-white/10 text-white text-xs font-bold font-sans shadow-2xl z-30 animate-in fade-in duration-150 flex items-center gap-1.5">
          <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          {mapDestinations[hoveredCountry].country} ({mapDestinations[hoveredCountry].city})
        </div>
      )}

      {/* Floating coordinates information indicator */}
      <div className="absolute bottom-4 left-4 p-3 rounded-2xl glass-panel-light border border-white/5 z-10 hidden sm:block">
        <div className="flex items-center gap-2 text-[10px] font-bold text-gray-400 font-sans tracking-wide uppercase">
          <Navigation className="w-3.5 h-3.5 text-indigo-400 animate-pulse" /> Live Political Sync
        </div>
        <div className="text-[10px] text-gray-500 mt-1 font-sans">
          Active nodes: <span className="text-white font-semibold">5 Countries mapped</span>. Click coordinates.
        </div>
      </div>

    </div>
  );
}
