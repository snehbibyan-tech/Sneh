
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: AppView.DASHBOARD, icon: 'fa-chart-pie', label: 'Dashboard' },
    { id: AppView.ONBOARDING, icon: 'fa-user-plus', label: 'Driver Onboarding' },
    { id: AppView.ASSETS, icon: 'fa-battery-full', label: 'Asset Assignment' },
    { id: AppView.ACTIVE_DRIVERS, icon: 'fa-id-card', label: 'Active Drivers' },
    { id: AppView.SERVICE_TICKET, icon: 'fa-ticket-alt', label: 'Service Ticket' },
    { id: AppView.INVENTORY, icon: 'fa-warehouse', label: 'Inventory (PR/PO)' },
    { id: AppView.IOT_MONITOR, icon: 'fa-microchip', label: 'IOT Monitoring' },
    { id: AppView.PRD_VIEWER, icon: 'fa-file-lines', label: 'PRD Documentation' },
  ];

  return (
    <aside className="w-64 bg-slate-900 text-white flex-col hidden md:flex shrink-0">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-red-600 rounded-md flex items-center justify-center font-black italic text-xl">L</div>
          <span className="font-bold text-xl tracking-tight">LIVGUARD<span className="text-red-500">EV</span></span>
        </div>
      </div>
      
      <nav className="flex-1 py-6 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center space-x-3 px-6 py-3 text-sm transition-colors ${
              currentView === item.id 
                ? 'bg-red-600 text-white shadow-lg' 
                : 'text-slate-400 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5 text-center`}></i>
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-slate-800">
        <div className="bg-slate-800 rounded-lg p-4">
          <p className="text-xs text-slate-400 mb-1 uppercase tracking-wider font-semibold">Hierarchy Context</p>
          <p className="text-xs text-slate-300">OM: Rahul Sharma</p>
          <p className="text-xs text-slate-300">Reporting to: KAM North</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
