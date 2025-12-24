import React, { useState, useEffect } from 'react';
import { getData } from '../data/storage';

const AdminScreen = () => {
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  
  const ADMIN_PIN = "2025"; 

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

  const [injuries, setInjuries] = useState([]);
  const [timeIssues, setTimeIssues] = useState([]);
  const [view, setView] = useState('injuries'); 

  useEffect(() => {
    if (isUnlocked) {
      setInjuries(getData('best_injuries'));
      setTimeIssues(getData('best_timeclock_issues'));
    }
  }, [isUnlocked]);

  // LOCKED STATE
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-6">
        <div className="bg-blue-900/20 backdrop-blur-md p-8 rounded-2xl border border-white/10 shadow-2xl w-full max-w-sm text-center">
          <div className="bg-white/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl border border-white/20">🔒</div>
          <h2 className="text-xl font-bold text-white mb-2">Admin Access</h2>
          <p className="text-blue-200 text-sm mb-6">Security Clearance Required</p>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <input 
              type="password" 
              inputMode="numeric" 
              className="w-full text-center text-3xl tracking-[0.5em] p-4 rounded-lg bg-[#0f172a] border border-blue-900 text-white focus:border-yellow-400 focus:ring-1 focus:ring-yellow-400 outline-none transition"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={4}
            />
            {error && <div className="text-red-400 text-xs font-bold uppercase tracking-wide animate-pulse">{error}</div>}
            <button type="submit" className="w-full bg-yellow-400 hover:bg-yellow-300 text-slate-900 font-bold p-4 rounded-lg transition shadow-lg">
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
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-white uppercase tracking-wide border-l-4 border-yellow-400 pl-2">System Records</h2>
        <button onClick={() => setIsUnlocked(false)} className="text-xs text-red-300 font-bold bg-red-900/30 border border-red-500/50 px-3 py-1 rounded-full hover:bg-red-900/50 transition">Lock 🔒</button>
      </div>

      <div className="flex bg-blue-900/40 p-1 rounded-lg border border-white/10">
        <button 
          onClick={() => setView('injuries')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'injuries' ? 'bg-yellow-400 text-slate-900 shadow' : 'text-blue-300 hover:text-white'}`}
        >
          Injuries
        </button>
        <button 
          onClick={() => setView('timeclock')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'timeclock' ? 'bg-yellow-400 text-slate-900 shadow' : 'text-blue-300 hover:text-white'}`}
        >
          Time Clock
        </button>
      </div>

      {view === 'injuries' && (
        <div className="space-y-3">
          {injuries.length === 0 && <p className="text-blue-300 text-center py-10 italic">No records found.</p>}
          {injuries.map((inj) => (
            <div key={inj.id} className="bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10 relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${inj.status === 'Closed' ? 'bg-slate-500' : 'bg-red-500'}`}></div>
              <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-white">{inj.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${inj.status === 'Closed' ? 'bg-slate-700 text-slate-300' : 'bg-red-900/50 text-red-200 border border-red-500/30'}`}>
                    {inj.status}
                  </span>
              </div>
              <div className="text-xs text-blue-300 flex flex-col gap-1">
                  <span>{new Date(inj.createdAt).toLocaleDateString()} • {inj.injuryType}</span>
                  <span>Site: {inj.site || 'N/A'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'timeclock' && (
        <div className="space-y-3">
          {timeIssues.length === 0 && <p className="text-blue-300 text-center py-10 italic">No issues found.</p>}
          {timeIssues.map((issue) => (
            <div key={issue.id} className="bg-white/5 backdrop-blur-sm p-4 rounded-lg border border-white/10 shadow-sm relative">
              <div className="flex justify-between items-center mb-3">
                 <span className="font-bold text-white text-sm">{new Date(issue.createdAt).toLocaleDateString()}</span>
                 <span className="bg-yellow-400/20 border border-yellow-400/50 text-yellow-200 text-xs font-bold px-2 py-1 rounded">{issue.entries?.length || 0} Entries</span>
              </div>
              <div className="bg-black/20 p-2 rounded border border-white/5 space-y-1">
                  {issue.entries && issue.entries.map((e, idx) => (
                    <div key={idx} className="text-xs text-blue-200 flex justify-between">
                      <span>{e.name}</span>
                      <span className="font-mono text-blue-400">{e.inTime}-{e.outTime}</span>
                    </div>
                  ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminScreen;