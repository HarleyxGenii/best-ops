import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import QuickActions from './components/QuickActions';

function App() {
  // Navigation State
  const [currentScreen, setCurrentScreen] = useState('home');

  // Router Logic
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen />;
      case 'injury': return <InjuryScreen />;
      case 'onboarding': return <OnboardingScreen />;
      case 'timeclock': return <TimeClockScreen />;
      case 'templates': return <TemplatesScreen />;
      default: return <HomeScreen />;
    }
  };

  return (
    // DARK THEME SHELL
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans pb-24">
      
      <main className="max-w-md mx-auto bg-slate-900 min-h-screen shadow-2xl overflow-hidden relative border-x border-slate-800">
        
        {/* GLOBAL HEADER (Visible on all screens except Home) */}
        {currentScreen !== 'home' && (
          <div className="bg-slate-800 border-b border-slate-700 p-3 flex items-center shadow-md sticky top-0 z-10">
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

        {/* ACTIVE SCREEN CONTAINER */}
        <div className="animate-fade-in">
          {renderScreen()}
        </div>

        {/* HOME MENU GRID (Only visible on Home) */}
        {currentScreen === 'home' && (
           <div className="p-4 grid grid-cols-2 gap-4">
             {/* 1. Injury Report */}
             <button 
               onClick={() => setCurrentScreen('injury')}
               className="p-6 bg-red-900/20 border-2 border-red-900/50 rounded-xl hover:bg-red-900/30 transition flex flex-col items-center active:scale-95"
             >
               <span className="text-3xl mb-2">🩹</span>
               <span className="font-bold text-red-400">Injury Rpt</span>
             </button>

             {/* 2. Onboarding */}
             <button 
               onClick={() => setCurrentScreen('onboarding')}
               className="p-6 bg-blue-900/20 border-2 border-blue-900/50 rounded-xl hover:bg-blue-900/30 transition flex flex-col items-center active:scale-95"
             >
               <span className="text-3xl mb-2">📋</span>
               <span className="font-bold text-blue-400">Onboarding</span>
             </button>
             
             {/* 3. Time Clock */}
             <button 
                onClick={() => setCurrentScreen('timeclock')}
                className="p-6 bg-amber-900/20 border-2 border-amber-900/50 rounded-xl hover:bg-amber-900/30 transition flex flex-col items-center active:scale-95">
               <span className="text-3xl mb-2">⏰</span>
               <span className="font-bold text-amber-400">Time Clock</span>
             </button>
             
             {/* 4. Templates */}
             <button 
                onClick={() => setCurrentScreen('templates')}
                className="p-6 bg-emerald-900/20 border-2 border-emerald-900/50 rounded-xl hover:bg-emerald-900/30 transition flex flex-col items-center active:scale-95">
                <span className="text-3xl mb-2">💬</span>
                <span className="font-bold text-emerald-400">Templates</span>
             </button>
           </div>
        )}

        {/* FLOATING ACTION BAR */}
        {/* Pass the function to open Injury screen when '+' is clicked */}
        <QuickActions 
          onNewCase={() => setCurrentScreen('injury')} 
        />

      </main>
    </div>
  );
}

export default App;