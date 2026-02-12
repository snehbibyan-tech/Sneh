
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const data = [
  { time: '08:00', voltage: 48, current: 20 },
  { time: '10:00', voltage: 47, current: 25 },
  { time: '12:00', voltage: 45, current: 30 },
  { time: '14:00', voltage: 42, current: 40 },
  { time: '16:00', voltage: 39, current: 45 },
  { time: '18:00', voltage: 44, current: 15 },
  { time: '20:00', voltage: 52, current: 5 },
];

const IOTMonitor: React.FC = () => {
  return (
    <div className="space-y-6">
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm col-span-2">
            <h3 className="font-bold mb-6 flex items-center justify-between">
              <span>Real-time Fleet Load (Amps)</span>
              <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded">LIVE</span>
            </h3>
            <div className="h-[300px]">
               <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={data}>
                    <defs>
                      <linearGradient id="colorCurrent" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#E31E24" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#E31E24" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#999'}} />
                    <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
                    <Area type="monotone" dataKey="current" stroke="#E31E24" fillOpacity={1} fill="url(#colorCurrent)" />
                  </AreaChart>
               </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-slate-900 rounded-2xl p-6 text-white shadow-xl flex flex-col justify-between">
             <div>
                <h4 className="font-bold text-slate-400 text-xs uppercase tracking-widest mb-4">Critical Alerts Summary</h4>
                <div className="space-y-4">
                   <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-3">
                         <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,1)]"></div>
                         <span className="text-sm font-medium">Deep Discharge</span>
                      </div>
                      <span className="text-xl font-black">12</span>
                   </div>
                   <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-3">
                         <div className="w-2 h-2 rounded-full bg-yellow-500 shadow-[0_0_8px_rgba(234,179,8,1)]"></div>
                         <span className="text-sm font-medium">Over-Voltage</span>
                      </div>
                      <span className="text-xl font-black">04</span>
                   </div>
                   <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                      <div className="flex items-center space-x-3">
                         <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                         <span className="text-sm font-medium">Offline Devices</span>
                      </div>
                      <span className="text-xl font-black">08</span>
                   </div>
                </div>
             </div>
             <button className="w-full py-3 bg-red-600 rounded-xl font-bold text-sm hover:bg-red-700 transition">
                Notify Operations Team
             </button>
          </div>
       </div>

       <div className="bg-white rounded-2xl border shadow-sm overflow-hidden">
          <div className="p-4 border-b font-bold text-gray-700">Live Device Monitoring (Active Segments)</div>
          <div className="p-0 overflow-x-auto">
             <table className="w-full text-left">
                <thead className="bg-gray-50 text-[10px] font-black text-gray-500 uppercase tracking-widest">
                   <tr>
                      <th className="px-6 py-4">BMS Serial</th>
                      <th className="px-6 py-4">Driver</th>
                      <th className="px-6 py-4">SoC (%)</th>
                      <th className="px-6 py-4">SoH (%)</th>
                      <th className="px-6 py-4">Temp (°C)</th>
                      <th className="px-6 py-4">Location</th>
                      <th className="px-6 py-4">Status</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-sm">
                   {[
                     { sn: 'LV-BATT-7701', driver: 'Kailash Singh', soc: 82, soh: 99, temp: 32, loc: 'Hazratganj', status: 'Active' },
                     { sn: 'LV-BATT-7702', driver: 'Raju Mechanic', soc: 14, soh: 95, temp: 45, loc: 'Gomti Nagar', status: 'Discharge' },
                     { sn: 'LV-BATT-7703', driver: 'Anwar Bhai', soc: 99, soh: 98, temp: 28, loc: 'Alambagh', status: 'Charging' },
                     { sn: 'LV-BATT-7704', driver: 'Vikram Das', soc: 56, soh: 92, temp: 34, loc: 'Charbagh', status: 'Active' },
                   ].map((row, idx) => (
                     <tr key={idx} className="hover:bg-gray-50">
                        <td className="px-6 py-4 font-mono font-bold text-xs">{row.sn}</td>
                        <td className="px-6 py-4">{row.driver}</td>
                        <td className="px-6 py-4">
                           <div className="flex items-center space-x-2">
                              <span className={`w-8 text-xs font-bold ${row.soc < 20 ? 'text-red-500' : 'text-gray-700'}`}>{row.soc}%</span>
                              <div className="w-16 bg-gray-100 h-1.5 rounded-full overflow-hidden">
                                 <div className={`h-full rounded-full ${row.soc < 20 ? 'bg-red-500' : 'bg-green-500'}`} style={{width: `${row.soc}%`}}></div>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-green-600">{row.soh}%</td>
                        <td className="px-6 py-4">{row.temp}°C</td>
                        <td className="px-6 py-4 text-gray-500">{row.loc}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                             row.status === 'Discharge' ? 'bg-orange-100 text-orange-600' : 
                             row.status === 'Charging' ? 'bg-blue-100 text-blue-600' : 'bg-green-100 text-green-600'
                           }`}>{row.status}</span>
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
          </div>
       </div>
    </div>
  );
};

export default IOTMonitor;
