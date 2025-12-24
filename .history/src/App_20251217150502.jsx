import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import LiabilityScreen from './screens/LiabilityScreen';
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
      case 'liability': return <LiabilityScreen setCurrentScreen={setCurrentScreen} />;
      case 'admin': return <AdminScreen />;
      default: return <HomeScreen setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    // THEME: Enterprise Dark Navy (Flat, No Gradient)
    <div className="min-h-screen bg-[#0B1221] text-slate-200 font-sans pb-24 selection:bg-[#2B6CB0] selection:text-white">
      
      <main className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-[#0B1221]">
        
        {/* HEADER: Flat Dark Surface, Secure Border */}
        <div className="bg-[#0B1221]/95 backdrop-blur-md border-b border-white/10 p-4 sticky top-0 z-20 flex items-center justify-between">
            {currentScreen !== 'home' ? (
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition flex items-center gap-1"
                >
                  <span>‹</span> Back
                </button>
            ) : (
                // LOGO BRANDING: Clean, Corporate
                <div className="font-semibold text-lg tracking-tight flex items-center gap-2">
                    <span className="text-white font-bold tracking-tighter">BEST</span>
                    <div className="h-4 w-[1px] bg-white/20"></div>
                    <span className="text-[#F6C445] text-[10px] uppercase tracking-[0.2em] font-medium mt-0.5">Ops Portal</span>
                </div>
            )}
            
            {currentScreen !== 'home' && (
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">
                {currentScreen}
              </span>
            )}
        </div>

        {/* ACTIVE SCREEN CONTAINER */}
        <div className="animate-fade-in">
          {renderScreen()}
        </div>

        <QuickActions 
          onNewCase={() => setCurrentScreen('injury')} 
        />

      </main>
    </div>
  );
}

export default App;