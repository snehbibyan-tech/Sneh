
import React, { useState, useEffect } from 'react';

const ServiceTicketModule: React.FC = () => {
  const [serialNumber, setSerialNumber] = useState('');
  const [isFetching, setIsFetching] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [isPopulated, setIsPopulated] = useState(false);
  const [ticketDetails, setTicketDetails] = useState({
    driverName: '',
    batterySoC: '',
    batterySoH: '',
    temperature: '',
    voltage: '',
    location: '',
    reason: 'DEEP_DISCHARGE',
    remarks: ''
  });

  const handleFetchIOT = (forcedSerial?: string) => {
    const targetSerial = forcedSerial || serialNumber;
    if (!targetSerial) {
      alert("Please enter or scan a Battery Serial Number first.");
      return;
    }

    setIsFetching(true);
    // Simulate API call to IOT Server
    setTimeout(() => {
      setTicketDetails(prev => ({
        ...prev,
        driverName: 'Kailash Singh',
        batterySoC: '14%',
        batterySoH: '92%',
        temperature: '48°C',
        voltage: '41.2V',
        location: 'Hazratganj, Lucknow',
      }));
      setIsFetching(false);
      setIsPopulated(true);
    }, 1200);
  };

  const startScanning = () => {
    setIsScanning(true);
    setIsPopulated(false);
  };

  const simulateScanSuccess = () => {
    const mockSerial = 'LV-BATT-7701';
    setSerialNumber(mockSerial);
    setIsScanning(false);
    handleFetchIOT(mockSerial);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Service Ticket Raised successfully for ${serialNumber}. Asset will be routed to Plant for inspection.`);
    // Reset form
    setSerialNumber('');
    setIsPopulated(false);
    setTicketDetails({
      driverName: '',
      batterySoC: '',
      batterySoH: '',
      temperature: '',
      voltage: '',
      location: '',
      reason: 'DEEP_DISCHARGE',
      remarks: ''
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-500">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="livguard-red p-6 text-white flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold flex items-center">
              <i className="fas fa-tools mr-3 text-red-200"></i>
              Raise Service Ticket
            </h3>
            <p className="text-red-100 text-sm opacity-90 mt-1">Scan battery to auto-fetch health metrics from IOT</p>
          </div>
          <div className="hidden md:block">
             <i className="fas fa-satellite-dish text-4xl opacity-20"></i>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          {/* Scan Section */}
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <label className="block text-xs font-black text-gray-400 uppercase tracking-widest">Battery Identification</label>
              <button 
                type="button"
                onClick={startScanning}
                className="text-xs font-bold text-red-600 hover:text-red-700 flex items-center space-x-1"
              >
                <i className="fas fa-expand"></i>
                <span>Fullscreen Scanner</span>
              </button>
            </div>

            <div className="flex flex-col md:flex-row space-y-3 md:space-y-0 md:space-x-4">
              <div className="flex-1 relative group">
                <i className="fas fa-barcode absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-red-500 transition-colors"></i>
                <input
                  type="text"
                  placeholder="Enter Serial (e.g. LV-BATT-7701)"
                  value={serialNumber}
                  onChange={(e) => setSerialNumber(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-2 border-transparent focus:border-red-500 focus:bg-white rounded-xl outline-none transition font-mono text-sm shadow-inner"
                />
                <button
                  type="button"
                  onClick={startScanning}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-red-600 transition p-2"
                >
                  <i className="fas fa-camera"></i>
                </button>
              </div>
              
              <button
                type="button"
                onClick={() => handleFetchIOT()}
                disabled={isFetching || !serialNumber}
                className={`px-8 py-3 rounded-xl font-bold flex items-center justify-center space-x-2 transition-all ${
                  isFetching || !serialNumber ? 'bg-gray-100 text-gray-400' : 'bg-slate-900 text-white hover:bg-black active:scale-95 shadow-md'
                }`}
              >
                {isFetching ? (
                  <i className="fas fa-circle-notch animate-spin"></i>
                ) : (
                  <i className="fas fa-cloud-download-alt"></i>
                )}
                <span>{isFetching ? 'Fetching...' : 'Fetch IOT Data'}</span>
              </button>
            </div>
          </div>

          {/* Scanner UI Overlay */}
          {isScanning && (
            <div className="fixed inset-0 bg-black/90 z-[100] flex flex-col items-center justify-center p-6 animate-in fade-in duration-300">
               <div className="relative w-full max-w-sm aspect-square border-2 border-white/20 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                  {/* Simulated Camera View */}
                  <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                    <div className="text-center text-white/40 space-y-3">
                      <i className="fas fa-camera text-5xl mb-2 animate-pulse"></i>
                      <p className="text-xs uppercase font-bold tracking-widest">Initialising Camera...</p>
                    </div>
                  </div>
                  
                  {/* Scanner HUD */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
                     <div className="flex justify-between">
                        <div className="w-10 h-10 border-t-4 border-l-4 border-red-600 rounded-tl-lg"></div>
                        <div className="w-10 h-10 border-t-4 border-r-4 border-red-600 rounded-tr-lg"></div>
                     </div>
                     <div className="h-0.5 w-full bg-red-500/50 shadow-[0_0_10px_rgba(239,68,68,1)] animate-[scan_2s_ease-in-out_infinite]"></div>
                     <div className="flex justify-between">
                        <div className="w-10 h-10 border-b-4 border-l-4 border-red-600 rounded-bl-lg"></div>
                        <div className="w-10 h-10 border-b-4 border-r-4 border-red-600 rounded-br-lg"></div>
                     </div>
                  </div>

                  {/* Simulate Scan Button */}
                  <button 
                    type="button"
                    onClick={simulateScanSuccess}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2 bg-white text-black font-black px-6 py-2 rounded-full text-xs hover:bg-red-500 hover:text-white transition-all shadow-xl pointer-events-auto"
                  >
                    SIMULATE SCAN
                  </button>
               </div>

               <p className="mt-8 text-white font-medium text-sm text-center">
                 Position the QR code on the battery within the frame
               </p>
               
               <button 
                type="button"
                onClick={() => setIsScanning(false)}
                className="mt-6 text-white/60 hover:text-white font-bold text-xs uppercase tracking-widest border border-white/20 px-4 py-2 rounded-lg"
               >
                 Cancel
               </button>

               <style>{`
                 @keyframes scan {
                   0%, 100% { transform: translateY(0); opacity: 0.5; }
                   50% { transform: translateY(240px); opacity: 1; }
                 }
               `}</style>
            </div>
          )}

          {/* Autopopulated Details with Health Progress */}
          {isPopulated && (
            <div className="space-y-6 animate-in slide-in-from-top-4 duration-500">
              <div className="p-4 bg-green-50 border border-green-100 rounded-xl flex items-center justify-between">
                 <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center">
                       <i className="fas fa-check text-xs"></i>
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-green-600 uppercase">IOT Connection Stable</p>
                      <p className="text-sm font-bold text-green-900">Registered Driver: {ticketDetails.driverName}</p>
                    </div>
                 </div>
                 <span className="text-[10px] font-mono bg-white px-2 py-1 rounded border border-green-200">LAST SYNC: JUST NOW</span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 bg-gray-50 border rounded-2xl group hover:border-red-200 transition">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Health (SoH)</p>
                  <p className="text-2xl font-black text-gray-900">{ticketDetails.batterySoH}</p>
                  <div className="w-full h-1 bg-gray-200 rounded-full mt-3">
                    <div className="h-full bg-green-500 rounded-full" style={{width: ticketDetails.batterySoH}}></div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border rounded-2xl group hover:border-red-200 transition">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Charge (SoC)</p>
                  <p className="text-2xl font-black text-gray-900">{ticketDetails.batterySoC}</p>
                  <div className="w-full h-1 bg-gray-200 rounded-full mt-3">
                    <div className="h-full bg-red-500 rounded-full" style={{width: ticketDetails.batterySoC}}></div>
                  </div>
                </div>
                <div className="p-4 bg-gray-50 border rounded-2xl group hover:border-red-200 transition">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Temp</p>
                  <p className={`text-2xl font-black ${parseInt(ticketDetails.temperature) > 45 ? 'text-red-600 animate-pulse' : 'text-gray-900'}`}>
                    {ticketDetails.temperature}
                  </p>
                  <p className="text-[10px] text-gray-400 mt-2 font-medium">Internal BMS Sensor</p>
                </div>
                <div className="p-4 bg-gray-50 border rounded-2xl group hover:border-red-200 transition">
                  <p className="text-[10px] font-bold text-gray-400 uppercase mb-2">Voltage</p>
                  <p className="text-2xl font-black text-gray-900">{ticketDetails.voltage}</p>
                  <p className="text-[10px] text-gray-400 mt-2 font-medium">Stable Output</p>
                </div>
              </div>

              <div className="bg-slate-50 border rounded-2xl p-4 flex items-center space-x-3">
                 <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-500">
                    <i className="fas fa-map-marker-alt"></i>
                 </div>
                 <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase">Live GPS Location</p>
                    <p className="text-sm font-bold text-slate-700">{ticketDetails.location}</p>
                 </div>
              </div>
            </div>
          )}

          {/* Manual Input Section */}
          <div className="space-y-6 pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Reason for Request</label>
                <select 
                  value={ticketDetails.reason}
                  onChange={(e) => setTicketDetails({...ticketDetails, reason: e.target.value})}
                  className="w-full p-3.5 border rounded-xl outline-none focus:ring-2 focus:ring-red-500 bg-white"
                >
                  <option value="DEEP_DISCHARGE">Deep Discharge (No Backup)</option>
                  <option value="PHYSICAL_DAMAGE">Physical Damage / Casing Crack</option>
                  <option value="OVERHEATING">Excessive Overheating</option>
                  <option value="SWELLING">Battery Swelling</option>
                  <option value="SHORT_CIRCUIT">Short Circuit / Fuse Blown</option>
                  <option value="OTHER">Other Technical Issues</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-bold text-gray-700">Executive Remarks</label>
                <textarea 
                  placeholder="Additional context for inspection team..."
                  value={ticketDetails.remarks}
                  onChange={(e) => setTicketDetails({...ticketDetails, remarks: e.target.value})}
                  className="w-full p-3.5 border rounded-xl outline-none focus:ring-2 focus:ring-red-500 bg-white min-h-[54px]"
                ></textarea>
              </div>
            </div>
            
            <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 flex items-start space-x-3">
              <i className="fas fa-exclamation-triangle text-orange-500 mt-1"></i>
              <p className="text-xs text-orange-700 leading-relaxed font-medium">
                Generating this ticket marks <strong>{serialNumber || 'the asset'}</strong> for replacement. 
                Ensure the driver is informed about the swap process at the franchise point.
              </p>
            </div>
          </div>

          <div className="pt-6 border-t flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-xs text-gray-400 font-medium">
              <i className="fas fa-user-shield mr-2"></i> Authorized by {localStorage.getItem('user_name') || 'Vikram Singh (KAE)'}
            </div>
            <button
              type="submit"
              disabled={!isPopulated}
              className={`w-full md:w-auto px-12 py-4 rounded-xl font-black text-lg shadow-xl transition-all ${
                isPopulated 
                ? 'livguard-red text-white hover:scale-105 active:scale-95 shadow-red-200' 
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
              }`}
            >
              Generate Service Ticket
            </button>
          </div>
        </form>
      </div>

      {/* Simplified Transit Tracking */}
      <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-10">
           <i className="fas fa-truck-moving text-8xl -rotate-12"></i>
        </div>
        <h4 className="font-bold text-xs uppercase tracking-widest text-slate-400 mb-6 flex items-center">
          <span className="w-1.5 h-1.5 bg-red-500 rounded-full mr-2"></span>
          Fleet Recovery Pipeline
        </h4>
        <div className="space-y-4 relative z-10">
          {[
            { id: 'BATT-9921', path: 'Franchise ➔ Hub', status: 'In-Transit', color: 'bg-yellow-500' },
            { id: 'BATT-1022', path: 'Plant A Inspection', status: 'Analyzing', color: 'bg-blue-500' },
          ].map((item, i) => (
            <div key={i} className="flex items-center justify-between text-sm p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition">
              <div className="flex items-center space-x-4">
                <div className={`w-10 h-10 rounded-xl ${item.color}/20 flex items-center justify-center`}>
                  <i className={`fas ${item.status === 'In-Transit' ? 'fa-truck' : 'fa-flask'} text-${item.color.split('-')[1]}-500`}></i>
                </div>
                <div>
                  <p className="font-bold">{item.id}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{item.path}</p>
                </div>
              </div>
              <span className={`text-[10px] font-black px-3 py-1 ${item.color} text-slate-900 rounded-full`}>{item.status.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceTicketModule;
