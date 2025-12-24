import React, { useState } from 'react';
import { saveTimeClockIssue } from '../data/storage';
import { WORK_LOCATIONS } from '../data/locations';

const TimeClockScreen = ({ globalLocation }) => {
  const [site, setSite] = useState(globalLocation === 'ALL' ? '' : globalLocation);
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState({ name: '', inTime: '', outTime: '' });
  
  const addEntry = () => {
    if(!currentEntry.name) return;
    setEntries([...entries, currentEntry]);
    setCurrentEntry({ name: '', inTime: '', outTime: '' });
  };

  const handleSaveReport = () => {
    if(!site) return alert("Please select a Work Location before saving.");
    if(entries.length === 0) return alert("No entries to save");
    
    saveTimeClockIssue({
      type: 'Manual Entry Batch',
      site: site,
      entries: entries,
      notes: 'Time clock outage reported'
    });
    alert("Saved & Ready for Payroll");
    setEntries([]); 
  };

  const copyReport = () => {
    const text = `SITE: ${site}\n` + entries.map(e => `${e.name}: ${e.inTime} - ${e.outTime}`).join('\n');
    navigator.clipboard.writeText("Time Clock Manual Entries:\n" + text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <h2 className="text-lg font-bold text-amber-400 uppercase tracking-wide border-l-4 border-amber-500 pl-2">Time Clock Issue</h2>
      
      <div className="bg-amber-900/20 p-4 rounded border border-amber-500/30 text-amber-200 text-sm">
        <span className="font-bold">⚠ Clock System Down?</span>
        <p className="opacity-80">Use this form to log manual hours. Data saves to local storage.</p>
      </div>

      {/* WORK LOCATION */}
      <div className="bg-[#1E293B] p-4 rounded border border-slate-700/50">
        <label className="text-[10px] font-bold text-slate-500 uppercase block mb-2">Work Location</label>
        <select 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-amber-500 text-sm"
          value={site}
          onChange={e => setSite(e.target.value)}
        >
          <option value="">Select Work Location...</option>
          {Object.entries(WORK_LOCATIONS).map(([state, cities]) => (
            <optgroup key={state} label={state}>
              {cities.map(city => (
                <option key={city} value={city}>{city}</option>
              ))}
            </optgroup>
          ))}
        </select>
      </div>

      {/* Entry Form */}
      <div className="bg-[#1E293B] p-4 rounded border border-slate-700/50 space-y-3">
        <input 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-amber-500 placeholder-slate-600 text-sm"
          placeholder="Employee Name"
          value={currentEntry.name}
          onChange={e => setCurrentEntry({...currentEntry, name: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-2">
          <input type="time" className="p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-amber-500 text-sm" 
            value={currentEntry.inTime} onChange={e => setCurrentEntry({...currentEntry, inTime: e.target.value})}
          />
          <input type="time" className="p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-amber-500 text-sm"
            value={currentEntry.outTime} onChange={e => setCurrentEntry({...currentEntry, outTime: e.target.value})}
          />
        </div>
        <button onClick={addEntry} className="w-full bg-[#334155] p-2 rounded font-bold text-slate-200 hover:bg-[#475569] transition text-sm">
          + Add Line Item
        </button>
      </div>

      {/* Review List */}
      {entries.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-bold text-slate-400 text-xs uppercase tracking-widest">Review Entries ({entries.length})</h3>
          {entries.map((e, idx) => (
            <div key={idx} className="flex justify-between bg-[#1E293B] p-3 rounded border border-slate-700/50 text-sm">
              <span className="text-slate-200">{e.name}</span>
              <span className="font-mono text-amber-400">{e.inTime} - {e.outTime}</span>
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <button onClick={handleSaveReport} className="flex-1 bg-emerald-600 p-3 rounded font-bold text-white hover:bg-emerald-500 transition shadow-lg">Save Record</button>
            <button onClick={copyReport} className="bg-[#1E293B] border border-slate-700 p-3 rounded font-bold text-slate-300 hover:text-white transition">Copy</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeClockScreen;