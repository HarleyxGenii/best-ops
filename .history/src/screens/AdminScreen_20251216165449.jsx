import React, { useState, useEffect } from 'react';
import { getData } from '../data/storage';

const AdminScreen = () => {
  // 1. PIN LOCK LOGIC
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  
  // CHANGE THIS PIN to whatever you want
  const ADMIN_PIN = "2025"; 

  const handleUnlock = (e) => {
    e.preventDefault();
    if (pin === ADMIN_PIN) {
      setIsUnlocked(true);
      setError('');
    } else {
      setError('Incorrect PIN');
      setPin('');
    }
  };

  // 2. DATA LOADING LOGIC
  const [injuries, setInjuries] = useState([]);
  const [timeIssues, setTimeIssues] = useState([]);
  const [view, setView] = useState('injuries'); // 'injuries' or 'timeclock'

  useEffect(() => {
    if (isUnlocked) {
      setInjuries(getData('best_injuries'));
      setTimeIssues(getData('best_timeclock_issues'));
    }
  }, [isUnlocked]);

  // 3. RENDER: LOGIN SCREEN
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-[80vh] p-4">
        <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 shadow-2xl w-full max-w-sm text-center">
          <div className="text-4xl mb-4">🔒</div>
          <h2 className="text-xl font-bold text-white mb-2">Admin Access</h2>
          <p className="text-slate-400 text-sm mb-6">Enter security PIN to view sensitive records.</p>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <input 
              type="password" 
              inputMode="numeric" 
              className="w-full text-center text-2xl tracking-widest p-3 rounded bg-slate-900 border border-slate-600 text-white focus:border-blue-500 outline-none"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={4}
            />
            {error && <div className="text-red-400 text-sm font-bold">{error}</div>}
            <button type="submit" className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded transition">
              UNLOCK
            </button>
          </form>
        </div>
      </div>
    );
  }

  // 4. RENDER: DASHBOARD
  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-white">Command Center</h2>
        <button onClick={() => setIsUnlocked(false)} className="text-xs text-slate-400 border border-slate-600 px-2 py-1 rounded">Lock 🔒</button>
      </div>

      {/* TABS */}
      <div className="flex bg-slate-800 p-1 rounded-lg">
        <button 
          onClick={() => setView('injuries')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'injuries' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}
        >
          Injuries ({injuries.length})
        </button>
        <button 
          onClick={() => setView('timeclock')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'timeclock' ? 'bg-slate-600 text-white shadow' : 'text-slate-400'}`}
        >
          Time Clock ({timeIssues.length})
        </button>
      </div>

      {/* CONTENT: INJURIES */}
      {view === 'injuries' && (
        <div className="space-y-3 animate-fade-in">
          {injuries.length === 0 && <p className="text-slate-500 text-center py-8">No injury records found.</p>}
          {injuries.map((inj) => (
            <div key={inj.id} className="bg-slate-800 p-3 rounded border border-slate-700 shadow-sm relative overflow-hidden">
              <div className={`absolute top-0 left-0 w-1 h-full ${inj.status === 'Closed' ? 'bg-slate-500' : 'bg-red-500'}`}></div>
              <div className="pl-3">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-slate-200">{inj.name}</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border ${inj.status === 'Closed' ? 'border-slate-500 text-slate-500' : 'border-red-500 text-red-400'}`}>
                    {inj.status}
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {new Date(inj.createdAt).toLocaleDateString()} • {inj.injuryType} • {inj.site || 'No Site'}
                </div>
                {inj.wcNumber && <div className="mt-2 text-xs bg-slate-900 p-1 rounded text-emerald-400 inline-block px-2">WC#: {inj.wcNumber}</div>}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* CONTENT: TIME CLOCK */}
      {view === 'timeclock' && (
        <div className="space-y-3 animate-fade-in">
          {timeIssues.length === 0 && <p className="text-slate-500 text-center py-8">No time clock issues found.</p>}
          {timeIssues.map((issue) => (
            <div key={issue.id} className="bg-slate-800 p-3 rounded border border-slate-700 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-1 h-full bg-amber-500"></div>
              <div className="pl-3">
                <div className="flex justify-between">
                  <span className="font-bold text-slate-200">{new Date(issue.createdAt).toLocaleDateString()}</span>
                  <span className="text-xs text-amber-400 font-bold">{issue.entries?.length || 0} Manual Entries</span>
                </div>
                <div className="mt-2 space-y-1">
                  {issue.entries && issue.entries.map((e, idx) => (
                    <div key={idx} className="text-xs text-slate-400 flex justify-between bg-slate-900/50 p-1 rounded">
                      <span>{e.name}</span>
                      <span className="font-mono">{e.inTime}-{e.outTime}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminScreen;