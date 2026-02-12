
import React from 'react';

const PRDViewer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="livguard-red p-8 text-white">
        <h1 className="text-3xl font-black mb-2 uppercase tracking-tight">Product Requirement Document (PRD)</h1>
        <p className="text-red-100 opacity-90">Livguard EV Subscription Business - Application V1.0</p>
      </div>
      
      <div className="p-8 space-y-10 text-gray-800 leading-relaxed">
        <section>
          <h2 className="text-xl font-bold border-b-2 border-red-500 pb-2 mb-4 flex items-center">
             <i className="fas fa-bullseye text-red-600 mr-3"></i> Executive Summary
          </h2>
          <p className="mb-4">
            Livguard is launching an E-rickshaw EV battery subscription model. The primary objective of this application 
            is to digitize the offline field sales process where executives (KAEs) onboard drivers, manage physical assets 
            (batteries, chargers), track inventory health via IOT, and ensure timely revenue collection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
             <div className="bg-red-50 p-4 rounded-xl border border-red-100">
                <p className="font-bold text-red-900 text-sm mb-1">Target Audience</p>
                <p className="text-sm text-red-800">Field Executives (KAE), Operations Managers, E-Rickshaw Drivers</p>
             </div>
             <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                <p className="font-bold text-blue-900 text-sm mb-1">Key Constraint</p>
                <p className="text-sm text-blue-800">Must work in low-connectivity areas; focus on QR/Serial Scanning</p>
             </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold border-b-2 border-red-500 pb-2 mb-4 flex items-center">
             <i className="fas fa-users-gear text-red-600 mr-3"></i> Hierarchy & Access Control
          </h2>
          <ul className="space-y-3">
             <li className="flex items-start">
                <span className="font-bold min-w-[140px] text-red-600">Business Head</span>
                <span>Strategic dashboard view of entire nation-wide revenue & health metrics.</span>
             </li>
             <li className="flex items-start">
                <span className="font-bold min-w-[140px] text-red-600">OM / RM / KAM</span>
                <span>Regional management (75 KAEs per OM). Approval for asset write-offs and large-scale PR/POs.</span>
             </li>
             <li className="flex items-start">
                <span className="font-bold min-w-[140px] text-red-600">KAE</span>
                <span>Day-to-day driver interactions: Onboarding, Rent Collection, Asset Swaps.</span>
             </li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold border-b-2 border-red-500 pb-2 mb-4 flex items-center">
             <i className="fas fa-boxes-stacked text-red-600 mr-3"></i> MVP Phase 1: Driver Lifecycle
          </h2>
          <div className="space-y-6">
            <div className="relative pl-8 border-l-2 border-gray-100">
               <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full livguard-red border-2 border-white"></div>
               <h4 className="font-bold text-gray-900 mb-1">1. Smart Onboarding</h4>
               <p className="text-sm text-gray-600">Digital KYC through AuthBridge/HyperVerge. OCR for Aadhar/PAN cards to minimize data entry errors by KAE.</p>
            </div>
            <div className="relative pl-8 border-l-2 border-gray-100">
               <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full livguard-red border-2 border-white"></div>
               <h4 className="font-bold text-gray-900 mb-1">2. E-Sign Legality</h4>
               <p className="text-sm text-gray-600">Integration with Leegality for bilingual subscription agreements. Instant SMS links sent to driver for OTP-based signing.</p>
            </div>
            <div className="relative pl-8 border-l-2 border-gray-100">
               <div className="absolute top-0 -left-[9px] w-4 h-4 rounded-full livguard-red border-2 border-white"></div>
               <h4 className="font-bold text-gray-900 mb-1">3. Asset Kits</h4>
               <p className="text-sm text-gray-600">Binding serialized Battery/Charger to Driver ID via QR code scanning. Automatic sync with cloud-based IOT monitoring.</p>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold border-b-2 border-red-500 pb-2 mb-4 flex items-center">
             <i className="fas fa-truck-ramp-box text-red-600 mr-3"></i> MVP Phase 2: Inventory Control
          </h2>
          <div className="bg-gray-50 p-6 rounded-2xl border space-y-4">
             <div>
                <h4 className="font-bold flex items-center text-sm uppercase text-gray-500 mb-2">
                  <i className="fas fa-check-circle text-green-500 mr-2"></i> PDI Logic
                </h4>
                <p className="text-sm">Pre-Delivery Inspection is mandatory at two points: (1) Truck loading at Plant, (2) Receipt at Warehouse. Discrepancies auto-trigger a 'Transit Shortage' ticket.</p>
             </div>
             <div>
                <h4 className="font-bold flex items-center text-sm uppercase text-gray-500 mb-2">
                  <i className="fas fa-wave-square text-blue-500 mr-2"></i> IOT & Alerts
                </h4>
                <p className="text-sm">Real-time SoC, SoH, and location from BMS. Alerts (Overcharge/Deep Discharge) go to the Driver (App Notification/SMS) and KAE (Dashboard).</p>
             </div>
          </div>
        </section>

        <div className="pt-6 text-center border-t italic text-gray-400 text-xs">
          Proprietary Property of Livguard Energy Technologies. Internal Use Only.
        </div>
      </div>
    </div>
  );
};

export default PRDViewer;
