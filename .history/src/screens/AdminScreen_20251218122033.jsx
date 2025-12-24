import React, { useState, useEffect } from 'react';
import { getData } from '../data/storage';

const AdminScreen = ({ selectedWorkLocation }) => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  
  const ADMIN_PIN = "2025"; 

  // Data States
  const [injuries, setInjuries] = useState([]);
  const [timeIssues, setTimeIssues] = useState([]);
  const [liabilityReports, setLiabilityReports] = useState([]); // <--- NEW STATE
  const [view, setView] = useState('injuries'); // 'injuries' | 'timeclock' | 'liability'

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Access Denied');
      setPin('');
    }
  };

  useEffect(() => {
    if (isUnlocked) {
      // 1. Load all raw data
      const allInjuries = getData('best_injuries');
      const allTimeIssues = getData('best_timeclock_issues');
      const allLiability = getData('best_property_risk_reports'); // <--- LOAD NEW DATA

      // 2. Filter logic (Global Location Filter)
      if (selectedWorkLocation && selectedWorkLocation !== 'ALL') {
        setInjuries(allInjuries.filter(i => i.site === selectedWorkLocation));
        setTimeIssues(allTimeIssues.filter(i => i.site === selectedWorkLocation));
        setLiabilityReports(allLiability.filter(i => i.workLocation === selectedWorkLocation));
      } else {
        setInjuries(allInjuries);
        setTimeIssues(allTimeIssues);
        setLiabilityReports(allLiability);
      }
    }
  }, [isUnlocked, selectedWorkLocation]);

  // Export Helper
  const handleExport = (data, filename) => {
    const jsonString = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonString], { type: "application/json" });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = filename + ".json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // LOCKED STATE
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-6">
        <div className="bg-[#1E293B] p-8 rounded-2xl border border-slate-700/50 shadow-2xl w-full max-w-sm text-center">
          <div className="bg-[#0F172A] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl border border-slate-700">🔒</div>
          <h2 className="text-xl font-bold text-slate-200 mb-2">Admin Access</h2>
          <p className="text-slate-500 text-sm mb-6">Security Clearance Required</p>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <input 
              type="password" 
              inputMode="numeric" 
              className="w-full text-center text-3xl tracking-[0.5em] p-4 rounded-lg bg-[#0F172A] border border-slate-700 text-white focus:border-[#F6C445] outline-none transition"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={4}
            />
            {error && <div className="text-red-400 text-xs font-bold uppercase tracking-wide animate-pulse">{error}</div>}
            <button type="submit" className="w-full bg-[#F6C445] hover:bg-yellow-400 text-slate-900 font-bold p-4 rounded-lg transition shadow-lg">
              UNLOCK CONSOLE
            </button>
          </form>
        </div>
      </div>
    );
  }

  // UNLOCKED STATE
  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center mb-2">
        <h2 className="text-lg font-bold text-slate-200 uppercase tracking-wide border-l-4 border-[#F6C445] pl-2">
           {selectedWorkLocation === 'ALL' ? 'All Locations' : selectedWorkLocation} Records
        </h2>
        <button onClick={() => setIsUnlocked(false)} className="text-xs text-red-400 font-bold bg-red-900/20 border border-red-500/30 px-3 py-1 rounded-full hover:bg-red-900/40 transition">Lock 🔒</button>
      </div>

      {/* TABS */}
      <div className="flex bg-[#1E293B] p-1 rounded-lg border border-slate-700/50 overflow-x-auto">
        <button 
          onClick={() => setView('injuries')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-md transition whitespace-nowrap ${view === 'injuries' ? 'bg-[#F6C445] text-slate-900 shadow' : 'text-slate-400 hover:text-white'}`}
        >
          Injuries ({injuries.length})
        </button>
        <button 
          onClick={() => setView('timeclock')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-md transition whitespace-nowrap ${view === 'timeclock' ? 'bg-[#F6C445] text-slate-900 shadow' : 'text-slate-400 hover:text-white'}`}
        >
          Time Clock ({timeIssues.length})
        </button>
        <button 
          onClick={() => setView('liability')}
          className={`flex-1 py-2 px-3 text-xs font-bold rounded-md transition whitespace-nowrap ${view === 'liability' ? 'bg-[#F6C445] text-slate-900 shadow' : 'text-slate-400 hover:text-white'}`}
        >
          Prop / Risk ({liabilityReports.length})
        </button>
      </div>

      {/* VIEW: INJURIES */}
      {view === 'injuries' && (
        <div className="space-y-3">
          <div className="flex justify-end">
             <button onClick={() => handleExport(injuries, 'injuries_export')} className="text-[10px] uppercase font-bold text-[#2B6CB0] border border-[#2B6CB0]/30 px-2 py-1 rounded hover:bg-[#2B6CB0]/10">⬇ Export JSON</button>
          </div>
          {injuries.length === 0 && <p className="text-slate-500 text-center py-10 italic">No records found.</p>}
          {injuries.map((inj) => (
            <div key={inj.id} className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30 relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${inj.status === 'Closed' ? 'bg-slate-500' : 'bg-red-500'}`}></div>
              <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-200">{inj.name}</span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full uppercase ${inj.status === 'Closed' ? 'bg-slate-700 text-slate-300' : 'bg-red-900/20 text-red-200 border border-red-500/30'}`}>
                    {inj.status}
                  </span>
              </div>
              <div className="text-xs text-slate-400 flex flex-col gap-0.5">
                  <span>{new Date(inj.createdAt).toLocaleDateString()} • {inj.injuryType}</span>
                  <span className="text-slate-500">{inj.site}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW: TIME CLOCK */}
      {view === 'timeclock' && (
        <div className="space-y-3">
          <div className="flex justify-end">
             <button onClick={() => handleExport(timeIssues, 'timeclock_export')} className="text-[10px] uppercase font-bold text-[#2B6CB0] border border-[#2B6CB0]/30 px-2 py-1 rounded hover:bg-[#2B6CB0]/10">⬇ Export JSON</button>
          </div>
          {timeIssues.length === 0 && <p className="text-slate-500 text-center py-10 italic">No issues found.</p>}
          {timeIssues.map((issue) => (
            <div key={issue.id} className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30 relative">
              <div className="flex justify-between items-center mb-3">
                 <span className="font-bold text-slate-200 text-sm">{new Date(issue.createdAt).toLocaleDateString()}</span>
                 <span className="bg-amber-400/10 border border-amber-400/20 text-amber-200 text-[10px] font-bold px-2 py-1 rounded">{issue.entries?.length || 0} Entries</span>
              </div>
              <div className="text-xs text-slate-500 mb-2">{issue.site}</div>
              <div className="bg-[#0F172A] p-2 rounded border border-slate-700/50 space-y-1">
                  {issue.entries && issue.entries.map((e, idx) => (
                    <div key={idx} className="text-xs text-slate-400 flex justify-between">
                      <span>{e.name}</span>
                      <span className="font-mono text-slate-500">{e.inTime}-{e.outTime}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* VIEW: PROPERTY / RISK (NEW) */}
      {view === 'liability' && (
        <div className="space-y-3">
          <div className="flex justify-end">
             <button onClick={() => handleExport(liabilityReports, 'risk_export')} className="text-[10px] uppercase font-bold text-[#2B6CB0] border border-[#2B6CB0]/30 px-2 py-1 rounded hover:bg-[#2B6CB0]/10">⬇ Export JSON</button>
          </div>
          {liabilityReports.length === 0 && <p className="text-slate-500 text-center py-10 italic">No records found.</p>}
          {liabilityReports.map((report) => (
            <div key={report.id} className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30 relative overflow-hidden">
               <div className={`absolute left-0 top-0 bottom-0 w-1 ${report.injuryInvolved ? 'bg-red-500' : 'bg-indigo-500'}`}></div>
               <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-200 text-sm">{report.incidentType}</span>
                  <span className="text-[9px] text-slate-500 font-mono">{new Date(report.createdAt).toLocaleDateString()}</span>
               </div>
               <div className="text-xs text-slate-400 mb-2">{report.workLocation} {report.locationDetail && `• ${report.locationDetail}`}</div>
               <p className="text-xs text-slate-500 line-clamp-2 italic">"{report.description}"</p>
               {report.injuryInvolved && (
                  <div className="mt-2 text-[10px] font-bold text-red-400 flex items-center gap-1">
                    <span>⚠ INJURY INVOLVED</span>
                  </div>
               )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminScreen;