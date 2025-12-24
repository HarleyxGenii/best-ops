import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import AdminScreen from './screens/AdminScreen';
import QuickActions from './components/QuickActions';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen setCurrentScreen={setCurrentScreen} />;
      case 'injury': return <InjuryScreen />;
      case 'onboarding': return <OnboardingScreen />;
      case 'timeclock': return <TimeClockScreen />;
      case 'templates': return <TemplatesScreen />;
      case 'admin': return <AdminScreen />;
      default: return <HomeScreen setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    // CHANGE 1: Professional Background (Light Gray)
    <div className="min-h-screen bg-gray-100 text-slate-800 font-sans pb-24">
      
      <main className="max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-hidden relative">
        
        {/* GLOBAL HEADER - Matches your Website Navy Blue */}
        <div className="bg-[#1e3a8a] text-white p-4 shadow-md sticky top-0 z-20 flex items-center justify-between">
            {currentScreen !== 'home' ? (
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="text-sm font-semibold bg-white/10 px-3 py-1.5 rounded hover:bg-white/20 transition flex items-center gap-1"
                >
                  <span>‹</span> Back
                </button>
            ) : (
                // Logo Text Placeholder to match your brand
                <div className="font-bold text-lg tracking-wide">
                    <span className="text-white">BEST</span> <span className="text-yellow-400">Employment</span>
                </div>
            )}
            
            <span className="text-xs font-medium opacity-80 uppercase tracking-widest">
              {currentScreen === 'home' ? 'Ops Portal' : currentScreen}
            </span>
        </div>

        {/* ACTIVE SCREEN CONTAINER */}
        <div className="animate-fade-in">
          {renderScreen()}
        </div>

        {/* FLOATING ACTION BAR */}
        <QuickActions 
          onNewCase={() => setCurrentScreen('injury')} 
        />

      </main>
    </div>
  );
}

export default App;