import React, { useState } from 'react';
import { ONBOARDING_CHECKLIST } from '../data/templates';

const OnboardingScreen = () => {
  // Initialize state from our template
  const [items, setItems] = useState(ONBOARDING_CHECKLIST);

  const toggleItem = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    ));
  };

  const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100);

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Onboarding Compliance</h2>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
        <div 
          className="bg-blue-600 h-4 rounded-full transition-all duration-300" 
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      <p className="text-center text-sm mb-4">{progress}% Complete</p>

      <div className="space-y-3">
        {items.map(item => (
          <div 
            key={item.id} 
            onClick={() => toggleItem(item.id)}
            className={`p-3 rounded border flex justify-between items-center cursor-pointer ${item.checked ? 'bg-green-50 border-green-500' : 'bg-white'}`}
          >
            <span>{item.label}</span>
            <span className="text-xl">{item.checked ? '✅' : '⬜'}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OnboardingScreen;