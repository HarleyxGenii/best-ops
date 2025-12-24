import React, { useState } from 'react';
import { saveInjury } from '../data/storage';

const InjuryScreen = () => {
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    injuryType: 'Strain',
    status: 'Open',     
    witness: '',         
    supervisorNotified: false,
    nurseTriage: false,  // New Field
    wcNumber: '',        // New Field
    notes: '',
  });

  const handleSave = () => {
    if(!formData.name) return alert("Name required");
    saveInjury(formData);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
    // Optional: Reset form or keep it
  };

  const generateReport = () => {
    return `INCIDENT REPORT\nName: ${formData.name}\nType: ${formData.injuryType}\nStatus: ${formData.status}\nNurse Triage Called: ${formData.nurseTriage ? 'Yes' : 'No'}\nWC #: ${formData.wcNumber || 'N/A'}\nNotes: ${formData.notes}`;
  };

  const handleEmail = () => {
    window.location.href = `mailto:safety@best-ops.com?subject=Injury Report: ${formData.name}&body=${encodeURIComponent(generateReport())}`;
  };

  return (
    <div className="p-4 space-y-4 pb-20">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-red-400">New Injury Case</h2>
        {saved && <span className="text-green-400 text-sm font-bold animate-pulse">✓ Saved</span>}
      </div>
      
      {/* SECTION 1: INTAKE */}
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Intake Details</h3>
        <input 
          className="w-full p-2 rounded bg-slate-900 border border-slate-600 text-white" 
          placeholder="Employee Name *"
          value={formData.name}
          onChange={e => setFormData({...formData, name: e.target.value})}
        />
        <div className="grid grid-cols-2 gap-2">
          <select 
            className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
            value={formData.injuryType}
            onChange={e => setFormData({...formData, injuryType: e.target.value})}
          >
            <option value="Strain">Strain</option>
            <option value="Sprain">Sprain</option>
            <option value="Cut">Cut/Laceration</option>
            <option value="Fall">Slip/Fall</option>
          </select>
          <select 
            className="p-2 rounded bg-slate-900 border border-slate-600 text-white"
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
      <div className="bg-slate-800 p-4 rounded-lg border border-slate-700 space-y-3">
        <h3 className="text-xs font-bold text-slate-500 uppercase">Follow-Up Actions</h3>
        
        <div className="flex items-center justify-between p-2 bg-slate-900 rounded border border-slate-600">
          <span className="text-sm">Nurse Triage Contacted?</span>
          <input 
            type="checkbox" 
            className="h-5 w-5 accent-blue-500"
            checked={formData.nurseTriage}
            onChange={e => setFormData({...formData, nurseTriage: e.target.checked})}
          />
        </div>

        <input 
          className="w-full p-2 rounded bg-slate-900 border border-slate-600 text-white" 
          placeholder="Workers Comp Report #"
          value={formData.wcNumber}
          onChange={e => setFormData({...formData, wcNumber: e.target.value})}
        />
        
        <textarea 
          className="w-full p-2 rounded bg-slate-900 border border-slate-600 text-white" 
          rows="3" 
          placeholder="Additional Notes..."
          value={formData.notes}
          onChange={e => setFormData({...formData, notes: e.target.value})}
        />
      </div>

      {/* ACTIONS */}
      <button onClick={handleSave} className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold p-3 rounded shadow-lg">
        SAVE RECORD
      </button>

      <div className="flex gap-2">
        <button onClick={handleEmail} className="flex-1 bg-slate-700 border border-slate-600 p-2 rounded text-slate-300 hover:text-white">✉ Email</button>
        <button className="flex-1 bg-slate-700 border border-slate-600 p-2 rounded text-slate-300 hover:text-white">💬 SMS</button>
      </div>
    </div>
  );
};

export default InjuryScreen;