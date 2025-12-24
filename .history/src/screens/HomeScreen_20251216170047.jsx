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
    <div className="bg-gray-50 min-h-screen pb-24"> 
      
      {/* 1. SITE SELECTOR BAR */}
      <div className="bg-white p-4 border-b border-gray-200 flex justify-between items-center">
        <div className="flex flex-col">
            <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">Current Site</span>
            <select 
              className="font-bold text-slate-800 bg-transparent outline-none cursor-pointer text-lg"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="All">All Locations</option>
              <option value="Warehouse A">Warehouse A</option>
              <option value="Plant B">Plant B</option>
            </select>
        </div>
        <button 
          onClick={() => setCurrentScreen('admin')}
          className="bg-gray-100 p-2 rounded-full text-gray-500 hover:text-[#1e3a8a] hover:bg-blue-50 transition"
        >
          🔒
        </button>
      </div>

      <div className="p-4 space-y-6">

        {/* 2. STATS ROW - Clean White Cards with Accents */}
        <div className="grid grid-cols-3 gap-3">
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-amber-500 flex flex-col items-center">
                <span className="text-2xl font-bold text-slate-800">{stats.clockIns}</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold mt-1 text-center">Time Issues</span>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-red-500 flex flex-col items-center">
                <span className="text-2xl font-bold text-slate-800">{stats.openInjuries}</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold mt-1 text-center">Open Injuries</span>
            </div>
            <div className="bg-white p-3 rounded-lg shadow-sm border-t-4 border-[#1e3a8a] flex flex-col items-center justify-center">
                <span className="text-sm font-bold text-slate-800">{stats.lastAction}</span>
                <span className="text-[10px] text-gray-500 uppercase font-bold mt-1 text-center">Last Active</span>
            </div>
        </div>

        {/* 3. MAIN MENU - Professional List Layout */}
        <div className="space-y-3">
             <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Tools</h3>
             
             <button 
               onClick={() => setCurrentScreen('injury')}
               className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group active:scale-[0.98] transition"
             >
               <div className="flex items-center gap-4">
                 <div className="bg-red-50 p-3 rounded-lg text-red-600 group-hover:bg-red-600 group-hover:text-white transition">🩹</div>
                 <div className="text-left">
                    <div className="font-bold text-slate-800">Injury Reporting</div>
                    <div className="text-xs text-gray-500">Log incidents & first reports</div>
                 </div>
               </div>
               <span className="text-gray-300">›</span>
             </button>

             <button 
               onClick={() => setCurrentScreen('onboarding')}
               className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group active:scale-[0.98] transition"
             >
               <div className="flex items-center gap-4">
                 <div className="bg-blue-50 p-3 rounded-lg text-[#1e3a8a] group-hover:bg-[#1e3a8a] group-hover:text-white transition">📋</div>
                 <div className="text-left">
                    <div className="font-bold text-slate-800">Onboarding Check</div>
                    <div className="text-xs text-gray-500">I-9, W-4, PPE Clearance</div>
                 </div>
               </div>
               <span className="text-gray-300">›</span>
             </button>
             
             <button 
                onClick={() => setCurrentScreen('timeclock')}
                className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group active:scale-[0.98] transition">
               <div className="flex items-center gap-4">
                 <div className="bg-amber-50 p-3 rounded-lg text-amber-600 group-hover:bg-amber-500 group-hover:text-white transition">⏰</div>
                 <div className="text-left">
                    <div className="font-bold text-slate-800">Time Clock Issue</div>
                    <div className="text-xs text-gray-500">Report outages & manual time</div>
                 </div>
               </div>
               <span className="text-gray-300">›</span>
             </button>
             
             <button 
                onClick={() => setCurrentScreen('templates')}
                className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between group active:scale-[0.98] transition">
                <div className="flex items-center gap-4">
                 <div className="bg-emerald-50 p-3 rounded-lg text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition">💬</div>
                 <div className="text-left">
                    <div className="font-bold text-slate-800">SMS Templates</div>
                    <div className="text-xs text-gray-500">Pre-written communication</div>
                 </div>
               </div>
               <span className="text-gray-300">›</span>
             </button>
        </div>
      </div>
    </div>
  );
};

export default HomeScreen;