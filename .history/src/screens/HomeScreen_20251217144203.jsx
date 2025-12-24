import React, { useState, useEffect } from 'react';
import { getData } from '../data/storage';

const HomeScreen = ({ setCurrentScreen }) => {
  const [site, setSite] = useState('All');
  const [stats, setStats] = useState({ clockIns: 0, openInjuries: 0, lastAction: 'None' });
  
  useEffect(() => {
    const injuries = getData('best_injuries');
    const timeIssues = getData('best_timeclock_issues');
    
    const openCount = injuries.filter(i => i.status !== 'Closed').length;
    const allDates = [...injuries, ...timeIssues].map(i => new Date(i.createdAt));
    let lastTime = '-';
    if (allDates.length > 0) {
      const maxDate = new Date(Math.max.apply(null, allDates));
      lastTime = maxDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }

    setStats({ clockIns: timeIssues.length, openInjuries: openCount, lastAction: lastTime });
  }, []);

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

      {/* 2. STATS */}
      <div className="grid grid-cols-3 gap-3">
          <div className="bg-blue-900/40 backdrop-blur-sm p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-yellow-400 drop-shadow-lg">{stats.clockIns}</span>
              <span className="text-[10px] text-blue-200 uppercase font-bold mt-1">Clock Issues</span>
          </div>
          <div className="bg-blue-900/40 backdrop-blur-sm p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center relative overflow-hidden">
              {stats.openInjuries > 0 && <div className="absolute top-0 right-0 w-3 h-3 bg-red-500 rounded-full animate-ping"></div>}
              <span className="text-3xl font-black text-white drop-shadow-lg">{stats.openInjuries}</span>
              <span className="text-[10px] text-blue-200 uppercase font-bold mt-1">Injuries</span>
          </div>
          <div className="bg-blue-900/40 backdrop-blur-sm p-4 rounded-2xl border border-white/10 flex flex-col items-center justify-center">
              <span className="text-sm font-bold text-white">{stats.lastAction}</span>
              <span className="text-[10px] text-blue-200 uppercase font-bold mt-1">Last Active</span>
          </div>
      </div>

      {/* 3. MENU */}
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

           {/* NEW: LIABILITY / PROPERTY BUTTON */}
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