import React from 'react';

const ProceduresScreen = () => {
  return (
    <div className="p-4 space-y-4 pb-24">
      
      {/* Disclaimer Note */}
      <div className="px-1">
        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">
          Internal reference for agency supervisors. Document facts only.
        </p>
      </div>

      {/* Card A: Workplace Injury */}
      <div className="bg-[#151E32] p-4 rounded-lg border border-white/5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
          <span className="text-[#2B6CB0]">🩹</span> Workplace Injury Steps
        </h3>
        <ol className="list-decimal list-outside ml-4 space-y-2 text-xs text-slate-400 leading-relaxed">
          <li>Ensure the employee is safe and the area is secure.</li>
          <li>Notify the agency supervisor immediately.</li>
          <li>Open “Injury Report” in the app and log first notice details.</li>
          <li>Collect basics: name, site, injury type, description, witnesses.</li>
          <li>If needed based on severity, call nurse triage and follow guidance.</li>
          <li>Record the workers’ comp report number once issued.</li>
          <li>Document facts only—do not assign fault or speculate.</li>
        </ol>
      </div>

      {/* Card B: Time Clock Outage */}
      <div className="bg-[#151E32] p-4 rounded-lg border border-white/5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
          <span className="text-[#2B6CB0]">⏰</span> Time Clock Outage
        </h3>
        <ol className="list-decimal list-outside ml-4 space-y-2 text-xs text-slate-400 leading-relaxed">
          <li>Confirm the time clock issue at the site.</li>
          <li>Open “Time Clock” in the app and report the outage.</li>
          <li>Collect manual in/out times for affected employees.</li>
          <li>Submit times to payroll according to internal process.</li>
          <li>Retain the record for payroll audit and client reconciliation.</li>
        </ol>
      </div>

      {/* Card C: Onboarding Clearance */}
      <div className="bg-[#151E32] p-4 rounded-lg border border-white/5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
          <span className="text-[#2B6CB0]">📋</span> Onboarding Clearance
        </h3>
        <ol className="list-decimal list-outside ml-4 space-y-2 text-xs text-slate-400 leading-relaxed">
          <li>Check the employee’s clearance status in “Onboarding.”</li>
          <li>If not cleared, do not allow the employee to work.</li>
          <li>Identify missing items (I-9 / W-4 / Direct Deposit).</li>
          <li>Notify HR to resolve before next shift.</li>
          <li>Confirm clearance before the employee returns to the site.</li>
        </ol>
      </div>

      {/* Card D: Property / Risk */}
      <div className="bg-[#151E32] p-4 rounded-lg border border-white/5 shadow-sm">
        <h3 className="text-sm font-semibold text-slate-200 mb-2 flex items-center gap-2">
          <span className="text-[#2B6CB0]">🏗️</span> Property / Risk / Near Miss
        </h3>
        <ol className="list-decimal list-outside ml-4 space-y-2 text-xs text-slate-400 leading-relaxed">
          <li>Secure the area if needed and prevent further damage.</li>
          <li>Notify the agency supervisor.</li>
          <li>Open “Property / Risk” in the app and log the incident.</li>
          <li>Capture facts only: what happened, where, who, witnesses.</li>
          <li>If vehicle accident, document police report number if available.</li>
          <li>Notify the client contact if required by internal process.</li>
          <li>Do not speculate on fault.</li>
        </ol>
      </div>

    </div>
  );
};

export default ProceduresScreen;