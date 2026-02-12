
import React, { useState } from 'react';

const steps = [
  { id: 1, name: 'Personal Details', icon: 'fa-user' },
  { id: 2, name: 'KYC & Verification', icon: 'fa-shield-halved' },
  { id: 3, name: 'Legality & Signing', icon: 'fa-file-signature' },
  { id: 4, name: 'Initial Payment', icon: 'fa-money-bill-transfer' },
];

const OnboardingModule: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);
  const [otpSent, setOtpSent] = useState(false);
  const [otpVerified, setOtpVerified] = useState(false);
  const [otp, setOtp] = useState('');

  const nextStep = () => {
    if (activeStep === 1 && !otpVerified) {
      alert("Please verify the mobile number with OTP first.");
      return;
    }
    setActiveStep(prev => Math.min(prev + 1, steps.length));
  };
  const prevStep = () => setActiveStep(prev => Math.max(prev - 1, 1));

  const handleSendOtp = () => {
    setOtpSent(true);
    // Simulation of OTP sending
    console.log("OTP Sent to driver");
  };

  const handleVerifyOtp = () => {
    if (otp === '1234') {
      setOtpVerified(true);
    } else {
      alert("Invalid OTP. Try 1234 for demo.");
    }
  };

  const renderStepContent = () => {
    switch(activeStep) {
      case 1:
        return (
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Step 1: Capture Driver Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input 
                  type="text" 
                  className="w-full p-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-red-500 outline-none" 
                  placeholder="As per Aadhar"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Mobile Number</label>
                <div className="flex space-x-2">
                  <input 
                    type="tel" 
                    disabled={otpVerified}
                    className="flex-1 p-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-500 disabled:bg-gray-50" 
                    placeholder="+91-0000000000"
                  />
                  {!otpVerified && (
                    <button 
                      onClick={handleSendOtp}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg font-bold text-sm hover:bg-red-700 transition"
                    >
                      {otpSent ? 'Resend' : 'Send OTP'}
                    </button>
                  )}
                  {otpVerified && (
                    <div className="flex items-center text-green-600 font-bold text-sm bg-green-50 px-3 rounded-lg border border-green-200">
                      <i className="fas fa-check-circle mr-2"></i> Verified
                    </div>
                  )}
                </div>
                {otpSent && !otpVerified && (
                  <div className="flex items-center space-x-2 mt-3 animate-in fade-in slide-in-from-top-2">
                    <input 
                      type="text" 
                      value={otp}
                      onChange={(e) => setOtp(e.target.value)}
                      maxLength={4}
                      className="w-24 p-2 border border-red-300 rounded-lg text-center font-bold tracking-widest outline-none focus:ring-2 focus:ring-red-500" 
                      placeholder="0000"
                    />
                    <button 
                      onClick={handleVerifyOtp}
                      className="px-4 py-2 bg-slate-800 text-white rounded-lg font-bold text-sm"
                    >
                      Verify OTP
                    </button>
                  </div>
                )}
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">Operational Area</label>
                <select className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:ring-2 focus:ring-red-500">
                  <option>Lucknow Central</option>
                  <option>Kanpur South</option>
                  <option>Noida Sector 62</option>
                </select>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Step 2: 3rd Party BGV Integration</h4>
            <div className="p-6 bg-blue-50 border border-blue-200 rounded-xl flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl">
                <i className="fas fa-search"></i>
              </div>
              <div className="flex-1">
                <p className="font-bold text-blue-900">Background Verification Sync</p>
                <p className="text-sm text-blue-700">We are fetching verification details from AuthBridge.</p>
              </div>
              <div className="px-4 py-2 bg-white rounded-lg border border-blue-300 font-bold text-blue-600 text-sm">
                RUNNING
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 border border-green-200 bg-green-50 rounded-lg">
                <p className="text-xs text-green-600 font-bold uppercase">Identity</p>
                <p className="font-semibold">Aadhar Verified</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-400 font-bold uppercase">Criminal</p>
                <p className="font-semibold text-gray-400">Processing...</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <p className="text-xs text-gray-400 font-bold uppercase">Address</p>
                <p className="font-semibold text-gray-400">Processing...</p>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-4">
             <h4 className="text-lg font-bold text-gray-800">Step 3: Agreement Generation</h4>
             <div className="border rounded-xl overflow-hidden">
                <div className="bg-gray-100 p-3 border-b text-sm font-bold flex justify-between">
                  <span>SUBSCRIPTION_AGREEMENT_V2.PDF</span>
                  <span className="text-red-600">Preview</span>
                </div>
                <div className="p-8 text-center text-gray-400 italic">
                  Agreement content dynamically generated via Leegality API...
                </div>
             </div>
             <button className="w-full py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition">
                Send E-Sign Link to Driver
             </button>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <h4 className="text-lg font-bold">Step 4: Subscription Activation Payment</h4>
            <div className="bg-gray-50 border p-6 rounded-xl text-center space-y-4">
              <p className="text-sm text-gray-500 uppercase font-bold tracking-widest">Amount to Pay</p>
              <p className="text-5xl font-black text-gray-900">₹2,500<span className="text-lg font-medium text-gray-400">.00</span></p>
              <div className="flex justify-center space-x-3">
                <div className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded">REFUNDABLE DEP.</div>
                <div className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">MONTH 1 RENT</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-red-500 transition flex flex-col items-center">
                <i className="fas fa-qrcode text-2xl mb-2"></i>
                <span className="font-bold text-sm">UPI / QR</span>
              </button>
              <button className="p-4 border-2 border-gray-200 rounded-xl hover:border-red-500 transition flex flex-col items-center">
                <i className="fas fa-money-bill-1 text-2xl mb-2"></i>
                <span className="font-bold text-sm">Cash at Franchise</span>
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Stepper */}
      <div className="relative flex justify-between items-center px-4">
        <div className="absolute top-1/2 left-0 w-full h-1 bg-gray-200 -z-10 -translate-y-1/2"></div>
        {steps.map(step => (
          <div key={step.id} className="flex flex-col items-center">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all ${
              activeStep >= step.id ? 'livguard-red border-red-500 text-white' : 'bg-white border-gray-300 text-gray-400'
            }`}>
              {activeStep > step.id ? <i className="fas fa-check"></i> : step.id}
            </div>
            <span className={`text-[10px] mt-2 font-bold uppercase tracking-tighter ${activeStep >= step.id ? 'text-red-600' : 'text-gray-400'}`}>
              {step.name}
            </span>
          </div>
        ))}
      </div>

      {/* Main Form Content */}
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 min-h-[450px] flex flex-col justify-between">
        <div className="flex-1">
          {renderStepContent()}
        </div>

        <div className="flex justify-between mt-8 pt-6 border-t">
          <button 
            onClick={prevStep}
            disabled={activeStep === 1}
            className="px-6 py-2 rounded-lg font-bold text-gray-500 hover:bg-gray-100 disabled:opacity-30"
          >
            Back
          </button>
          <button 
            onClick={nextStep}
            className="px-8 py-2 livguard-red text-white rounded-lg font-bold hover:bg-red-700 shadow-md transition-all active:scale-95"
          >
            {activeStep === steps.length ? 'Finish & Activate' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingModule;
