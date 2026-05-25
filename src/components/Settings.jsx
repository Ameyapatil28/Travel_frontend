import React, { useState } from 'react';
import { 
  Settings, 
  User, 
  Bell, 
  Globe, 
  Lock, 
  Sparkles, 
  CheckCircle,
  Eye,
  EyeOff,
  Upload
} from 'lucide-react';

export default function SettingsView() {
  const [profileName, setProfileName] = useState('Sarah Jenkins');
  const [profileEmail, setProfileEmail] = useState('sarah@travelai.com');
  const [currency, setCurrency] = useState('USD');
  const [unitSystem, setUnitSystem] = useState('Metric');
  const [showKey, setShowKey] = useState(false);
  const [apiKey, setApiKey] = useState('gsk_alpha_8229a1b9d4e5f67890');
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Notification toggles
  const [flightAlerts, setFlightAlerts] = useState(true);
  const [itineraryAlerts, setItineraryAlerts] = useState(true);
  const [marketing, setMarketing] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
    }, 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl animate-in fade-in slide-in-from-bottom-4 duration-350">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
            <Settings className="w-6 h-6 text-indigo-400" /> Account Preferences
          </h2>
          <p className="text-xs text-gray-400 mt-1 font-sans">
            Customize profile details, flight search parameters, notifications, and AI model node configurations.
          </p>
        </div>

        {/* Success Toast */}
        {saveSuccess && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-semibold animate-in fade-in duration-200">
            <CheckCircle className="w-4 h-4" /> Preferences Saved!
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Section 1: User Profile Settings */}
        <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 pb-3 border-b border-white/5">
            <User className="w-4 h-4" /> Personal Information
          </h3>

          <div className="flex flex-col sm:flex-row items-center gap-5">
            {/* Avatar upload */}
            <div className="relative group cursor-pointer shrink-0">
              <img 
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" 
                alt="Profile" 
                className="w-20 h-20 rounded-2xl object-cover ring-4 ring-indigo-500/20 group-hover:ring-indigo-500 transition-all duration-300"
              />
              <div className="absolute inset-0 bg-black/60 rounded-2xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                <Upload className="w-4 h-4 text-white" />
              </div>
            </div>

            {/* Inputs */}
            <div className="flex-1 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans">Full Name</label>
                <input 
                  type="text" 
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans">Email Address</label>
                <input 
                  type="email" 
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none font-sans"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: Dashboard Customizations */}
        <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-5">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 pb-3 border-b border-white/5">
            <Globe className="w-4 h-4" /> Localization & Display
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Units system */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans">Unit System</label>
              <select 
                value={unitSystem} 
                onChange={(e) => setUnitSystem(e.target.value)}
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
              >
                <option value="Metric" className="bg-[#0b1528] text-white">Metric (Celsius, Kilometers)</option>
                <option value="Imperial" className="bg-[#0b1528] text-white">Imperial (Fahrenheit, Miles)</option>
              </select>
            </div>

            {/* Currency Choice */}
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 block uppercase font-sans">Currency Mode</label>
              <select 
                value={currency} 
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl px-3.5 py-2.5 text-xs text-gray-300 outline-none font-sans appearance-none"
              >
                <option value="USD" className="bg-[#0b1528] text-white">USD ($ - United States Dollar)</option>
                <option value="EUR" className="bg-[#0b1528] text-white">EUR (€ - Euro)</option>
                <option value="GBP" className="bg-[#0b1528] text-white">GBP (£ - British Pound Sterling)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Section 3: Notification Alerts */}
        <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 pb-3 border-b border-white/5">
            <Bell className="w-4 h-4" /> Smart Notifications
          </h3>

          <div className="space-y-4 pt-1 font-sans">
            {/* Toggle 1 */}
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-white">Flight Price Warnings</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">Receive warnings when monitored ticket items dip below average fares.</p>
              </div>
              <button 
                type="button"
                onClick={() => setFlightAlerts(!flightAlerts)}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-all duration-300 ${flightAlerts ? 'bg-indigo-500' : 'bg-white/10'}`}
              >
                <div className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-300 ${flightAlerts ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Toggle 2 */}
            <div className="flex items-center justify-between border-t border-white/5 pt-4">
              <div>
                <h4 className="text-xs font-bold text-white">AI Planner Adjustments</h4>
                <p className="text-[11px] text-gray-400 mt-0.5">Receive hourly tip updates regarding your upcoming active journey timelines.</p>
              </div>
              <button 
                type="button"
                onClick={() => setItineraryAlerts(!itineraryAlerts)}
                className={`w-10 h-5.5 rounded-full p-0.5 transition-all duration-300 ${itineraryAlerts ? 'bg-indigo-500' : 'bg-white/10'}`}
              >
                <div className={`w-4.5 h-4.5 bg-white rounded-full transition-transform duration-300 ${itineraryAlerts ? 'translate-x-4.5' : 'translate-x-0'}`} />
              </button>
            </div>
          </div>
        </div>

        {/* Section 4: developer API integrations */}
        <div className="glass-panel rounded-3xl border border-white/5 p-6 space-y-4">
          <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-300 flex items-center gap-2 pb-3 border-b border-white/5">
            <Lock className="w-4 h-4" /> AI model keys (Power User Option)
          </h3>

          <div className="space-y-4 pt-1 font-sans">
            <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-[11px] font-semibold">
              <Sparkles className="w-3.5 h-3.5" /> Hook up custom LLM endpoints to query flight directories directly from external databases.
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-gray-400 block uppercase">TravelAI Gemini Key</label>
              <div className="relative">
                <input 
                  type={showKey ? 'text' : 'password'}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  className="w-full bg-white/5 border border-white/5 focus:border-indigo-500/50 rounded-xl pl-3.5 pr-10 py-2.5 text-xs text-white outline-none font-sans tracking-wide"
                />
                <button 
                  type="button"
                  onClick={() => setShowKey(!showKey)}
                  className="absolute right-3.5 top-3 text-gray-400 hover:text-white"
                >
                  {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* CTA */}
        <button 
          type="submit"
          className="w-full py-3 text-xs font-bold text-white bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 rounded-xl transition-all duration-300 shadow-[0_4px_15px_rgba(99,102,241,0.2)]"
        >
          Save All System Preferences
        </button>

      </form>
    </div>
  );
}
