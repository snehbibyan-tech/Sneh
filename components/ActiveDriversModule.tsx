
import React, { useState } from 'react';

const ActiveDriversModule: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const activeDrivers = [
    { id: 'DRV-0001', name: 'Ravi Shankar', area: 'Lucknow Central', phone: '9001122334', assets: ['BATT-7701', 'CHG-102'], status: 'ACTIVE', batteryHealth: 98 },
    { id: 'DRV-0005', name: 'Mohammed Yusuf', area: 'Lucknow North', phone: '9004455667', assets: ['BATT-8821', 'CHG-551'], status: 'ACTIVE', batteryHealth: 92 },
    { id: 'DRV-0012', name: 'Deepak Tyagi', area: 'Kanpur South', phone: '9880011223', assets: ['BATT-3311', 'CHG-992'], status: 'ACTIVE', batteryHealth: 85 },
    { id: 'DRV-0024', name: 'Sohan Lal', area: 'Noida Sec 62', phone: '9776655443', assets: ['BATT-1102', 'CHG-001'], status: 'ACTIVE', batteryHealth: 99 },
  ];

  const filteredDrivers = activeDrivers.filter(d => 
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    d.id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-xl font-bold text-gray-800">Fleet Active Drivers</h3>
        <div className="relative">
          <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="Search by name or ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 border rounded-xl w-full md:w-64 outline-none focus:ring-2 focus:ring-red-500"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-50 text-[10px] font-black text-gray-400 uppercase tracking-widest">
            <tr>
              <th className="px-6 py-4">Driver Profile</th>
              <th className="px-6 py-4">Area & Contact</th>
              <th className="px-6 py-4">Assigned Assets</th>
              <th className="px-6 py-4">Battery Health</th>
              <th className="px-6 py-4">Billing</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 text-sm">
            {filteredDrivers.map(driver => (
              <tr key={driver.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4">
                  <p className="font-bold text-gray-900">{driver.name}</p>
                  <p className="text-[10px] text-gray-400 font-mono tracking-tighter">{driver.id}</p>
                </td>
                <td className="px-6 py-4">
                  <p className="font-medium text-gray-600">{driver.area}</p>
                  <p className="text-xs text-gray-400">{driver.phone}</p>
                </td>
                <td className="px-6 py-4">
                  <div className="flex flex-wrap gap-1">
                    {driver.assets.map(a => (
                      <span key={a} className="px-1.5 py-0.5 bg-slate-100 text-slate-600 rounded text-[10px] font-bold border border-slate-200">
                        {a}
                      </span>
                    ))}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center space-x-2">
                    <span className={`font-bold ${driver.batteryHealth < 90 ? 'text-orange-500' : 'text-green-600'}`}>
                      {driver.batteryHealth}%
                    </span>
                    <div className="w-12 bg-gray-100 h-1 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${driver.batteryHealth < 90 ? 'bg-orange-500' : 'bg-green-500'}`} 
                        style={{ width: `${driver.batteryHealth}%` }}
                      ></div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                   <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-black">PAID</span>
                </td>
                <td className="px-6 py-4 text-right">
                  <button className="p-2 text-gray-400 hover:text-red-600 transition">
                    <i className="fas fa-ellipsis-v"></i>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredDrivers.length === 0 && (
          <div className="p-12 text-center text-gray-400 font-medium">
             No active drivers found matching your search.
          </div>
        )}
      </div>
    </div>
  );
};

export default ActiveDriversModule;
