
import React, { useState } from 'react';

const InventoryModule: React.FC = () => {
  const [showPDIModal, setShowPDIModal] = useState(false);
  const [showPRModal, setShowPRModal] = useState(false);
  const [showPOModal, setShowPOModal] = useState(false);

  const pendingShipments = [
    { id: 'SH-7721', type: 'PO', assets: '100x Batteries', supplier: 'Plant-A', status: 'IN_TRANSIT', date: '2023-11-20' },
    { id: 'SH-7722', type: 'PR', assets: '50x Chargers', supplier: 'Lucknow Hub', status: 'AT_WAREHOUSE', date: '2023-11-21' },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-bold text-gray-800">Inventory & Logistics</h3>
        <div className="flex space-x-3">
          <button 
            onClick={() => setShowPRModal(true)}
            className="px-4 py-2 border-2 border-red-600 text-red-600 font-bold rounded-lg hover:bg-red-50 transition active:scale-95"
          >
            Create PR
          </button>
          <button 
            onClick={() => setShowPOModal(true)}
            className="px-4 py-2 livguard-red text-white font-bold rounded-lg shadow-md transition active:scale-95"
          >
            Create PO
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Total Stock (Batteries)</p>
          <p className="text-3xl font-black">4,200</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Available for Assignment</p>
          <p className="text-3xl font-black text-green-600">842</p>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm transition hover:shadow-md">
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-2">Damaged / Buffer</p>
          <p className="text-3xl font-black text-red-600">124</p>
        </div>
      </div>

      {/* Shipments & PDI */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-4 border-b bg-gray-50 flex items-center justify-between">
          <span className="font-bold text-gray-700">Incoming Shipments / PDI Queue</span>
          <span className="text-xs font-bold px-2 py-1 bg-red-100 text-red-600 rounded">2 PENDING PDI</span>
        </div>
        <table className="w-full text-left">
          <thead>
            <tr className="text-xs font-bold text-gray-500 bg-gray-50 uppercase tracking-wider">
              <th className="px-6 py-3">ID</th>
              <th className="px-6 py-3">Type</th>
              <th className="px-6 py-3">Assets</th>
              <th className="px-6 py-3">Status</th>
              <th className="px-6 py-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {pendingShipments.map(item => (
              <tr key={item.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-bold text-sm">{item.id}</td>
                <td className="px-6 py-4 text-sm">
                   <span className={`px-2 py-1 rounded text-[10px] font-black ${item.type === 'PO' ? 'bg-blue-100 text-blue-700' : 'bg-purple-100 text-purple-700'}`}>{item.type}</span>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.assets}</td>
                <td className="px-6 py-4">
                   <span className="flex items-center space-x-1.5">
                     <span className={`w-2 h-2 rounded-full ${item.status === 'IN_TRANSIT' ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`}></span>
                     <span className="text-xs font-semibold text-gray-700">{item.status.replace('_', ' ')}</span>
                   </span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button 
                    onClick={() => setShowPDIModal(true)}
                    className="px-4 py-1.5 bg-slate-900 text-white text-xs font-bold rounded-lg hover:bg-black transition shadow-sm"
                  >
                    Perform PDI
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* PR Modal */}
      {showPRModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h4 className="text-lg font-black uppercase tracking-tight">Create Purchase Requisition (PR)</h4>
              <button onClick={() => setShowPRModal(false)} className="text-gray-400 hover:text-black transition">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-6 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Item Category</label>
                    <select className="w-full p-2.5 border rounded-lg text-sm">
                      <option>Battery - Lithium Ion</option>
                      <option>Charger - 15A</option>
                      <option>Consumables (Harness/Strap)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Quantity Required</label>
                    <input type="number" className="w-full p-2.5 border rounded-lg text-sm" placeholder="e.g. 50" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Required Date</label>
                    <input type="date" className="w-full p-2.5 border rounded-lg text-sm" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Justification</label>
                    <textarea className="w-full p-2.5 border rounded-lg text-sm h-20" placeholder="State reason for requisition..."></textarea>
                  </div>
               </div>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end space-x-3 border-t">
               <button onClick={() => setShowPRModal(false)} className="px-6 py-2 text-gray-500 font-bold rounded-lg hover:bg-gray-100">Cancel</button>
               <button onClick={() => setShowPRModal(false)} className="px-8 py-2 livguard-red text-white font-bold rounded-lg shadow-lg">Submit Requisition</button>
            </div>
          </div>
        </div>
      )}

      {/* PO Modal */}
      {showPOModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h4 className="text-lg font-black uppercase tracking-tight">Generate Purchase Order (PO)</h4>
              <button onClick={() => setShowPOModal(false)} className="text-gray-400 hover:text-black transition">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-6 space-y-4">
               <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Reference PR #</label>
                    <select className="w-full p-2.5 border rounded-lg text-sm">
                      <option>Select Approved PR</option>
                      <option>PR-1120 (50x Batteries)</option>
                      <option>PR-1121 (20x Chargers)</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Select Supplier</label>
                    <select className="w-full p-2.5 border rounded-lg text-sm">
                      <option>Livguard Main Plant (Internal)</option>
                      <option>Excide Industries (External)</option>
                      <option>Delta Electronics</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Billing Entity</label>
                    <select className="w-full p-2.5 border rounded-lg text-sm">
                      <option>Livguard EV Subscriptions Pvt Ltd</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Expected SLA (Days)</label>
                    <input type="number" className="w-full p-2.5 border rounded-lg text-sm" defaultValue="15" />
                  </div>
               </div>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end space-x-3 border-t">
               <button onClick={() => setShowPOModal(false)} className="px-6 py-2 text-gray-500 font-bold rounded-lg hover:bg-gray-100">Discard</button>
               <button onClick={() => setShowPOModal(false)} className="px-8 py-2 bg-slate-900 text-white font-bold rounded-lg shadow-lg">Release PO</button>
            </div>
          </div>
        </div>
      )}

      {/* PDI Modal Simulation */}
      {showPDIModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b flex justify-between items-center bg-gray-50">
              <h4 className="text-lg font-black uppercase tracking-tight">PDI Checklist (Pre-Delivery Inspection)</h4>
              <button onClick={() => setShowPDIModal(false)} className="text-gray-400 hover:text-black transition">
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="p-6 space-y-6">
               <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-widest">SCAN SHIPMENT CHALAN</p>
                    <div className="border-2 border-dashed border-red-200 bg-red-50 rounded-xl p-8 flex flex-col items-center cursor-pointer hover:bg-red-100 transition">
                        <i className="fas fa-camera text-red-500 text-3xl mb-2"></i>
                        <p className="text-xs font-bold text-red-600">Open Camera to Scan</p>
                    </div>
                  </div>
                  {[
                    'Physical Damage Check',
                    'Terminal Corrosion',
                    'Serial Matching (QR)',
                    'Charge Level Verification'
                  ].map((check, idx) => (
                    <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                      <input type="checkbox" className="w-5 h-5 accent-red-600 rounded" />
                      <span className="text-sm font-medium">{check}</span>
                    </div>
                  ))}
               </div>
               <textarea 
                  className="w-full p-3 border rounded-xl text-sm h-24 outline-none focus:ring-1 focus:ring-red-500"
                  placeholder="Additional remarks or reason for rejection..."
               ></textarea>
            </div>
            <div className="p-4 bg-gray-50 flex justify-end space-x-3 border-t">
               <button 
                  onClick={() => setShowPDIModal(false)}
                  className="px-6 py-2 bg-gray-200 text-gray-700 font-bold rounded-lg hover:bg-gray-300 transition"
               >
                 Reject & Raise PR
               </button>
               <button 
                  onClick={() => setShowPDIModal(false)}
                  className="px-8 py-2 livguard-red text-white font-bold rounded-lg shadow-lg hover:scale-105 active:scale-95 transition-all"
               >
                 Pass & Add to Inventory
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InventoryModule;
