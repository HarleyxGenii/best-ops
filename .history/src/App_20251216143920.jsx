import React, { useState } from 'react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import QuickActions from './components/QuickActions';

function App() {
  // Simple state to handle navigation between screens
  // Options: 'home', 'injury', 'onboarding'
  const [currentScreen, setCurrentScreen] = useState('home');

  // Function to render the correct screen based on state
  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <HomeScreen />;
      case 'injury':
        return <InjuryScreen />;
      case 'onboarding':
        return <OnboardingScreen />;
      default:
        return <HomeScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans pb-20">
      
      {/* 1. Main Content Area */}
      <main className="max-w-md mx-auto bg-white min-h-screen shadow-2xl overflow-hidden relative">
        
        {/* Navigation Header (Visible on sub-screens only) */}
        {currentScreen !== 'home' && (
          <div className="bg-blue-900 text-white p-3 flex items-center shadow-md">
            <button 
              onClick={() => setCurrentScreen('home')}
              className="text-sm font-bold bg-blue-800 px-3 py-1 rounded hover:bg-blue-700 transition"
            >
              ← Back
            </button>
            <span className="ml-4 font-semibold capitalize">
              {currentScreen} Dashboard
            </span>
          </div>
        )}

        {/* Render the active screen */}
        <div className="animate-fade-in">
          {renderScreen()}
        </div>

        {/* 2. Main Navigation Menu (Only visible on Home) */}
        {currentScreen === 'home' && (
           <div className="p-4 grid grid-cols-2 gap-4">
             <button 
               onClick={() => setCurrentScreen('injury')}
               className="p-6 bg-red-50 border-2 border-red-100 rounded-xl shadow-sm hover:border-red-300 transition flex flex-col items-center"
             >
               <span className="text-3xl mb-2">🩹</span>
               <span className="font-bold text-red-800">Injury Rpt</span>
             </button>

             <button 
               onClick={() => setCurrentScreen('onboarding')}
               className="p-6 bg-blue-50 border-2 border-blue-100 rounded-xl shadow-sm hover:border-blue-300 transition flex flex-col items-center"
             >
               <span className="text-3xl mb-2">📋</span>
               <span className="font-bold text-blue-800">Onboarding</span>
             </button>
             
             {/* Placeholders for future expansion */}
             <button className="p-6 bg-gray-50 border-2 border-gray-100 rounded-xl opacity-50 flex flex-col items-center">
               <span className="text-3xl mb-2">⏰</span>
               <span className="font-bold text-gray-500">Time Clock</span>
             </button>
             
             <button className="p-6 bg-gray-50 border-2 border-gray-100 rounded-xl opacity-50 flex flex-col items-center">
                <span className="text-3xl mb-2">💬</span>
                <span className="font-bold text-gray-500">Msgs</span>
             </button>
           </div>
        )}

        {/* 3. Global Quick Action Bar (Floats at bottom) */}
        {/* This passes the navigation function down to the floating bar */}
        <QuickActions 
          onNewCase={() => setCurrentScreen('injury')} 
        />

      </main>
    </div>
  );
}

export default App;