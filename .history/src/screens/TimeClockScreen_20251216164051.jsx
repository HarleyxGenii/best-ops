import React, { useState } from 'react';
import { saveTimeClockIssue } from '../data/storage';

const TimeClockScreen = () => {
  const [entries, setEntries] = useState([]);
  const [currentEntry, setCurrentEntry] = useState({ name: '', inTime: '', outTime: '' });
  
  const addEntry = () => {
    if(!currentEntry.name) return;
    setEntries([...entries, currentEntry]);
    setCurrentEntry({ name: '', inTime: '', outTime: '' });
  };

  const handleSaveReport = () => {
    if(entries.length === 0) return alert("No entries to save");
    saveTimeClockIssue({
      type: 'Manual Entry Batch',
      entries: entries,
      notes: 'Time clock outage reported'
    });
    alert("Saved & Ready for Payroll");
    setEntries([]); // Clear
  };

  const copyReport = () => {
    const text = entries.map(e => `${e.name}: ${e.inTime} - ${e.outTime}`).join('\n');
    navigator.clipboard.writeText("Time Clock Manual Entries:\n" + text);
    alert("Copied to clipboard!");
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <h2 className="text-xl font-bold text-amber-400">Time Clock Issue</h2>
      
      <div className="bg-amber-900/20 p-4 rounded border border-amber-900/50 text-amber-200 text-sm">
        <span className="font-bold">⚠ Clock System Down?</span>
        <p>Use this form to log manual hours. Data saves to local storage for payroll.</p>
      </div>

      {/* Entry Form */}
      <div className="bg-slate-800 p-4 rounded border border-slate-700 space-y-3">
        <input 
          className="w-full p-2 rounded bg-slate-900 border border-slate-600 text-white"
          placeholder="Employee Name"
          value={currentEntry.name}
          onChange={e => setCurrentEntry({...currentEntry, name: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-2">
          <input type="time" className="p-2 rounded bg-slate-900 border border-slate-600 text-white" 
            value={currentEntry.inTime} onChange={e => setCurrentEntry({...currentEntry, inTime: e.target.value})}
          />
          <input type="time" className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
            value={currentEntry.outTime} onChange={e => setCurrentEntry({...currentEntry, outTime: e.target.value})}
          />
        </div>
        <button onClick={addEntry} className="w-full bg-slate-700 p-2 rounded font-bold text-slate-200 hover:bg-slate-600">
          + Add Line Item
        </button>
      </div>

      {/* Review List */}
      {entries.length > 0 && (
        <div className="space-y-2">
          <h3 className="font-bold text-slate-400">Review Entries ({entries.length})</h3>
          {entries.map((e, idx) => (
            <div key={idx} className="flex justify-between bg-slate-800 p-2 rounded border border-slate-700 text-sm">
              <span>{e.name}</span>
              <span className="font-mono text-slate-400">{e.inTime} - {e.outTime}</span>
            </div>
          ))}
          <div className="flex gap-2 pt-2">
            <button onClick={handleSaveReport} className="flex-1 bg-green-600 p-3 rounded font-bold text-white hover:bg-green-500">Save Record</button>
            <button onClick={copyReport} className="bg-slate-700 p-3 rounded font-bold text-white">Copy</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimeClockScreen;