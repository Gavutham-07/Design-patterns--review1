import React, { useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Power, Thermometer, Droplets, Activity, Settings, User as UserIcon, Home, Shield, Bell } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { logout } = useAuth();
  
  // Dummy State for Digital Twin
  const [lightsOn, setLightsOn] = useState(false);
  const [temperature, setTemperature] = useState(24);
  const [motion, setMotion] = useState(false);
  
  const triggerMotion = () => {
    setMotion(true);
    setTimeout(() => {
        setLightsOn(true);
        setMotion(false);
    }, 1000);
  };

  return (
    <div className="flex flex-col space-y-6">

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Sensor Simulation Panel */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg flex flex-col space-y-6">
          <h2 className="text-lg font-semibold flex items-center space-x-2 border-b border-gray-700 pb-2">
            <Activity className="w-5 h-5 text-green-400" />
            <span>Sensor Simulation</span>
          </h2>
          <div className="space-y-4">
            <button onClick={triggerMotion} className="w-full bg-blue-600 hover:bg-blue-500 text-white py-3 rounded-xl transition flex justify-center items-center space-x-2">
              <UserIcon className="w-5 h-5" />
              <span>Trigger Motion Sensor</span>
            </button>
            <div className="flex justify-between items-center bg-gray-700 p-4 rounded-xl">
              <span className="flex items-center space-x-2 text-gray-300">
                <Thermometer className="w-5 h-5 text-orange-400" />
                <span>Temperature</span>
              </span>
              <div className="flex items-center space-x-4">
                <button onClick={() => setTemperature(t => t - 1)} className="px-3 py-1 bg-gray-600 rounded-lg hover:bg-gray-500">-</button>
                <span className="font-bold text-xl">{temperature}°C</span>
                <button onClick={() => setTemperature(t => t + 1)} className="px-3 py-1 bg-gray-600 rounded-lg hover:bg-gray-500">+</button>
              </div>
            </div>
          </div>
        </div>

        {/* Digital Twin State */}
        <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg flex flex-col space-y-6 lg:col-span-2">
          <h2 className="text-lg font-semibold flex items-center space-x-2 border-b border-gray-700 pb-2">
            <Shield className="w-5 h-5 text-purple-400" />
            <span>Digital Twin Status</span>
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className={`p-6 rounded-xl border ${lightsOn ? 'bg-yellow-500/20 border-yellow-500/50' : 'bg-gray-700 border-gray-600'} transition-all duration-300 flex flex-col items-center space-y-3`}>
              <Power className={`w-8 h-8 ${lightsOn ? 'text-yellow-400' : 'text-gray-400'}`} />
              <span className="font-medium text-gray-200">Living Room Light</span>
              <span className={`text-sm px-2 py-1 rounded-full ${lightsOn ? 'bg-yellow-500/30 text-yellow-300' : 'bg-gray-600 text-gray-400'}`}>
                {lightsOn ? 'ON' : 'OFF'}
              </span>
            </div>
            
            <div className={`p-6 rounded-xl border ${motion ? 'bg-red-500/20 border-red-500/50' : 'bg-gray-700 border-gray-600'} transition-all duration-300 flex flex-col items-center space-y-3`}>
              <Activity className={`w-8 h-8 ${motion ? 'text-red-400' : 'text-gray-400'}`} />
              <span className="font-medium text-gray-200">Motion Sensor</span>
              <span className={`text-sm px-2 py-1 rounded-full ${motion ? 'bg-red-500/30 text-red-300' : 'bg-gray-600 text-gray-400'}`}>
                {motion ? 'DETECTED' : 'CLEAR'}
              </span>
            </div>

            <div className="p-6 rounded-xl border bg-gray-700 border-gray-600 flex flex-col items-center space-y-3">
              <Thermometer className="w-8 h-8 text-orange-400" />
              <span className="font-medium text-gray-200">Thermostat</span>
              <span className="text-sm px-2 py-1 rounded-full bg-orange-500/30 text-orange-300 font-bold">
                {temperature}°C
              </span>
            </div>

            <div className="p-6 rounded-xl border bg-gray-700 border-gray-600 flex flex-col items-center space-y-3">
              <Droplets className="w-8 h-8 text-blue-400" />
              <span className="font-medium text-gray-200">Humidity</span>
              <span className="text-sm px-2 py-1 rounded-full bg-blue-500/30 text-blue-300 font-bold">
                45%
              </span>
            </div>
          </div>
          
          {/* Decision Logs */}
          <div className="mt-4">
             <h3 className="text-md font-medium text-gray-400 mb-3 uppercase tracking-wider text-xs">Recent Decision Logs</h3>
             <div className="bg-gray-900 rounded-lg p-4 space-y-2 border border-gray-700 h-48 overflow-y-auto font-mono text-sm">
                <div className="text-gray-300"><span className="text-green-400">[2026-08-05 10:45:01]</span> System initialization complete. Digital twin synced.</div>
                {motion && <div className="text-gray-300"><span className="text-yellow-400">[EVENT]</span> Motion detected in Living Room.</div>}
                {lightsOn && <div className="text-gray-300"><span className="text-blue-400">[DECISION]</span> Rule 'R-101' evaluated TRUE. Strategy: NormalStrategy. Turning Living Room Light ON.</div>}
             </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
