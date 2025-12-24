import React, { useState } from 'react';
import { Menu } from 'lucide-react'; // Import Menu Icon

// Screens
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen';
import LiabilityScreen from './screens/LiabilityScreen';
import AdminScreen from './screens/AdminScreen';
import ProceduresScreen from './screens/ProceduresScreen';

// Components
import QuickActions from './components/QuickActions';
import SideDrawer from './components/SideDrawer'; // New Drawer
import SimpleScreen from './components/SimpleScreen'; // New Placeholder

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': return <HomeScreen setCurrentScreen={setCurrentScreen} />;
      case 'injury': return <InjuryScreen />;
      case 'onboarding': return <OnboardingScreen />;
      case 'timeclock': return <TimeClockScreen />;
      case 'templates': return <TemplatesScreen />;
      case 'liability': return <LiabilityScreen setCurrentScreen={setCurrentScreen} />;
      case 'admin': return <AdminScreen />;
      case 'procedures': return <ProceduresScreen />;
      
      // New Placeholder Routes
      case 'records': return <SimpleScreen title="Records Database" icon="📂" />;
      case 'locations': return <SimpleScreen title="Work Locations" icon="📍" />;
      case 'settings': return <SimpleScreen title="App Settings" icon="⚙️" />;
      case 'help': return <SimpleScreen title="Help & Support" icon="❓" />;
      
      default: return <HomeScreen setCurrentScreen={setCurrentScreen} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1221] text-slate-200 font-sans pb-24 selection:bg-[#2B6CB0] selection:text-white">
      
      {/* DRAWER COMPONENT */}
      <SideDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onNavigate={setCurrentScreen} 
      />

      <main className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-[#0B1221]">
        
        {/* HEADER */}
        <div className="bg-[#0B1221]/95 backdrop-blur-md border-b border-white/10 p-4 sticky top-0 z-20 flex items-center justify-between">
            
            {/* LEFT: Menu Button (Home) OR Back Button (Sub-screens) */}
            {currentScreen !== 'home' ? (
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="text-xs font-semibold uppercase tracking-wider text-slate-400 hover:text-white transition flex items-center gap-1 py-1"
                >
                  <span>‹</span> Back
                </button>
            ) : (
                <button 
                  onClick={() => setIsDrawerOpen(true)}
                  className="text-slate-400 hover:text-white transition p-1"
                >
                  <Menu size={24} />
                </button>
            )}

            {/* CENTER: Logo (Home) OR Screen Title (Sub-screens) */}
            {currentScreen === 'home' ? (
                 <div className="font-semibold text-lg tracking-tight flex items-center gap-2">
                    <span className="text-white font-bold tracking-tighter">BEST</span>
                    <div className="h-4 w-[1px] bg-white/20"></div>
                    <span className="text-[#F6C445] text-[10px] uppercase tracking-[0.2em] font-medium mt-0.5">Ops</span>
                </div>
            ) : (
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.15em]">
                  {currentScreen}
                </span>
            )}
            
            {/* RIGHT: Empty div to balance flex layout */}
            <div className="w-6"></div>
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