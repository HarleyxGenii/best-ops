import React from 'react';

// CHANGE 1: Accept the 'onNewCase' prop here
const QuickActions = ({ onNewCase }) => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex justify-around shadow-lg z-50">
      <button className="flex flex-col items-center text-gray-600">
        <span className="text-xl">📋</span>
        <span className="text-[10px] font-bold">Paste Note</span>
      </button>
      
      {/* CHANGE 2: Add the onClick event here */}
      <button 
        onClick={onNewCase}
        className="flex flex-col items-center text-blue-600 -mt-6 bg-white p-2 rounded-full border shadow-sm active:scale-95 transition-transform"
      >
        <span className="text-2xl">➕</span>
        <span className="text-[10px] font-bold">New Case</span>
      </button>
      
      <button 
        className="flex flex-col items-center text-gray-600"
        onClick={() => window.location.href = 'tel:5550199'}
      >
        <span className="text-xl">📞</span>
        <span className="text-[10px] font-bold">Call Fav</span>
      </button>
    </div>
  );
};

export default QuickActions;