import React, { useState } from 'react';

const HomeScreen = ({ setCurrentScreen }) => {
  const [site, setSite] = useState('All');

  return (
    <div className="p-4 space-y-6"> 
      
      {/* 1. SITE FILTER - Visually softened */}
      <div className="flex justify-between items-center bg-[#1E293B] py-1.5 px-3 rounded-md border border-slate-700/50 shadow-sm">
        <div className="flex items-center gap-3">
            <span className="text-slate-500 text-[10px] uppercase tracking-widest font-semibold">Site:</span>
            <select 
              className="bg-transparent text-slate-200 font-medium outline-none cursor-pointer text-sm w-full"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="All" className="bg-[#1E293B] text-slate-300">All Locations</option>
              <option value="Warehouse A" className="bg-[#1E293B] text-slate-300">Warehouse A</option>
              <option value="Plant B" className="bg-[#1E293B] text-slate-300">Plant B</option>
            </select>
        </div>
        <button 
          onClick={() => setCurrentScreen('admin')}
          className="text-slate-600 hover:text-[#2B6CB0] transition px-1"
        >
          <span className="text-xs">🔒</span>
        </button>
      </div>

      {/* 2. PROTECTION STATUS TILES - Static, Neutral, Trustworthy */}
      <div className="grid grid-cols-3 gap-3">
          
          {/* Tile 1 */}
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">🛡️</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Compliance<br/>Ready</span>
              <span className="text-[9px] text-slate-500 mt-1">Policy aligned</span>
          </div>

          {/* Tile 2 */}
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">⚡</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Reporting<br/>Active</span>
              <span className="text-[9px] text-slate-500 mt-1">Intake enabled</span>
          </div>

          {/* Tile 3 */}
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">🔒</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Records<br/>Secured</span>
              <span className="text-[9px] text-slate-500 mt-1">Stored internally</span>
          </div>
      </div>

      {/* 3. MENU - Enterprise List Style */}
      <div className="space-y-3">
           <h3 className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] ml-1 mb-2">Quick Access</h3>
           
           {/* INJURY REPORT */}
           <button 
             onClick={() => setCurrentScreen('injury')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">🩹</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Injury Report</div>
                  <div className="text-[10px] text-slate-500">Start Injury Intake</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>

           {/* ONBOARDING */}
           <button 
             onClick={() => setCurrentScreen('onboarding')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">📋</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Onboarding</div>
                  <div className="text-[10px] text-slate-500">Clearance verification</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>

           {/* LIABILITY */}
           <button 
             onClick={() => setCurrentScreen('liability')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">🏗️</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Property / Risk</div>
                  <div className="text-[10px] text-slate-500">Equipment & near miss</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>
           
           {/* TIME CLOCK */}
           <button 
             onClick={() => setCurrentScreen('timeclock')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">⏰</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Time Clock</div>
                  <div className="text-[10px] text-slate-500">Manual entry log</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>
           
           {/* TEMPLATES */}
           <button 
             onClick={() => setCurrentScreen('templates')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">💬</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Templates</div>
                  <div className="text-[10px] text-slate-500">Standardized SMS</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>

           {/* PROCEDURES */}
           <button 
             onClick={() => setCurrentScreen('procedures')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">📜</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Procedures</div>
                  <div className="text-[10px] text-slate-500">Standard response steps</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-slate-400 transition">›</span>
           </button>
      </div>
    </div>
  );
};

export default HomeScreen;