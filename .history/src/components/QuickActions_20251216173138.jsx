import React from 'react';

const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0f172a]/95 backdrop-blur-xl border-t border-white/10 p-2 pb-6 flex justify-around items-end shadow-2xl z-50 max-w-md mx-auto">
      
      <button className="flex flex-col items-center gap-1 p-2 text-blue-400 hover:text-white transition">
        <span className="text-xl">📋</span>
        <span className="text-[10px] font-bold uppercase tracking-wide">Paste</span>
      </button>
      
      {/* THE YELLOW "COOL" BUTTON */}
      <button 
        onClick={onNewCase} 
        className="flex flex-col items-center justify-center bg-yellow-400 w-16 h-16 rounded-full shadow-[0_0_20px_rgba(250,204,21,0.4)] -mt-10 border-4 border-[#0f172a] active:scale-95 transition hover:bg-yellow-300"
      >
        <span className="text-3xl text-slate-900 font-bold">＋</span>
      </button>
      
      <button 
        className="flex flex-col items-center gap-1 p-2 text-blue-400 hover:text-white transition"
        onClick={() => window.location.href = 'tel:18002670617'}
      >
        <span className="text-xl">📞</span>
        <span className="text-[10px] font-bold uppercase tracking-wide">Call HQ</span>
      </button>
    </div>
  );
};

export default QuickActions;