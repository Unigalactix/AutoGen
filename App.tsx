import React, { useState } from 'react';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { ModuleRenderer } from './components/ModuleRenderer';
import { LandingPage } from './components/LandingPage';
import { Header } from './components/Header';
import { MODULES } from './content/modules';

const App: React.FC = () => {
  const [appState, setAppState] = useState<'landing' | 'learning'>('landing');
  const [activeModuleId, setActiveModuleId] = useState(MODULES[0].id);
  const activeModule = MODULES.find(m => m.id === activeModuleId)!;

  const handleStartLearning = () => {
    setAppState('learning');
  };
  
  const handleBackToHome = () => {
    setAppState('landing');
  };

  if (appState === 'landing') {
    return (
      <div className="min-h-screen w-screen flex flex-col bg-slate-900 text-slate-200">
        <Header onBackToHome={handleBackToHome} showMobileNav={false} />
        <main className="flex-1">
          <LandingPage onStartLearning={handleStartLearning} />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex flex-col bg-slate-900 text-slate-200 overflow-hidden">
      <Header 
        onBackToHome={handleBackToHome} 
        showMobileNav={true}
        modules={MODULES}
        activeModuleId={activeModuleId}
        setActiveModuleId={setActiveModuleId}
      />
      
      <div className="flex-1 flex overflow-hidden">
        {/* Desktop Sidebar */}
        <Sidebar 
          modules={MODULES} 
          activeModuleId={activeModuleId} 
          setActiveModuleId={setActiveModuleId} 
        />
        
        {/* Main Content Area */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">
          <ModuleRenderer module={activeModule} />
        </main>
      </div>
      
      {/* Footer is omitted from the main app view to maximize space, but can be added back if desired */}
    </div>
  );
};

export default App;
