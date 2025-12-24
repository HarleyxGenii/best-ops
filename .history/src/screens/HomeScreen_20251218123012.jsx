import React, { useState } from 'react';
import { WORK_LOCATIONS } from '../data/locations';

const HomeScreen = ({ setCurrentScreen, selectedWorkLocation, setSelectedWorkLocation }) => {

  return (
    <div className="p-4 space-y-6"> 
      
      {/* 1. SITE FILTER */}
      <div className="flex justify-between items-center bg-[#1E293B] py-1.5 px-3 rounded-md border border-slate-700/50 shadow-sm">
        <div className="flex items-center gap-3">
            <span className="text-slate-500 text-[10px] uppercase tracking-widest font-semibold">Site:</span>
            <select 
              className="bg-transparent text-slate-200 font-medium outline-none cursor-pointer text-sm w-full"
              value={selectedWorkLocation}
              onChange={(e) => setSelectedWorkLocation(e.target.value)}
            >
              <option value="ALL" className="bg-[#1E293B] text-slate-300">All Work Locations</option>
              {Object.entries(WORK_LOCATIONS).map(([state, cities]) => (
                <optgroup key={state} label={state} className="bg-[#1E293B] text-slate-400">
                  {cities.map(city => (
                    <option key={city} value={city} className="text-white">{city}</option>
                  ))}
                </optgroup>
              ))}
            </select>
        </div>
        <button 
          onClick={() => setCurrentScreen('admin')}
          className="text-slate-600 hover:text-[#2B6CB0] transition px-1"
        >
          <span className="text-xs">🔒</span>
        </button>
      </div>

      {/* 2. PROTECTION STATUS TILES */}
      <div className="grid grid-cols-3 gap-3">
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">🛡️</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Compliance<br/>Ready</span>
              <span className="text-[9px] text-slate-500 mt-1">Policy aligned</span>
          </div>
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">⚡</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Reporting<br/>Active</span>
              <span className="text-[9px] text-slate-500 mt-1">Intake enabled</span>
          </div>
          <div className="bg-[#1E293B] p-3 rounded-md border border-slate-700/30 flex flex-col items-center justify-center text-center h-24">
              <span className="text-lg mb-2 text-slate-400">🔒</span>
              <span className="text-[10px] font-semibold text-slate-200 leading-tight">Records<br/>Secured</span>
              <span className="text-[9px] text-slate-500 mt-1">Stored internally</span>
          </div>
      </div>

      {/* 3. MENU */}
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
           
           {/* GET HELP (Replaced Templates) */}
           <button 
             onClick={() => setCurrentScreen('help_hub')}
             className="w-full bg-[#1E293B] p-4 rounded-md border border-slate-700/30 flex items-center justify-between group active:bg-[#253248] transition hover:border-slate-600"
           >
             <div className="flex items-center gap-4">
               <div className="bg-[#0F172A] w-9 h-9 flex items-center justify-center rounded text-slate-400 border border-slate-700/50 group-hover:text-[#2B6CB0] transition">❓</div>
               <div className="text-left">
                  <div className="font-medium text-slate-200 text-sm">Get Help</div>
                  <div className="text-[10px] text-slate-500">Call or message HQ fast</div>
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