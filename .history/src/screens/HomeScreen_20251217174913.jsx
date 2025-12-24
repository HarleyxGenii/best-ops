import React, { useState } from 'react';

const HomeScreen = ({ setCurrentScreen }) => {
  const [site, setSite] = useState('All');

  return (
    <div className="p-4 space-y-6"> 
      
      {/* 1. SITE FILTER */}
      <div className="flex justify-between items-center bg-[#151E32] p-2 pl-3 rounded-lg border border-white/10 shadow-sm">
        <div className="flex items-center gap-3">
            <span className="text-slate-500 text-xs uppercase tracking-wider font-bold">Site:</span>
            <select 
              className="bg-transparent text-slate-200 font-semibold outline-none cursor-pointer text-sm"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              <option value="All" className="bg-[#151E32] text-slate-300">All Locations</option>
              <option value="Warehouse A" className="bg-[#151E32] text-slate-300">Warehouse A</option>
              <option value="Plant B" className="bg-[#151E32] text-slate-300">Plant B</option>
            </select>
        </div>
        <button 
          onClick={() => setCurrentScreen('admin')}
          className="text-slate-500 hover:text-[#2B6CB0] transition px-2"
        >
          <span className="text-sm">🔒</span>
        </button>
      </div>

      {/* 2. PROTECTION STATUS TILES */}
      <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#151E32] p-3 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center h-24 shadow-sm">
              <span className="text-xl mb-2 text-[#2B6CB0]">🛡️</span>
              <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wide leading-tight">Compliance<br/>Ready</span>
          </div>
          <div className="bg-[#151E32] p-3 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center h-24 shadow-sm">
              <span className="text-xl mb-2 text-[#2B6CB0]">⚡</span>
              <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wide leading-tight">Monitor<br/>Active</span>
          </div>
          <div className="bg-[#151E32] p-3 rounded-lg border border-white/5 flex flex-col items-center justify-center text-center h-24 shadow-sm">
              <span className="text-xl mb-2 text-[#2B6CB0]">🔒</span>
              <span className="text-[10px] font-semibold text-slate-300 uppercase tracking-wide leading-tight">Records<br/>Secured</span>
          </div>
      </div>

      {/* 3. MENU */}
      <div className="space-y-3">
           <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em] ml-1">Quick Access</h3>
           
           {/* INJURY REPORT */}
           <button 
             onClick={() => setCurrentScreen('injury')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">🩹</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Injury Report</div>
                  <div className="text-[10px] text-slate-500 font-medium">Log First Notice of Loss</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>

           {/* ONBOARDING */}
           <button 
             onClick={() => setCurrentScreen('onboarding')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">📋</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Onboarding</div>
                  <div className="text-[10px] text-slate-500 font-medium">Clearance verification</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>

           {/* LIABILITY */}
           <button 
             onClick={() => setCurrentScreen('liability')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">🏗️</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Property / Risk</div>
                  <div className="text-[10px] text-slate-500 font-medium">Equipment & near miss</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>
           
           {/* TIME CLOCK */}
           <button 
             onClick={() => setCurrentScreen('timeclock')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">⏰</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Time Clock</div>
                  <div className="text-[10px] text-slate-500 font-medium">Manual entry log</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>
           
           {/* TEMPLATES */}
           <button 
             onClick={() => setCurrentScreen('templates')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">💬</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Templates</div>
                  <div className="text-[10px] text-slate-500 font-medium">Standardized SMS</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>

           {/* NEW: PROCEDURES */}
           <button 
             onClick={() => setCurrentScreen('procedures')}
             className="w-full bg-[#151E32] p-4 rounded-lg border border-white/5 flex items-center justify-between group active:bg-[#1E293B] transition hover:border-[#2B6CB0]/50"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0B1221] p-2.5 rounded text-slate-400 border border-white/5 group-hover:text-[#2B6CB0] transition">📜</div>
               <div className="text-left">
                  <div className="font-semibold text-slate-200 text-sm">Procedures</div>
                  <div className="text-[10px] text-slate-500 font-medium">Standard response steps</div>
               </div>
             </div>
             <span className="text-slate-600 text-lg group-hover:text-[#2B6CB0] transition">›</span>
           </button>

      </div>
    </div>
  );
};

export default HomeScreen;