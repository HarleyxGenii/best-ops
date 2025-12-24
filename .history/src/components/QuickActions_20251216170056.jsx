import React from 'react';

const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-2 pb-6 flex justify-around items-end shadow-[0_-4px_20px_rgba(0,0,0,0.05)] z-50 max-w-md mx-auto">
      
      <button className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-[#1e3a8a] transition">
        <span className="text-xl">📋</span>
        <span className="text-[10px] font-bold uppercase tracking-wide">Paste</span>
      </button>
      
      {/* Primary Action Button - Uses your Brand Gold/Yellow */}
      <button 
        onClick={onNewCase} 
        className="flex flex-col items-center justify-center bg-[#1e3a8a] w-14 h-14 rounded-full shadow-lg shadow-blue-900/30 -mt-8 border-4 border-gray-100 active:scale-95 transition"
      >
        <span className="text-2xl text-white">➕</span>
      </button>
      
      <button 
        className="flex flex-col items-center gap-1 p-2 text-gray-400 hover:text-[#1e3a8a] transition"
        onClick={() => window.location.href = 'tel:18002670617'} // Updated to your website phone #
      >
        <span className="text-xl">📞</span>
        <span className="text-[10px] font-bold uppercase tracking-wide">Call HQ</span>
      </button>
    </div>
  );
};

export default QuickActions;