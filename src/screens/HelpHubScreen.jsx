import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Clock, FileText, AlertTriangle, ClipboardList, User } from 'lucide-react';
import { HQ_PHONE } from '../data/constants';

const HelpHubScreen = ({ setCurrentScreen, globalLocation }) => {
  // Persistence for Employee Name
  const [employeeName, setEmployeeName] = useState(() => {
    return localStorage.getItem('best_employee_name') || '';
  });

  useEffect(() => {
    localStorage.setItem('best_employee_name', employeeName);
  }, [employeeName]);

  const locationDisplay = globalLocation === 'ALL' ? '[Work Location]' : globalLocation;
  const nameDisplay = employeeName || '[Employee Name]';

  // Helper to generate SMS links
  const sendSMS = (message) => {
    const body = encodeURIComponent(message);
    window.location.href = `sms:${HQ_PHONE}?&body=${body}`;
  };

  const callHQ = () => {
    window.location.href = `tel:${HQ_PHONE}`;
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      
      {/* 1. CONTEXT INPUTS */}
      <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/50 space-y-3">
        <h2 className="text-lg font-bold text-slate-200">Get Help</h2>
        <p className="text-xs text-slate-500">If you need help during your shift, use the options below.</p>
        
        <div className="grid grid-cols-1 gap-3 pt-2">
            <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Your Name</label>
                <div className="flex items-center bg-[#0F172A] border border-slate-700 rounded-md px-3">
                    <User size={14} className="text-slate-500 mr-2" />
                    <input 
                        className="bg-transparent text-slate-200 text-sm py-2 w-full outline-none placeholder-slate-600"
                        placeholder="Enter your name..."
                        value={employeeName}
                        onChange={(e) => setEmployeeName(e.target.value)}
                    />
                </div>
            </div>
            <div>
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block mb-1">Current Site</label>
                <div className="bg-[#0F172A] border border-slate-700/50 text-slate-400 text-sm py-2 px-3 rounded-md">
                    {globalLocation === 'ALL' ? 'Select site on Home Screen' : globalLocation}
                </div>
            </div>
        </div>
      </div>

      {/* 2. HELP CARDS */}
      <div className="space-y-3">
        
        {/* Card 1: Clock Issues */}
        <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
                <Clock size={16} className="text-amber-400" /> I can't clock in
            </h3>
            <div className="grid grid-cols-1 gap-2">
                <button 
                    onClick={() => setCurrentScreen('timeclock')}
                    className="w-full bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    Report Clock Issue in App
                </button>
                <div className="flex gap-2">
                    <button 
                        onClick={() => sendSMS(`Hi BEST Ops, this is ${nameDisplay}. I'm at ${locationDisplay}. I can't clock in. Please advise.`)}
                        className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                    >
                        <MessageSquare size={14} /> Text HQ
                    </button>
                    <button 
                        onClick={callHQ}
                        className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                    >
                        <Phone size={14} /> Call HQ
                    </button>
                </div>
            </div>
        </div>

        {/* Card 2: Injury */}
        <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
                <AlertTriangle size={16} className="text-red-400" /> I got hurt / feel pain
            </h3>
            <div className="grid grid-cols-1 gap-2">
                <button 
                    onClick={() => setCurrentScreen('injury')}
                    className="w-full bg-red-900/20 hover:bg-red-900/30 text-red-200 text-xs font-semibold py-3 rounded border border-red-500/30 transition flex items-center justify-center gap-2"
                >
                    Report Injury Now
                </button>
                <button 
                    onClick={callHQ}
                    className="w-full bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    <Phone size={14} /> Call HQ Immediately
                </button>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 italic text-center">Report as soon as possible. Document facts only.</p>
        </div>

        {/* Card 3: Onboarding */}
        <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
                <ClipboardList size={16} className="text-blue-400" /> I need onboarding help
            </h3>
            <div className="flex gap-2">
                <button 
                    onClick={() => setCurrentScreen('onboarding')}
                    className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    Open Onboarding
                </button>
                <button 
                    onClick={() => sendSMS(`Hi BEST Ops, this is ${nameDisplay}. I need help completing onboarding for ${locationDisplay}.`)}
                    className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    <MessageSquare size={14} /> Text HQ
                </button>
            </div>
        </div>

        {/* Card 4: Property / Risk */}
        <div className="bg-[#1E293B] p-4 rounded-lg border border-slate-700/30">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2 mb-3">
                <FileText size={16} className="text-indigo-400" /> Property / Risk Incident
            </h3>
            <div className="flex gap-2">
                <button 
                    onClick={() => setCurrentScreen('liability')}
                    className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    Report Issue
                </button>
                <button 
                    onClick={() => sendSMS(`Hi BEST Ops, this is ${nameDisplay}. I need to report a property/equipment issue at ${locationDisplay}.`)}
                    className="flex-1 bg-[#0F172A] hover:bg-slate-800 text-slate-300 text-xs font-semibold py-3 rounded border border-slate-700 transition flex items-center justify-center gap-2"
                >
                    <MessageSquare size={14} /> Text HQ
                </button>
            </div>
        </div>

      </div>
    </div>
  );
};

export default HelpHubScreen;