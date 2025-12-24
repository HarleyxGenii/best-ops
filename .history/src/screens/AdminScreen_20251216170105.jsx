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

  // LOGIN SCREEN (The "Bank" Look)
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-6 bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-sm text-center border border-gray-100">
          <div className="bg-blue-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl">🔒</div>
          <h2 className="text-xl font-bold text-[#1e3a8a] mb-2">Admin Access</h2>
          <p className="text-gray-500 text-sm mb-6">Enter your secure PIN to view employee records.</p>
          
          <form onSubmit={handleUnlock} className="space-y-4">
            <input 
              type="password" 
              inputMode="numeric" 
              className="w-full text-center text-3xl tracking-[0.5em] p-4 rounded-lg bg-gray-50 border border-gray-300 text-slate-800 focus:border-[#1e3a8a] focus:ring-2 focus:ring-blue-100 outline-none transition"
              placeholder="••••"
              value={pin}
              onChange={(e) => setPin(e.target.value)}
              maxLength={4}
            />
            {error && <div className="text-red-500 text-xs font-bold uppercase tracking-wide animate-pulse">{error}</div>}
            <button type="submit" className="w-full bg-[#1e3a8a] hover:bg-blue-900 text-white font-bold p-4 rounded-lg transition shadow-lg shadow-blue-900/20">
              UNLOCK DASHBOARD
            </button>
          </form>
        </div>
      </div>
    );
  }

  // DASHBOARD
  return (
    <div className="p-4 space-y-4 pb-24 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-bold text-slate-700 uppercase tracking-wide">System Records</h2>
        <button onClick={() => setIsUnlocked(false)} className="text-xs text-red-500 font-bold bg-red-50 px-3 py-1 rounded-full hover:bg-red-100 transition">Lock Session 🔒</button>
      </div>

      <div className="flex bg-white p-1 rounded-lg border border-gray-200 shadow-sm">
        <button 
          onClick={() => setView('injuries')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'injuries' ? 'bg-[#1e3a8a] text-white shadow' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Injuries
        </button>
        <button 
          onClick={() => setView('timeclock')}
          className={`flex-1 py-2 text-sm font-bold rounded-md transition ${view === 'timeclock' ? 'bg-[#1e3a8a] text-white shadow' : 'text-gray-400 hover:text-gray-600'}`}
        >
          Time Clock
        </button>
      </div>

      {view === 'injuries' && (
        <div className="space-y-3">
          {injuries.length === 0 && <p className="text-gray-400 text-center py-10 italic">No records found.</p>}
          {injuries.map((inj) => (
            <div key={inj.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative overflow-hidden">
              <div className={`absolute left-0 top-0 bottom-0 w-1 ${inj.status === 'Closed' ? 'bg-gray-300' : 'bg-red-500'}`}></div>
              <div className="flex justify-between items-start mb-1">
                  <span className="font-bold text-slate-800">{inj.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${inj.status === 'Closed' ? 'bg-gray-100 text-gray-500' : 'bg-red-50 text-red-600'}`}>
                    {inj.status}
                  </span>
              </div>
              <div className="text-xs text-gray-500 flex flex-col gap-1">
                  <span>{new Date(inj.createdAt).toLocaleDateString()} • {inj.injuryType}</span>
                  <span>Site: {inj.site || 'N/A'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {view === 'timeclock' && (
        <div className="space-y-3">
          {timeIssues.length === 0 && <p className="text-gray-400 text-center py-10 italic">No issues found.</p>}
          {timeIssues.map((issue) => (
            <div key={issue.id} className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm relative">
              <div className="flex justify-between items-center mb-3">
                 <span className="font-bold text-slate-700 text-sm">{new Date(issue.createdAt).toLocaleDateString()}</span>
                 <span className="bg-amber-100 text-amber-700 text-xs font-bold px-2 py-1 rounded">{issue.entries?.length || 0} Entries</span>
              </div>
              <div className="bg-gray-50 p-2 rounded border border-gray-100 space-y-1">
                  {issue.entries && issue.entries.map((e, idx) => (
                    <div key={idx} className="text-xs text-slate-600 flex justify-between">
                      <span>{e.name}</span>
                      <span className="font-mono text-gray-400">{e.inTime}-{e.outTime}</span>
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