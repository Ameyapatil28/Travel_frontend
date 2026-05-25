import React from 'react';
import { 
  LayoutDashboard, 
  Compass, 
  Map, 
  Plane, 
  Hotel, 
  Heart, 
  Sparkles, 
  Settings, 
  X,
  PlaneTakeoff
} from 'lucide-react';

const menuItems = [
  { id: 'dashboard', name: 'Dashboard', icon: LayoutDashboard },
  { id: 'explore', name: 'Explore', icon: Compass },
  { id: 'trips', name: 'Trips', icon: Map },
  { id: 'flights', name: 'Flights', icon: Plane },
  { id: 'hotels', name: 'Hotels', icon: Hotel },
  { id: 'favorites', name: 'Favorites', icon: Heart, countKey: 'favoritesCount' },
  { id: 'ai-planner', name: 'AI Planner', icon: Sparkles, badge: 'New AI' },
  { id: 'settings', name: 'Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, isMobileOpen, setIsMobileOpen, favoritesCount }) {
  const handleNav = (tabId) => {
    setActiveTab(tabId);
    setIsMobileOpen(false); // Auto close mobile drawer on click
  };

  const renderNavLinks = () => {
    return menuItems.map((item) => {
      const Icon = item.icon;
      const isActive = activeTab === item.id;
      
      return (
        <button
          key={item.id}
          onClick={() => handleNav(item.id)}
          className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-300 group relative mb-1.5 ${
            isActive 
              ? 'bg-gradient-to-r from-indigo-600/30 to-purple-600/20 text-white border-l-2 border-indigo-500 shadow-[0_0_20px_rgba(99,102,241,0.15)]' 
              : 'text-gray-400 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
          }`}
        >
          <div className="flex items-center gap-3.5">
            <Icon className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${isActive ? 'text-indigo-400' : 'text-gray-400 group-hover:text-indigo-400'}`} />
            <span className="font-medium text-sm font-sans">{item.name}</span>
          </div>

          {/* Badges and Counts */}
          {item.badge && (
            <span className="text-[10px] font-bold px-2 py-0.5 bg-gradient-to-r from-cyan-400 to-indigo-500 text-darkBg rounded-full animate-pulse">
              {item.badge}
            </span>
          )}
          
          {item.countKey && favoritesCount > 0 && (
            <span className="text-xs font-semibold px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-full border border-purple-500/30">
              {favoritesCount}
            </span>
          )}
        </button>
      );
    });
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`fixed top-0 bottom-0 left-0 z-50 flex flex-col w-64 glass-panel border-r border-white/5 transition-transform duration-300 ease-out lg:translate-x-0 ${
        isMobileOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-xl shadow-[0_0_15px_rgba(99,102,241,0.4)]">
              <PlaneTakeoff className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-white via-slate-200 to-indigo-300 bg-clip-text text-transparent">
              TravelAI
            </span>
          </div>
          <button 
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/5"
            onClick={() => setIsMobileOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-6 overflow-y-auto">
          {renderNavLinks()}
        </nav>

        {/* User Stats Card / Premium Banner */}
        <div className="p-4 m-4 rounded-2xl bg-gradient-to-br from-indigo-950/40 to-purple-950/30 border border-indigo-500/20 shadow-inner relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-2xl group-hover:scale-125 transition-transform duration-500" />
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
              <span className="text-xs font-bold uppercase tracking-wider text-cyan-400 font-sans">Pro Membership</span>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed mb-3">
              Unlock unlimited multi-day itinerary generations and smart fare prediction alerts.
            </p>
            <button className="w-full py-2 px-3 text-xs font-medium text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 shadow-[0_4px_12px_rgba(99,102,241,0.2)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.4)]">
              Upgrade Account
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
