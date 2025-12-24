import React from 'react';

const SimpleScreen = ({ title, icon }) => {
  return (
    <div className="p-4 space-y-4 pb-24">
      <div className="bg-[#151E32] p-8 rounded-lg border border-white/5 text-center flex flex-col items-center justify-center min-h-[50vh]">
        <div className="text-4xl mb-4 opacity-20 text-slate-400">{icon || '🚧'}</div>
        <h2 className="text-lg font-semibold text-slate-200 mb-2">{title}</h2>
        <p className="text-xs text-slate-500 max-w-[200px] leading-relaxed">
          This module is currently under development or restricted. Contact IT for access.
        </p>
      </div>
    </div>
  );
};

export default SimpleScreen;