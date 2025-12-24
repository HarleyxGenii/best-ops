import React, { useState, useEffect } from 'react';
import { ONBOARDING_CHECKLIST } from '../data/templates';
import { getEmployeeOnboarding, saveEmployeeOnboarding } from '../data/storage';

const OnboardingScreen = () => {
  const [empName, setEmpName] = useState('');
  const [activeEmployee, setActiveEmployee] = useState(null);
  const [items, setItems] = useState(ONBOARDING_CHECKLIST);

  // When we load an employee, sync the checklist state
  useEffect(() => {
    if (activeEmployee) {
      setItems(activeEmployee.checklist || ONBOARDING_CHECKLIST);
    }
  }, [activeEmployee]);

  const handleLookup = () => {
    if(!empName) return;
    const existing = getEmployeeOnboarding(empName);
    if (existing) {
      setActiveEmployee(existing);
    } else {
      // Start fresh
      setActiveEmployee({ name: empName, checklist: ONBOARDING_CHECKLIST });
    }
  };

  const toggleItem = (id) => {
    if (!activeEmployee) return;
    
    const newItems = items.map(item => 
      item.id === id ? { ...item, checked: !item.checked } : item
    );
    setItems(newItems);
    
    // Auto-save logic
    const newData = { ...activeEmployee, checklist: newItems };
    setActiveEmployee(newData);
    saveEmployeeOnboarding(newData);
  };

  const progress = Math.round((items.filter(i => i.checked).length / items.length) * 100);

  return (
    <div className="p-4 pb-20">
      <h2 className="text-xl font-bold mb-4 text-blue-400">Onboarding Gate</h2>
      
      {/* Search/Lookup */}
      <div className="flex gap-2 mb-6">
        <input 
          className="flex-1 p-3 rounded bg-slate-800 border border-slate-600 text-white"
          placeholder="Enter Employee Name"
          value={empName}
          onChange={e => setEmpName(e.target.value)}
        />
        <button onClick={handleLookup} className="bg-blue-600 px-4 rounded font-bold text-white">GO</button>
      </div>

      {/* Main Checklist Area */}
      {activeEmployee ? (
        <div className="animate-fade-in">
           <div className="flex justify-between items-end mb-2">
             <span className="font-bold text-slate-200 text-lg">{activeEmployee.name}</span>
             <span className={`font-bold ${progress === 100 ? 'text-green-400' : 'text-slate-500'}`}>
               {progress === 100 ? 'CLEARED TO WORK' : `${progress}% Complete`}
             </span>
           </div>

           <div className="w-full bg-slate-800 rounded-full h-4 mb-6 border border-slate-700">
            <div className={`h-4 rounded-full transition-all duration-300 ${progress === 100 ? 'bg-green-500' : 'bg-blue-600'}`} style={{ width: `${progress}%` }}></div>
          </div>

          <div className="space-y-3">
            {items.map(item => (
              <div 
                key={item.id} 
                onClick={() => toggleItem(item.id)}
                className={`p-3 rounded border flex justify-between items-center cursor-pointer transition ${item.checked ? 'bg-green-900/20 border-green-500/50' : 'bg-slate-800 border-slate-700'}`}
              >
                <span className="text-slate-200">{item.label}</span>
                <span className="text-xl">{item.checked ? '✅' : '⬜'}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center text-slate-500 mt-10">
          Enter a name above to check or start onboarding.
        </div>
      )}
    </div>
  );
};

export default OnboardingScreen;