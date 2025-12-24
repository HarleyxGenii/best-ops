import React from 'react';
import { Clipboard, Phone } from 'lucide-react'; // Using Lucide for cleaner look if available, else sticking to text for simplicity of snippet

const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0F172A] border-t border-slate-800 p-2 pb-6 flex justify-around items-end z-50 max-w-md mx-auto">
      
      <button className="flex flex-col items-center gap-1.5 p-2 text-slate-600 hover:text-slate-400 transition group w-16">
        <span className="text-xl group-hover:scale-105 transition opacity-70">📋</span>
        <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Paste</span>
      </button>
      
      {/* PRIMARY ACTION */}
      <button 
        onClick={onNewCase} 
        className="flex flex-col items-center justify-center bg-[#F6C445] w-14 h-14 rounded-full shadow-lg shadow-black/40 -mt-8 border-4 border-[#0F172A] active:scale-95 transition hover:bg-[#E5B030] relative z-10"
      >
        <span className="text-2xl text-[#0F172A] font-bold pb-0.5">＋</span>
      </button>
      
      <button 
        className="flex flex-col items-center gap-1.5 p-2 text-slate-600 hover:text-slate-400 transition group w-16"
        onClick={() => window.location.href = 'tel:18002670617'}
      >
        <span className="text-xl group-hover:scale-105 transition opacity-70">📞</span>
        <span className="text-[9px] font-bold uppercase tracking-widest opacity-60">Call HQ</span>
      </button>
    </div>
  );
};

export default QuickActions;