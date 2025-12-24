import React, { useState } from 'react';
import { FileWarning, ClipboardList, Clock, AlertTriangle, X } from 'lucide-react';

const QuickActions = ({ onNewCase, onNavigate }) => {
  const [isReportOpen, setIsReportOpen] = useState(false);

  const handleReportNav = (screen) => {
    setIsReportOpen(false);
    onNavigate(screen);
  };

  return (
    <>
      {/* REPORT SELECTION MODAL (Bottom Sheet) */}
      {isReportOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
            onClick={() => setIsReportOpen(false)}
          />
          
          {/* Sheet */}
          <div className="fixed bottom-24 left-4 right-4 max-w-sm mx-auto bg-[#1E293B] border border-slate-700 rounded-xl shadow-2xl z-50 overflow-hidden animate-slide-up">
            <div className="bg-[#0F172A] p-3 border-b border-slate-700 flex justify-between items-center">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">What to report?</span>
              <button onClick={() => setIsReportOpen(false)} className="text-slate-500 hover:text-white">
                <X size={16} />
              </button>
            </div>
            
            <div className="p-2 space-y-1">
              <button 
                onClick={() => handleReportNav('injury')}
                className="w-full flex items-center gap-3 p-3 hover:bg-[#253248] rounded-lg group transition text-left"
              >
                <div className="bg-red-500/10 p-2 rounded text-red-400 group-hover:bg-red-500 group-hover:text-white transition">
                  <AlertTriangle size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200">Injury Incident</div>
                  <div className="text-[10px] text-slate-500">Employee hurt on site</div>
                </div>
              </button>

              <button 
                onClick={() => handleReportNav('liability')}
                className="w-full flex items-center gap-3 p-3 hover:bg-[#253248] rounded-lg group transition text-left"
              >
                <div className="bg-indigo-500/10 p-2 rounded text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition">
                  <FileWarning size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200">Property / Risk</div>
                  <div className="text-[10px] text-slate-500">Damage, crash, or near miss</div>
                </div>
              </button>

              <button 
                onClick={() => handleReportNav('timeclock')}
                className="w-full flex items-center gap-3 p-3 hover:bg-[#253248] rounded-lg group transition text-left"
              >
                <div className="bg-amber-500/10 p-2 rounded text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition">
                  <Clock size={18} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200">Time Clock Issue</div>
                  <div className="text-[10px] text-slate-500">System outage or manual entry</div>
                </div>
              </button>
            </div>
          </div>
        </>
      )}

      {/* BOTTOM ACTION BAR */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0F172A] border-t border-slate-800 p-2 pb-6 flex justify-around items-end z-50 max-w-md mx-auto">
        
        {/* NEW REPORT BUTTON (Replaces Paste) */}
        <button 
          onClick={() => setIsReportOpen(!isReportOpen)}
          className={`flex flex-col items-center gap-1.5 p-2 transition group w-16 ${isReportOpen ? 'text-slate-200' : 'text-slate-600 hover:text-slate-400'}`}
        >
          <span className={`text-xl transition ${isReportOpen ? 'scale-110 text-[#F6C445]' : 'opacity-70 group-hover:scale-105'}`}>
            <ClipboardList size={22} strokeWidth={isReportOpen ? 2 : 1.5} />
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Report</span>
        </button>
        
        {/* PRIMARY ACTION (Keep as Injury Shortcut per existing flow) */}
        <button 
          onClick={onNewCase} 
          className="flex flex-col items-center justify-center bg-[#F6C445] w-14 h-14 rounded-full shadow-lg shadow-black/40 -mt-8 border-4 border-[#0F172A] active:scale-95 transition hover:bg-[#E5B030] relative z-10"
        >
          <span className="text-2xl text-[#0F172A] font-bold pb-0.5">＋</span>
        </button>
        
        {/* CALL HQ */}
        <button 
          className="flex flex-col items-center gap-1.5 p-2 text-slate-600 hover:text-slate-400 transition group w-16"
          onClick={() => window.location.href = 'tel:18002670617'}
        >
          <span className="text-xl group-hover:scale-105 transition opacity-70">📞</span>
          <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Call HQ</span>
        </button>
      </div>
    </>
  );
};

export default QuickActions;