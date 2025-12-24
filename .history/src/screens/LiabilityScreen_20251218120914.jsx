import React, { useState } from 'react';
import { saveLiabilityReport } from '../data/storage';
import { WORK_LOCATIONS } from '../data/locations';

const LiabilityScreen = ({ setCurrentScreen, globalLocation }) => {
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    site: globalLocation === 'ALL' ? '' : globalLocation, // Auto-fill
    type: 'Property Damage',
    employeeName: '',
    description: '',
    location: '', // This is the specific aisle/yard area
    injuryInvolved: false,
    clientNotified: false,
    witness: '',
    equipmentId: '',
    policeReport: ''
  });

  const handleSave = () => {
    if(!formData.site) return alert("Please select a Work Location before saving.");
    if(!formData.description || !formData.type) return alert("Please fill in Description and Type");
    
    saveLiabilityReport(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const generateReport = () => {
    return `LIABILITY REPORT\nSite: ${formData.site}\nType: ${formData.type}\nEmployee: ${formData.employeeName || 'Unknown'}\nSpecific Area: ${formData.location}\nInjury Involved: ${formData.injuryInvolved ? 'YES' : 'No'}\nClient Notified: ${formData.clientNotified ? 'Yes' : 'No'}\n\nDetails: ${formData.description}\n\nEquipment ID: ${formData.equipmentId}\nWitness: ${formData.witness}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:risk@best-ops.com?subject=Liability Report: ${formData.type}&body=${encodeURIComponent(generateReport())}`;
  };

  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="flex justify-between items-center">
        <h2 className="text-lg font-bold text-slate-200 uppercase tracking-wide border-l-4 border-indigo-500 pl-2">Property & Liability</h2>
        {saved && <span className="text-emerald-400 text-sm font-bold animate-pulse">✓ Saved</span>}
      </div>

      {/* 1. INCIDENT BASICS */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
        <label className="text-[10px] font-bold text-slate-500 uppercase">Incident Type</label>
        
        {/* WORK LOCATION SELECTOR */}
        <select 
          className="w-full p-3 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 text-sm"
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

        <select 
            className="w-full p-3 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 text-sm"
            value={formData.type}
            onChange={e => setFormData({...formData, type: e.target.value})}
        >
            <option>Property Damage</option>
            <option>Forklift Incident</option>
            <option>Pallet Jack Failure</option>
            <option>Vehicle Accident (Work)</option>
            <option>Vehicle Accident (Personal)</option>
            <option>Near Miss (Safety Hazard)</option>
        </select>

        <input 
          className="w-full p-3 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600 text-sm" 
          placeholder="Employee(s) Involved (or 'Unknown')"
          value={formData.employeeName}
          onChange={e => setFormData({...formData, employeeName: e.target.value})}
        />
        
        <input 
          className="w-full p-3 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600 text-sm" 
          placeholder="Specific Area (Aisle, Dock, Yard...)"
          value={formData.location}
          onChange={e => setFormData({...formData, location: e.target.value})}
        />
      </div>

      {/* 2. CRITICAL QUESTIONS */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
         
         <div className="flex items-center justify-between p-3 bg-red-900/20 border border-red-500/30 rounded">
            <span className="text-red-300 font-bold text-sm">Was anyone injured?</span>
            <div className="flex gap-2">
                <button 
                    onClick={() => setFormData({...formData, injuryInvolved: false})}
                    className={`px-3 py-1 rounded text-xs font-bold transition ${!formData.injuryInvolved ? 'bg-red-500 text-white' : 'bg-transparent text-red-500 border border-red-500'}`}
                >NO</button>
                <button 
                    onClick={() => setFormData({...formData, injuryInvolved: true})}
                    className={`px-3 py-1 rounded text-xs font-bold transition ${formData.injuryInvolved ? 'bg-red-500 text-white' : 'bg-transparent text-red-500 border border-red-500'}`}
                >YES</button>
            </div>
         </div>

         {formData.injuryInvolved && (
             <button 
                onClick={() => setCurrentScreen('injury')}
                className="w-full bg-red-600 hover:bg-red-500 text-white font-bold p-3 rounded shadow-lg animate-pulse text-sm"
             >
                ⚠ GO TO INJURY REPORT SCREEN
             </button>
         )}

         <div className="flex items-center justify-between p-2">
            <span className="text-slate-300 text-sm">Client Notified?</span>
            <input 
                type="checkbox" 
                className="w-5 h-5 accent-indigo-500"
                checked={formData.clientNotified}
                onChange={e => setFormData({...formData, clientNotified: e.target.checked})}
            />
         </div>
      </div>

      {/* 3. DETAILS */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
        <textarea 
          className="w-full p-3 rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600 text-sm" 
          rows="3" 
          placeholder="Describe what happened..."
          value={formData.description}
          onChange={e => setFormData({...formData, description: e.target.value})}
        />
        
        <div className="grid grid-cols-2 gap-2">
            <input 
            className="w-full p-2 text-sm rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600" 
            placeholder="Witness Name"
            value={formData.witness}
            onChange={e => setFormData({...formData, witness: e.target.value})}
            />
            <input 
            className="w-full p-2 text-sm rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600" 
            placeholder="Equip ID / Asset #"
            value={formData.equipmentId}
            onChange={e => setFormData({...formData, equipmentId: e.target.value})}
            />
        </div>

        {formData.type.includes('Vehicle') && (
            <input 
            className="w-full p-2 text-sm rounded bg-[#0F172A] border border-slate-700 text-slate-200 outline-none focus:border-indigo-500 placeholder-slate-600" 
            placeholder="Police Report #"
            value={formData.policeReport}
            onChange={e => setFormData({...formData, policeReport: e.target.value})}
            />
        )}
      </div>

      {/* ACTIONS */}
      <button onClick={handleSave} className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold p-3 rounded shadow-lg shadow-indigo-900/50 transition">
        SAVE INCIDENT
      </button>

      <div className="flex gap-2">
        <button onClick={handleEmail} className="flex-1 bg-[#1E293B] border border-slate-700 p-2 rounded text-slate-400 hover:text-white transition">✉ Email Draft</button>
        <button onClick={() => {navigator.clipboard.writeText(generateReport()); alert('Copied');}} className="flex-1 bg-[#1E293B] border border-slate-700 p-2 rounded text-slate-400 hover:text-white transition">📋 Copy Text</button>
      </div>
    </div>
  );
};

export default LiabilityScreen;