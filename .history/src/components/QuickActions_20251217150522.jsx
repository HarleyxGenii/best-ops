import React from 'react';

const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0B1221] border-t border-white/10 p-2 pb-6 flex justify-around items-end z-50 max-w-md mx-auto">
      
      <button className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-slate-300 transition group">
        <span className="text-lg group-hover:scale-105 transition">📋</span>
        <span className="text-[9px] font-bold uppercase tracking-widest">Paste</span>
      </button>
      
      {/* PRIMARY ACTION: GOLD FILL */}
      <button 
        onClick={onNewCase} 
        className="flex flex-col items-center justify-center bg-[#F6C445] w-14 h-14 rounded-full shadow-lg shadow-black/50 -mt-8 border-4 border-[#0B1221] active:scale-95 transition hover:bg-[#E5B030]"
      >
        <span className="text-2xl text-[#0B1221] font-bold">＋</span>
      </button>
      
      <button 
        className="flex flex-col items-center gap-1 p-2 text-slate-500 hover:text-slate-300 transition group"
        onClick={() => window.location.href = 'tel:18002670617'}
      >
        <span className="text-lg group-hover:scale-105 transition">📞</span>
        <span className="text-[9px] font-bold uppercase tracking-widest">Call HQ</span>
      </button>
    </div>
  );
};

export default QuickActions;