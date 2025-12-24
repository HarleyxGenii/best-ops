import React, { useState } from 'react';
import { SMS_TEMPLATES } from '../data/templates';

const TemplatesScreen = () => {
  // Simple state for "fill in the blanks"
  const [vars, setVars] = useState({ name: '', location: '', address: '' });

  const fillTemplate = (text) => {
    return text
      .replace('[Name]', vars.name || '___')
      .replace('[Clinic Name]', vars.location || '___')
      .replace('[Address]', vars.address || '___');
  };

  const copyToClip = (text) => {
    navigator.clipboard.writeText(fillTemplate(text));
    alert("Copied to clipboard!");
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <h2 className="text-xl font-bold text-emerald-400">Message Templates</h2>

      {/* Variables Input */}
      <div className="bg-slate-800 p-3 rounded border border-slate-700 space-y-2">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Fill Blanks (Optional)</h3>
        <input className="w-full p-2 rounded bg-slate-900 border border-slate-600 text-white text-sm" 
          placeholder="Employee Name" onChange={e => setVars({...vars, name: e.target.value})} />
        <div className="flex gap-2">
          <input className="w-1/2 p-2 rounded bg-slate-900 border border-slate-600 text-white text-sm" 
            placeholder="Clinic/Loc" onChange={e => setVars({...vars, location: e.target.value})} />
           <input className="w-1/2 p-2 rounded bg-slate-900 border border-slate-600 text-white text-sm" 
            placeholder="Address" onChange={e => setVars({...vars, address: e.target.value})} />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {SMS_TEMPLATES.map(t => (
          <div key={t.id} className="bg-slate-800 p-4 rounded border border-slate-700 shadow-sm">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-emerald-200">{t.label}</span>
              <button onClick={() => copyToClip(t.text)} className="text-xs bg-emerald-900 text-emerald-400 px-2 py-1 rounded border border-emerald-700">COPY</button>
            </div>
            <p className="text-slate-400 text-sm italic">"{fillTemplate(t.text)}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// THIS LINE WAS LIKELY MISSING
export default TemplatesScreen;