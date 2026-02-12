
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import OnboardingModule from './components/OnboardingModule';
import InventoryModule from './components/InventoryModule';
import AssetModule from './components/AssetModule';
import IOTMonitor from './components/IOTMonitor';
import PRDViewer from './components/PRDViewer';
import ActiveDriversModule from './components/ActiveDriversModule';
import ServiceTicketModule from './components/ServiceTicketModule';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [currentUser] = useState({
    name: 'Vikram Singh',
    role: 'Key Area Executive (KAE)',
    area: 'Lucknow Central'
  });

  const renderView = () => {
    switch (currentView) {
      case AppView.DASHBOARD:
        return <Dashboard />;
      case AppView.ONBOARDING:
        return <OnboardingModule />;
      case AppView.INVENTORY:
        return <InventoryModule />;
      case AppView.ASSETS:
        return <AssetModule />;
      case AppView.ACTIVE_DRIVERS:
        return <ActiveDriversModule />;
      case AppView.SERVICE_TICKET:
        return <ServiceTicketModule />;
      case AppView.IOT_MONITOR:
        return <IOTMonitor />;
      case AppView.PRD_VIEWER:
        return <PRDViewer />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 h-16 flex items-center justify-between px-6 shrink-0 z-10">
          <div className="flex items-center space-x-4">
            <h2 className="text-xl font-bold text-gray-800 uppercase tracking-tight">
              {currentView.replace('_', ' ')}
            </h2>
          </div>
          <div className="flex items-center space-x-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-900">{currentUser.name}</p>
              <p className="text-xs text-gray-500">{currentUser.role} • {currentUser.area}</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-red-600 font-bold border-2 border-red-500">
              VS
            </div>
          </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
