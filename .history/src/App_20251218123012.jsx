import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import HomeScreen from './screens/HomeScreen';
import InjuryScreen from './screens/InjuryScreen';
import OnboardingScreen from './screens/OnboardingScreen';
import TimeClockScreen from './screens/TimeClockScreen';
import TemplatesScreen from './screens/TemplatesScreen'; // Keeping import if needed, but logic moved to HrTemplates
import LiabilityScreen from './screens/LiabilityScreen';
import AdminScreen from './screens/AdminScreen';
import ProceduresScreen from './screens/ProceduresScreen';
import HelpHubScreen from './screens/HelpHubScreen'; // NEW
import HrTemplatesScreen from './screens/HrTemplatesScreen'; // NEW
import QuickActions from './components/QuickActions';
import SideDrawer from './components/SideDrawer';
import SimpleScreen from './components/SimpleScreen';

function App() {
  const [currentScreen, setCurrentScreen] = useState('home');
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [selectedWorkLocation, setSelectedWorkLocation] = useState(() => {
    return localStorage.getItem('best_selected_work_location') || 'ALL';
  });

  useEffect(() => {
    localStorage.setItem('best_selected_work_location', selectedWorkLocation);
  }, [selectedWorkLocation]);

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home': 
        return <HomeScreen 
          setCurrentScreen={setCurrentScreen} 
          selectedWorkLocation={selectedWorkLocation}
          setSelectedWorkLocation={setSelectedWorkLocation}
        />;
      case 'injury': return <InjuryScreen globalLocation={selectedWorkLocation} />;
      case 'onboarding': return <OnboardingScreen />;
      case 'timeclock': return <TimeClockScreen globalLocation={selectedWorkLocation} />;
      case 'liability': return <LiabilityScreen globalLocation={selectedWorkLocation} setCurrentScreen={setCurrentScreen} />;
      case 'admin': return <AdminScreen selectedWorkLocation={selectedWorkLocation} />;
      case 'procedures': return <ProceduresScreen />;
      
      // NEW ROUTES
      case 'help_hub': return <HelpHubScreen setCurrentScreen={setCurrentScreen} globalLocation={selectedWorkLocation} />;
      case 'hr_templates': return <HrTemplatesScreen />; // Admin gated inside component

      case 'records': return <SimpleScreen title="Records Database" icon="📂" />;
      case 'locations': return <SimpleScreen title="Work Locations" icon="📍" />;
      case 'settings': return <SimpleScreen title="App Settings" icon="⚙️" />;
      case 'help': return <SimpleScreen title="Help & Support" icon="❓" />;
      default: 
        return <HomeScreen 
          setCurrentScreen={setCurrentScreen} 
          selectedWorkLocation={selectedWorkLocation}
          setSelectedWorkLocation={setSelectedWorkLocation}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-slate-200 font-sans pb-24 selection:bg-[#2B6CB0] selection:text-white">
      
      <SideDrawer 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onNavigate={setCurrentScreen} 
      />

      <main className="max-w-md mx-auto min-h-screen relative shadow-2xl bg-[#0F172A]">
        
        <div className="bg-[#0F172A] border-b border-slate-800/80 p-4 sticky top-0 z-20 flex items-center justify-between h-16">
            
            {currentScreen !== 'home' ? (
                <button 
                  onClick={() => setCurrentScreen('home')}
                  className="text-xs font-semibold uppercase tracking-widest text-slate-500 hover:text-slate-200 transition flex items-center gap-1 py-2"
                >
                  <span className="text-sm">‹</span> Back
                </button>
            ) : (
                <button 
                  onClick={() => setIsDrawerOpen(true)}
                  className="text-slate-400 hover:text-white transition p-1"
                >
                  <Menu size={20} strokeWidth={1.5} />
                </button>
            )}

            {currentScreen === 'home' ? (
                 <div className="flex items-center gap-3">
                    <span className="text-slate-100 font-bold tracking-tight text-lg">BEST</span>
                    <div className="h-3 w-[1px] bg-slate-700"></div>
                    <span className="text-[#F6C445] text-[9px] uppercase tracking-[0.25em] font-medium mt-0.5">Ops Portal</span>
                </div>
            ) : (
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">
                  {currentScreen === 'help_hub' ? 'Get Help' : currentScreen === 'hr_templates' ? 'HR Tools' : currentScreen}
                </span>
            )}
            
            <div className="w-6"></div>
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