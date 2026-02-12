
import React, { useState } from 'react';

const AssetModule: React.FC = () => {
  const [selectedDriver, setSelectedDriver] = useState<any>(null);

  const readyDrivers = [
    { id: 'DRV-1021', name: 'Rajesh Kumar', phone: '9876543210', status: 'AGREEMENT_SIGNED', area: 'Lucknow Central' },
    { id: 'DRV-1022', name: 'Sanjay Singh', phone: '9988776655', status: 'AGREEMENT_SIGNED', area: 'Lucknow Central' },
    { id: 'DRV-1023', name: 'Amit Verma', phone: '9122334455', status: 'AGREEMENT_SIGNED', area: 'Noida Sec 62' },
  ];

  const assetsToAssign = [
    { type: 'BATTERY', icon: 'fa-car-battery', label: 'Primary Battery', serial: 'LV-BATT-0012' },
    { type: 'CHARGER', icon: 'fa-bolt', label: '15A Smart Charger', serial: 'LV-CHG-9901' },
    { type: 'HARNESS', icon: 'fa-plug', label: 'Main Wire Harness', serial: 'N/A' },
    { type: 'STRAP', icon: 'fa-grip-lines', label: 'Mounting Strap', serial: 'N/A' },
  ];

  if (!selectedDriver) {
    return (
      <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold text-gray-800">Assign Assets to Onboarded Drivers</h3>
          <span className="text-xs font-bold px-3 py-1 bg-red-100 text-red-600 rounded-full">
            {readyDrivers.length} PENDING ASSIGNMENT
          </span>
        </div>
        
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50">
              <tr className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
                <th className="px-6 py-4">Driver Details</th>
                <th className="px-6 py-4">Area</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {readyDrivers.map(driver => (
                <tr key={driver.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm text-gray-900">{driver.name}</p>
                    <p className="text-xs text-gray-500">{driver.phone}</p>
                  </td>
                  <td className="px-6 py-4 text-xs font-medium text-gray-600">{driver.area}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-600 rounded text-[10px] font-bold">READY FOR ASSET</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setSelectedDriver(driver)}
                      className="px-4 py-1.5 livguard-red text-white text-xs font-bold rounded-lg shadow-sm"
                    >
                      Assign Assets
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in slide-in-from-right-4 duration-300">
      <button 
        onClick={() => setSelectedDriver(null)}
        className="text-sm font-bold text-gray-500 hover:text-red-600 transition flex items-center"
      >
        <i className="fas fa-arrow-left mr-2"></i> Back to Driver List
      </button>

      <div className="bg-white rounded-2xl p-8 border shadow-sm space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-2xl font-bold">Asset Kit Assignment</h3>
            <p className="text-sm text-gray-500">Syncing serialized assets with IOT and Driver Profile</p>
          </div>
          <div className="px-4 py-2 bg-red-100 text-red-600 rounded-full text-xs font-black">
            DRIVER: {selectedDriver.name} ({selectedDriver.id})
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {assetsToAssign.map((asset, idx) => (
            <div key={idx} className="p-4 border rounded-xl flex items-center space-x-4 bg-gray-50 relative overflow-hidden group">
               <div className="w-12 h-12 rounded-lg livguard-red text-white flex items-center justify-center text-xl shadow-md transition-transform group-hover:scale-110">
                 <i className={`fas ${asset.icon}`}></i>
               </div>
               <div className="flex-1">
                 <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{asset.type}</p>
                 <p className="font-bold text-gray-800">{asset.label}</p>
                 <p className="text-xs font-mono text-gray-500 mt-1">{asset.serial !== 'N/A' ? `SN: ${asset.serial}` : 'Non-Serialized'}</p>
               </div>
               {asset.serial !== 'N/A' && (
                 <button className="px-3 py-1 bg-white border border-red-200 text-red-600 text-[10px] font-black rounded uppercase hover:bg-red-50">
                    Rescan
                 </button>
               )}
            </div>
          ))}
        </div>

        <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-xl space-y-3">
          <div className="flex items-center space-x-2 text-yellow-800">
             <i className="fas fa-satellite-dish animate-pulse"></i>
             <span className="font-bold">IOT Sync in Progress</span>
          </div>
          <p className="text-xs text-yellow-700 leading-relaxed">
            Linking Battery <strong>LV-BATT-0012</strong> with Driver <strong>{selectedDriver.name}</strong>. 
            Calibrating discharge thresholds and geofence parameters for {selectedDriver.area}.
          </p>
          <div className="w-full bg-yellow-200 h-1.5 rounded-full overflow-hidden">
             <div className="bg-yellow-600 h-full w-2/3 animate-pulse"></div>
          </div>
        </div>

        <button 
          onClick={() => {
            alert(`Assets assigned to ${selectedDriver.name}. Driver is now ACTIVE.`);
            setSelectedDriver(null);
          }}
          className="w-full py-4 livguard-red text-white font-black text-lg rounded-xl shadow-xl hover:scale-[1.01] transition-transform flex items-center justify-center space-x-3 active:scale-95"
        >
           <i className="fas fa-lock"></i>
           <span>Seal Kit & Dispatch Asset</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-blue-600 p-6 rounded-2xl text-white shadow-lg flex items-center justify-between group cursor-pointer overflow-hidden">
           <div className="relative z-10">
             <p className="text-xs font-bold text-blue-100 uppercase mb-1">Receipting</p>
             <h4 className="font-bold">Send SMS Receipt</h4>
             <p className="text-xs text-blue-100 mt-2 opacity-80">Instant confirmation to driver's mobile.</p>
           </div>
           <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-all group-hover:rotate-12">
              <i className="fas fa-paper-plane"></i>
           </div>
        </div>
        <div className="bg-slate-800 p-6 rounded-2xl text-white shadow-lg flex items-center justify-between group cursor-pointer">
           <div>
             <p className="text-xs font-bold text-slate-400 uppercase mb-1">Support</p>
             <h4 className="font-bold">Raise Service Ticket</h4>
             <p className="text-xs text-slate-400 mt-2 opacity-80">Exchange or repair request.</p>
           </div>
           <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center group-hover:bg-white/20 transition-all">
              <i className="fas fa-plus"></i>
           </div>
        </div>
      </div>
    </div>
  );
};

export default AssetModule;
