import React, { useState } from 'react';
import { SMS_TEMPLATES } from '../data/templates';

const HrTemplatesScreen = () => {
  // PIN Logic (Duplicated from AdminScreen for isolation)
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');
  const ADMIN_PIN = "2025"; 

  // Template State
  const [vars, setVars] = useState({ name: '', location: '', address: '' });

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

  // LOCKED VIEW
  if (!isUnlocked) {
    return (
      <div className="flex flex-col items-center justify-center h-[70vh] p-6">
        <div className="bg-[#1E293B] p-8 rounded-2xl border border-slate-700/50 shadow-2xl w-full max-w-sm text-center">
          <div className="bg-[#0F172A] w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl border border-slate-700">🔒</div>
          <h2 className="text-xl font-bold text-slate-200 mb-2">HR Access Only</h2>
          <p className="text-slate-500 text-sm mb-6">Enter Admin PIN to access message templates.</p>
          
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
              UNLOCK TEMPLATES
            </button>
          </form>
        </div>
      </div>
    );
  }

  // UNLOCKED VIEW
  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center mb-2">
         <h2 className="text-lg font-bold text-emerald-400 uppercase tracking-wide border-l-4 border-emerald-500 pl-2">HR Message Templates</h2>
         <button onClick={() => setIsUnlocked(false)} className="text-xs text-red-400 font-bold bg-red-900/20 border border-red-500/30 px-3 py-1 rounded-full hover:bg-red-900/40 transition">Lock 🔒</button>
      </div>

      {/* Variables Input */}
      <div className="bg-[#1E293B] p-3 rounded border border-slate-700/50 space-y-2">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Fill Blanks (Optional)</h3>
        <input className="w-full p-2 rounded bg-[#0F172A] border border-slate-700 text-slate-200 text-xs outline-none focus:border-emerald-500" 
          placeholder="Employee Name" onChange={e => setVars({...vars, name: e.target.value})} />
        <div className="flex gap-2">
          <input className="w-1/2 p-2 rounded bg-[#0F172A] border border-slate-700 text-slate-200 text-xs outline-none focus:border-emerald-500" 
            placeholder="Clinic/Loc" onChange={e => setVars({...vars, location: e.target.value})} />
           <input className="w-1/2 p-2 rounded bg-[#0F172A] border border-slate-700 text-slate-200 text-xs outline-none focus:border-emerald-500" 
            placeholder="Address" onChange={e => setVars({...vars, address: e.target.value})} />
        </div>
      </div>

      {/* List */}
      <div className="space-y-3">
        {SMS_TEMPLATES.map(t => (
          <div key={t.id} className="bg-[#1E293B] p-4 rounded border border-slate-700/50 shadow-sm hover:border-emerald-500/30 transition">
            <div className="flex justify-between mb-2">
              <span className="font-bold text-emerald-400 text-sm">{t.label}</span>
              <button onClick={() => copyToClip(t.text)} className="text-[10px] bg-emerald-900/20 text-emerald-400 px-2 py-1 rounded border border-emerald-500/30 hover:bg-emerald-900/40 uppercase font-bold tracking-wide">COPY</button>
            </div>
            <p className="text-slate-400 text-xs italic leading-relaxed">"{fillTemplate(t.text)}"</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HrTemplatesScreen;