import React, { useState } from 'react';
// We no longer need to import getData for stats since we are removing metrics

const HomeScreen = ({ setCurrentScreen }) => {
  const [site, setSite] = useState('All');
  
  // REMOVED: useEffect for stats calculation (clockIns, openInjuries, lastAction)
  // The dashboard is now purely static status indicators for compliance safety.

  return (
    <div className="p-4 space-y-6"> 
      
      {/* 1. SITE FILTER */}
      <div className="flex justify-between items-center bg-[#1e3a8a]/30 p-2 rounded-xl border border-white/10">
        <div className="flex items-center gap-2 px-2">
            <span className="text-blue-300 text-sm">📍</span>
            <select 
              className="bg-transparent text-white font-bold outline-none cursor-pointer text-sm"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="All" className="text-slate-900">All Locations</option>
              <option value="Warehouse A" className="text-slate-900">Warehouse A</option>
              <option value="Plant B" className="text-slate-900">Plant B</option>
            </select>
        </div>
        <button 
          onClick={() => setCurrentScreen('admin')}
          className="bg-white/10 p-2 rounded-lg text-blue-200 hover:text-white hover:bg-white/20 transition"
        >
          🔒
        </button>
      </div>

      {/* 2. PROTECTION STATUS TILES (Static - No Counts) */}
      <div className="grid grid-cols-3 gap-3">
          
          {/* Tile 1: Compliance Ready */}
          <div className="bg-blue-900/40 backdrop-blur-sm p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center h-28">
              <span className="text-2xl mb-1 text-emerald-400">🛡️</span>
              <span className="text-xs font-bold text-white leading-tight">Compliance Ready</span>
              <span className="text-[9px] text-blue-200 mt-1 opacity-80 leading-tight">All required actions logged</span>
          </div>

          {/* Tile 2: Incident Protection */}
          <div className="bg-blue-900/40 backdrop-blur-sm p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center h-28">
              <span className="text-2xl mb-1 text-blue-400">⚡</span>
              <span className="text-xs font-bold text-white leading-tight">Protection Active</span>
              <span className="text-[9px] text-blue-200 mt-1 opacity-80 leading-tight">First-notice logging enabled</span>
          </div>

          {/* Tile 3: Records Secured */}
          <div className="bg-blue-900/40 backdrop-blur-sm p-3 rounded-2xl border border-white/10 flex flex-col items-center justify-center text-center h-28">
              <span className="text-2xl mb-1 text-amber-400">🔒</span>
              <span className="text-xs font-bold text-white leading-tight">Records Secured</span>
              <span className="text-[9px] text-blue-200 mt-1 opacity-80 leading-tight">Internal compliance logging</span>
          </div>
      </div>

      {/* 3. MENU - LONG RECTANGLES */}
      <div className="space-y-3">
           <h3 className="text-xs font-bold text-blue-300 uppercase tracking-widest ml-1 opacity-70">Quick Access</h3>
           
           {/* INJURY REPORT */}
           <button 
             onClick={() => setCurrentScreen('injury')}
             className="w-full bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between group active:scale-[0.98] transition hover:border-yellow-400/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-red-500/20 p-3 rounded-lg text-red-400 border border-red-500/30">🩹</div>
               <div className="text-left">
                  <div className="font-bold text-white text-lg">Injury Report</div>
                  <div className="text-xs text-blue-200">Log new incident</div>
               </div>
             </div>
             <span className="text-white/20 text-xl group-hover:text-yellow-400 transition">→</span>
           </button>

           {/* ONBOARDING */}
           <button 
             onClick={() => setCurrentScreen('onboarding')}
             className="w-full bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between group active:scale-[0.98] transition hover:border-yellow-400/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-blue-400/20 p-3 rounded-lg text-blue-300 border border-blue-400/30">📋</div>
               <div className="text-left">
                  <div className="font-bold text-white text-lg">Onboarding</div>
                  <div className="text-xs text-blue-200">Check clearance status</div>
               </div>
             </div>
             <span className="text-white/20 text-xl group-hover:text-yellow-400 transition">→</span>
           </button>

           {/* LIABILITY / PROPERTY BUTTON */}
           <button 
             onClick={() => setCurrentScreen('liability')}
             className="w-full bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between group active:scale-[0.98] transition hover:border-yellow-400/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-indigo-500/20 p-3 rounded-lg text-indigo-400 border border-indigo-500/30">🏗️</div>
               <div className="text-left">
                  <div className="font-bold text-white text-lg">Property / Risk</div>
                  <div className="text-xs text-blue-200">Log damage & near misses</div>
               </div>
             </div>
             <span className="text-white/20 text-xl group-hover:text-yellow-400 transition">→</span>
           </button>
           
           {/* TIME CLOCK */}
           <button 
             onClick={() => setCurrentScreen('timeclock')}
             className="w-full bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between group active:scale-[0.98] transition hover:border-yellow-400/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-amber-500/20 p-3 rounded-lg text-amber-400 border border-amber-500/30">⏰</div>
               <div className="text-left">
                  <div className="font-bold text-white text-lg">Time Clock</div>
                  <div className="text-xs text-blue-200">Report outages & entries</div>
               </div>
             </div>
             <span className="text-white/20 text-xl group-hover:text-yellow-400 transition">→</span>
           </button>
           
           {/* TEMPLATES */}
           <button 
             onClick={() => setCurrentScreen('templates')}
             className="w-full bg-gradient-to-r from-blue-900/80 to-blue-800/80 backdrop-blur-md p-4 rounded-xl border border-white/10 flex items-center justify-between group active:scale-[0.98] transition hover:border-yellow-400/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-emerald-500/20 p-3 rounded-lg text-emerald-400 border border-emerald-500/30">💬</div>
               <div className="text-left">
                  <div className="font-bold text-white text-lg">Templates</div>
                  <div className="text-xs text-blue-200">Pre-written SMS msgs</div>
               </div>
             </div>
             <span className="text-white/20 text-xl group-hover:text-yellow-400 transition">→</span>
           </button>
      </div>
    </div>
  );
};

export default HomeScreen;