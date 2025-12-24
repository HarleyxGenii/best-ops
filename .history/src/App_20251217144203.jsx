import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import LiabilityScreen from './screens/LiabilityScreen'; // <--- IMPORT THIS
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
      case 'liability': return <LiabilityScreen setCurrentScreen={setCurrentScreen} />; // <--- ADD THIS
      case 'admin': return <AdminScreen />;
      default: return <HomeScreen setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#1e3a8a] text-white font-sans pb-24">
      <main className="max-w-md mx-auto min-h-screen overflow-hidden relative shadow-2xl">
        
        {/* HEADER */}
        <div className="bg-[#1e3a8a]/80 backdrop-blur-md border-b border-white/10 p-4 sticky top-0 z-20 flex items-center justify-between">
            {currentScreen !== 'home' ? (
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="text-sm font-semibold bg-white/10 px-3 py-1.5 rounded hover:bg-white/20 transition flex items-center gap-1 text-white"
                >
                  <span>‹</span> Back
                </button>
            ) : (
                <div className="font-bold text-lg tracking-wide flex items-center gap-1">
                    <span className="text-white text-2xl font-black">BEST</span>
                    <div className="h-6 w-[2px] bg-white/20 mx-1"></div>
                    <span className="text-yellow-400 text-sm uppercase tracking-widest font-bold mt-1">Ops Portal</span>
                </div>
            )}
            
            {currentScreen !== 'home' && (
              <span className="text-xs font-medium text-blue-200 uppercase tracking-widest">
                {currentScreen}
              </span>
            )}
        </div>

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