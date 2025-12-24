import React from 'react';

const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-800 p-3 flex justify-around shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.3)] z-50 max-w-md mx-auto">
      
      <button className="flex flex-col items-center text-slate-400 hover:text-blue-400 transition">
        <span className="text-xl">📋</span>
        <span className="text-[10px] font-bold">Paste</span>
      </button>
      
      {/* The Floating Action Button */}
      <button 
        onClick={onNewCase} 
        className="flex flex-col items-center text-white -mt-8 bg-blue-600 p-3 rounded-full border-4 border-slate-900 shadow-lg active:scale-95 transition hover:bg-blue-500"
      >
        <span className="text-2xl">➕</span>
      </button>
      
      <button 
        className="flex flex-col items-center text-slate-400 hover:text-green-400 transition"
        onClick={() => window.location.href = 'tel:5550199'}
      >
        <span className="text-xl">📞</span>
        <span className="text-[10px] font-bold">Call Fav</span>
      </button>
    </div>
  );
};

export default QuickActions;