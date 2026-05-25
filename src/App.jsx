import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import DashboardHome from './components/DashboardHome';
import Explore from './components/Explore';
import Trips from './components/Trips';
import Flights from './components/Flights';
import Hotels from './components/Hotels';
import Favorites from './components/Favorites';
import AIPlanner from './components/AIPlanner';
import SettingsView from './components/Settings';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Flat state array managing favorites across destinations, flights, and hotels using their prefixed IDs.
  // Pre-initialize with two items for high visual fidelity on first load!
  const [favorites, setFavorites] = useState(['dest-1', 'htl-3']);
  
  // Custom routing: pre-populates the destination field when quick-planning from Explore page
  const [plannerDestination, setPlannerDestination] = useState('');

  // Track saved AI-generated travel itineraries
  const [savedItineraries, setSavedItineraries] = useState([
    {
      id: 'saved-itinerary-1',
      city: 'Kyoto',
      country: 'Japan 🇯🇵',
      duration: '3 Days',
      budget: 'Balanced',
      vibe: 'Cultural',
      weather: '22°C • Clear',
      totalCost: '$1,850',
      days: [
        {
          day: 'Day 1: Golden Temples & Canals',
          morning: '07:30 AM - Walk in Arashiyama Bamboo Grove early. Grab fresh green matcha espresso.',
          afternoon: '01:30 PM - Tour Kinkaku-ji Golden Pavilion rock gardens.',
          evening: '06:00 PM - Stroll Gion districts, viewing geishas heading to tea houses.'
        }
      ]
    }
  ]);

  const toggleFavorite = (id) => {
    setFavorites((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return (
          <DashboardHome 
            setActiveTab={setActiveTab} 
            toggleFavorite={toggleFavorite} 
            favorites={favorites} 
            setPlannerDestination={setPlannerDestination}
            savedItineraries={savedItineraries}
            setSavedItineraries={setSavedItineraries}
          />
        );
      case 'explore':
        return (
          <Explore 
            setActiveTab={setActiveTab} 
            toggleFavorite={toggleFavorite} 
            favorites={favorites} 
            searchQuery={searchQuery}
            setPlannerDestination={setPlannerDestination}
          />
        );
      case 'trips':
        return (
          <Trips 
            setActiveTab={setActiveTab} 
            searchQuery={searchQuery} 
          />
        );
      case 'flights':
        return (
          <Flights 
            searchQuery={searchQuery} 
            toggleFavorite={toggleFavorite} 
            favorites={favorites} 
          />
        );
      case 'hotels':
        return (
          <Hotels 
            searchQuery={searchQuery} 
            toggleFavorite={toggleFavorite} 
            favorites={favorites} 
          />
        );
      case 'favorites':
        return (
          <Favorites 
            favorites={favorites} 
            toggleFavorite={toggleFavorite} 
            setActiveTab={setActiveTab}
            setPlannerDestination={setPlannerDestination}
            savedItineraries={savedItineraries}
            setSavedItineraries={setSavedItineraries}
          />
        );
      case 'ai-planner':
        return (
          <AIPlanner 
            plannerDestination={plannerDestination}
            setPlannerDestination={setPlannerDestination}
            savedItineraries={savedItineraries}
            setSavedItineraries={setSavedItineraries}
          />
        );
      case 'settings':
        return <SettingsView />;
      default:
        return (
          <DashboardHome 
            setActiveTab={setActiveTab} 
            toggleFavorite={toggleFavorite} 
            favorites={favorites} 
            setPlannerDestination={setPlannerDestination}
            savedItineraries={savedItineraries}
            setSavedItineraries={setSavedItineraries}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] relative overflow-hidden flex">
      {/* Background Neon Glowing Orbs */}
      <div className="glow-orb glow-orb-indigo w-[500px] h-[500px] -top-60 -left-60 animate-pulse-glow" />
      <div className="glow-orb glow-orb-cyan w-[400px] h-[400px] top-[30%] -right-40 animate-pulse-glow" style={{ animationDelay: '3s' }} />
      <div className="glow-orb glow-orb-purple w-[450px] h-[450px] -bottom-60 left-[20%] animate-pulse-glow" style={{ animationDelay: '6s' }} />

      {/* Sidebar - Handles responsive states natively */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isMobileOpen={isMobileOpen} 
        setIsMobileOpen={setIsMobileOpen}
        favoritesCount={favorites.length}
      />

      {/* Main Content Area Container */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0 z-10 relative">
        {/* Header - Stays top sticky */}
        <Header 
          setIsMobileOpen={setIsMobileOpen} 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
        />

        {/* Dynamic Inner View Body */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-7xl w-full mx-auto">
          {renderActiveView()}
        </main>
      </div>
    </div>
  );
}
