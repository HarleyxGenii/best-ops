import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import QuickActions from './components/QuickActions';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen />;
      case 'injury': return <InjuryScreen />;
      case 'onboarding': return <OnboardingScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    // DARK THEME CHANGE: bg-slate-950 and text-slate-100
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24">
      
      {/* Main Content Area - Dark Background */}
      <main className="max-w-md mx-auto bg-slate-900 min-h-screen shadow-2xl overflow-hidden relative border-x border-slate-800">
        
        {/* Navigation Header */}
        {currentScreen !== 'home' && (
          <div className="bg-slate-800 border-b border-slate-700 p-3 flex items-center shadow-md">
            <button 
              onClick={() => setCurrentScreen('home')}
              className="text-sm font-bold bg-slate-700 px-3 py-1 rounded hover:bg-slate-600 transition"
            >
              ← Back
            </button>
            <span className="ml-4 font-semibold capitalize text-slate-200">
              {currentScreen} Dashboard
            </span>
          </div>
        )}

        <div className="animate-fade-in">
          {renderScreen()}
        </div>

        {/* Main Menu Buttons - Updated for Dark Mode */}
        {currentScreen === 'home' && (
           <div className="p-4 grid grid-cols-2 gap-4">
             <button 
               onClick={() => setCurrentScreen('injury')}
               className="p-6 bg-red-900/20 border-2 border-red-900/50 rounded-xl hover:bg-red-900/30 transition flex flex-col items-center"
             >
               <span className="text-3xl mb-2">🩹</span>
               <span className="font-bold text-red-400">Injury Rpt</span>
             </button>

             <button 
               onClick={() => setCurrentScreen('onboarding')}
               className="p-6 bg-blue-900/20 border-2 border-blue-900/50 rounded-xl hover:bg-blue-900/30 transition flex flex-col items-center"
             >
               <span className="text-3xl mb-2">📋</span>
               <span className="font-bold text-blue-400">Onboarding</span>
             </button>
             
             {/* Placeholders */}
             <button className="p-6 bg-slate-800 border-2 border-slate-700 rounded-xl opacity-50 flex flex-col items-center">
               <span className="text-3xl mb-2">⏰</span>
               <span className="font-bold text-slate-500">Time Clock</span>
             </button>
             
             <button className="p-6 bg-slate-800 border-2 border-slate-700 rounded-xl opacity-50 flex flex-col items-center">
                <span className="text-3xl mb-2">💬</span>
                <span className="font-bold text-slate-500">Msgs</span>
             </button>
           </div>
        )}

        <QuickActions 
          onNewCase={() => setCurrentScreen('injury')} 
        />

      </main>
    </div>
  );
}

export default App;