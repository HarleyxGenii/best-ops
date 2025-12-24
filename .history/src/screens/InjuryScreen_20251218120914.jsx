import React, { useState } from 'react';
import { saveInjury } from '../data/storage';
import { WORK_LOCATIONS } from '../data/locations';

const InjuryScreen = ({ globalLocation }) => {
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    site: globalLocation === 'ALL' ? '' : globalLocation, // Auto-fill
    name: '',
    injuryType: 'Strain',
    status: 'Open',     
    witness: '',         
    supervisorNotified: false,
    nurseTriage: false,
    wcNumber: '',
    notes: '',
  });

  const handleSave = () => {
    if(!formData.site) return alert("Please select a Work Location before saving.");
    if(!formData.name) return alert("Employee Name required");
    
    saveInjury(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const generateReport = () => {
    return `INCIDENT REPORT\nSite: ${formData.site}\nName: ${formData.name}\nType: ${formData.injuryType}\nStatus: ${formData.status}\nNurse Triage Called: ${formData.nurseTriage ? 'Yes' : 'No'}\nWC #: ${formData.wcNumber || 'N/A'}\nNotes: ${formData.notes}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:safety@best-ops.com?subject=Injury Report: ${formData.name}&body=${encodeURIComponent(generateReport())}`;
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-200 uppercase tracking-wide border-l-4 border-red-500 pl-2">New Injury Case</h2>
        {saved && <span className="text-emerald-400 text-sm font-bold animate-pulse">✓ Saved</span>}
      </div>
      
      {/* SECTION 1: INTAKE */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Intake Details</h3>
        
        {/* WORK LOCATION SELECTOR */}
        <select 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm"
          value={formData.site}
          onChange={e => setFormData({...formData, site: e.target.value})}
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

        <input 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm placeholder-slate-600"
          placeholder="Employee Name *"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-2">
          <select 
            className="p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm"
            value={formData.injuryType}
            onChange={e => setFormData({...formData, injuryType: e.target.value})}
          >
            <option value="Strain">Strain</option>
            <option value="Sprain">Sprain</option>
            <option value="Cut">Cut/Laceration</option>
            <option value="Fall">Slip/Fall</option>
          </select>
          <select 
            className="p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm"
            value={formData.status}
            onChange={e => setFormData({...formData, status: e.target.value})}
          >
            <option value="Open">Status: Open</option>
            <option value="Triage Called">Triage Called</option>
            <option value="Report # Received">Report # Received</option>
            <option value="Closed">Closed</option>
          </select>
        </div>
      </div>

      {/* SECTION 2: FOLLOW UP */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Follow-Up Actions</h3>
        
        <div className="flex items-center justify-between p-2.5 bg-[#0F172A] rounded border border-slate-700">
          <span className="text-sm text-slate-300">Nurse Triage Contacted?</span>
          <input 
            type="checkbox" 
            className="h-5 w-5 accent-blue-600"
            checked={formData.nurseTriage}
            onChange={e => setFormData({...formData, nurseTriage: e.target.checked})}
          />
        </div>

        <input 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm placeholder-slate-600"
          placeholder="Workers Comp Report #"
          value={formData.wcNumber}
          onChange={e => setFormData({...formData, wcNumber: e.target.value})}
        />
        
        <textarea 
          className="w-full p-2.5 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-blue-500 text-sm placeholder-slate-600"
          rows="3" 
          placeholder="Additional Notes..."
          value={formData.notes}
          onChange={e => setFormData({...formData, notes: e.target.value})}
        />
      </div>

      {/* ACTIONS */}
      <button onClick={handleSave} className="w-full bg-[#2B6CB0] hover:bg-blue-600 text-white font-bold p-3 rounded shadow-lg transition">
        SAVE RECORD
      </button>

      <div className="flex gap-2">
        <button onClick={handleEmail} className="flex-1 bg-[#1E293B] border border-slate-700 p-2 rounded text-slate-400 hover:text-white transition">✉ Email</button>
        <button className="flex-1 bg-[#1E293B] border border-slate-700 p-2 rounded text-slate-400 hover:text-white transition">💬 SMS</button>
      </div>
    </div>
  );
};

export default InjuryScreen;