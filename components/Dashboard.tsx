
import React from 'react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Drivers', value: '1,248', icon: 'fa-id-card', color: 'blue' },
    { label: 'Batteries Deployed', value: '2,512', icon: 'fa-car-battery', color: 'green' },
    { label: 'Pending PDI', value: '18', icon: 'fa-clipboard-check', color: 'yellow' },
    { label: 'Monthly Rent Target', value: '₹4.2M', icon: 'fa-indian-rupee-sign', color: 'red' },
  ];

  const recentAlerts = [
    { id: 1, type: 'DEEP_DISCHARGE', driver: 'Mohan Lal', asset: 'BATT-9921', time: '10 mins ago', severity: 'HIGH' },
    { id: 2, type: 'OVERCHARGE', driver: 'Suresh Kumar', asset: 'BATT-1022', time: '25 mins ago', severity: 'MEDIUM' },
    { id: 3, type: 'PDI_REJECTED', location: 'Warehouse Lucknow-B', time: '1 hour ago', severity: 'CRITICAL' },
  ];

  return (
    <div className="space-y-8">
      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center space-x-4">
            <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-xl text-white livguard-red shadow-lg`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-500">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Active Alerts */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-800">Operational Alerts</h3>
            <button className="text-sm text-red-600 font-semibold hover:underline">View All</button>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            {recentAlerts.map(alert => (
              <div key={alert.id} className="p-4 flex items-start justify-between">
                <div className="flex space-x-3">
                  <div className={`mt-1 h-2 w-2 rounded-full ${alert.severity === 'HIGH' || alert.severity === 'CRITICAL' ? 'bg-red-500 animate-pulse' : 'bg-yellow-500'}`}></div>
                  <div>
                    <p className="font-semibold text-sm text-gray-900">
                      {alert.type.replace('_', ' ')}: {alert.driver || alert.location}
                    </p>
                    <p className="text-xs text-gray-500">{alert.asset && `Asset: ${alert.asset} | `}{alert.time}</p>
                  </div>
                </div>
                <button className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded text-xs font-medium text-gray-700">Acknowledge</button>
              </div>
            ))}
          </div>
        </div>

        {/* Fleet Distribution */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-lg font-bold text-gray-800 mb-6">Fleet Health</h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Healthy</span>
                <span className="font-bold">92%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '92%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Low Health (Under 60%)</span>
                <span className="font-bold">5.4%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '5%' }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600">Critical / Deep Discharge</span>
                <span className="font-bold">2.6%</span>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '3%' }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
