import React, { useState } from 'react';
import { 
  Search, 
  Bell, 
  Menu, 
  ChevronDown, 
  Check, 
  AlertCircle, 
  Info,
  Sparkles,
  SearchCode
} from 'lucide-react';
import { mockAlerts } from '../data/mockData';

export default function Header({ setIsMobileOpen, searchQuery, setSearchQuery }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [alerts, setAlerts] = useState(mockAlerts);
  const [unreadCount, setUnreadCount] = useState(mockAlerts.length);

  const clearAlerts = () => {
    setAlerts([]);
    setUnreadCount(0);
  };

  const getAlertIcon = (type) => {
    switch (type) {
      case 'success':
        return <div className="p-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg"><Check className="w-4 h-4" /></div>;
      case 'warning':
        return <div className="p-1.5 bg-amber-500/20 text-amber-400 rounded-lg"><AlertCircle className="w-4 h-4" /></div>;
      default:
        return <div className="p-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg"><Info className="w-4 h-4" /></div>;
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full glass-panel border-b border-white/5 backdrop-blur-md px-4 lg:px-8 py-3.5 flex items-center justify-between">
      {/* Left: Mobile hamburger & Logo */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => setIsMobileOpen(true)}
          className="lg:hidden p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 border border-white/5"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Brand logo shown on mobile header when sidebar is hidden */}
        <div className="flex items-center gap-2 lg:hidden">
          <div className="p-1.5 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-lg">
            <span className="text-white text-xs font-bold font-sans">TAI</span>
          </div>
          <span className="font-bold text-lg text-white">TravelAI</span>
        </div>
      </div>

      {/* Middle: Expanding Search Bar */}
      <div className="flex-1 max-w-md mx-4 lg:mx-8 relative hidden sm:block">
        <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
          <Search className="w-4.5 h-4.5 text-gray-400" />
        </div>
        <input 
          type="text" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search destinations, flights, or hotels..."
          className="w-full pl-10 pr-4 py-2 text-sm text-gray-200 placeholder-gray-400 bg-white/5 border border-white/5 hover:border-white/10 focus:border-indigo-500/50 rounded-xl outline-none transition-all duration-300 focus:bg-[#090d16] focus:shadow-[0_0_15px_rgba(99,102,241,0.1)] font-sans"
        />
        {searchQuery && (
          <button 
            onClick={() => setSearchQuery('')}
            className="absolute inset-y-0 right-0 pr-3 flex items-center text-xs text-gray-400 hover:text-white"
          >
            Clear
          </button>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-3 lg:gap-4 relative">
        {/* Notifications Icon */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`p-2.5 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-all duration-300 border border-white/5 relative ${showNotifications ? 'bg-white/5 text-white' : ''}`}
          >
            <Bell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full ring-2 ring-[#030712] animate-pulse" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <>
              <div 
                className="fixed inset-0 z-10" 
                onClick={() => setShowNotifications(false)}
              />
              <div className="absolute right-0 mt-3.5 w-80 lg:w-96 glass-panel-heavy rounded-2xl border border-white/10 p-4 shadow-2xl z-20 animate-in fade-in slide-in-from-top-3 duration-250">
                <div className="flex items-center justify-between border-b border-white/5 pb-3 mb-3">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-white font-sans">Notifications</span>
                    {unreadCount > 0 && (
                      <span className="text-[10px] font-bold px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full border border-indigo-500/30">
                        {unreadCount} New
                      </span>
                    )}
                  </div>
                  {alerts.length > 0 && (
                    <button 
                      onClick={clearAlerts}
                      className="text-xs text-gray-400 hover:text-indigo-400 transition-colors font-medium font-sans"
                    >
                      Clear all
                    </button>
                  )}
                </div>

                <div className="space-y-2.5 max-h-[280px] overflow-y-auto">
                  {alerts.length > 0 ? (
                    alerts.map((alert) => (
                      <div key={alert.id} className="flex gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-all duration-300 border border-transparent hover:border-white/5 group">
                        {getAlertIcon(alert.type)}
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-semibold text-gray-200 group-hover:text-white font-sans truncate">{alert.title}</h4>
                          <p className="text-[11px] text-gray-400 leading-normal mt-0.5 font-sans">{alert.message}</p>
                          <span className="text-[9px] text-gray-500 font-sans block mt-1">{alert.time}</span>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-xs text-gray-400 font-sans">All caught up! No new notifications.</p>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/5 pt-3 mt-3 flex items-center justify-between text-[11px] text-gray-400 font-sans">
                  <span>TravelAI System v1.0.4</span>
                  <span className="flex items-center gap-1 text-indigo-400 font-medium cursor-pointer hover:underline">
                    <Sparkles className="w-3 h-3" /> System Status
                  </span>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Profile Card */}
        <div className="flex items-center gap-2.5 pl-1.5 border-l border-white/10">
          <div className="relative group cursor-pointer">
            <img 
              src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop" 
              alt="User profile" 
              className="w-8.5 h-8.5 rounded-xl object-cover ring-2 ring-indigo-500/30 group-hover:ring-indigo-500 transition-all duration-300"
            />
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full ring-2 ring-[#030712] border-glow-hover" />
          </div>
          <div className="hidden md:block text-left cursor-pointer group">
            <div className="flex items-center gap-1">
              <span className="text-xs font-bold text-gray-200 group-hover:text-white font-sans">Sarah Jenkins</span>
              <ChevronDown className="w-3.5 h-3.5 text-gray-400 group-hover:text-white transition-transform duration-300" />
            </div>
            <span className="text-[10px] text-indigo-400 font-medium font-sans">AI Explorer Elite</span>
          </div>
        </div>
      </div>
    </header>
  );
}
