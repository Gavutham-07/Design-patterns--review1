import React from 'react';
import { Smartphone } from 'lucide-react';

const Devices: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold flex items-center space-x-2 border-b border-gray-700 pb-4 mb-6">
        <Smartphone className="w-6 h-6 text-purple-400" />
        <span>Device Management</span>
      </h1>
      <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg text-gray-300">
        Simulated devices will go here.
      </div>
    </div>
  );
};

export default Devices;
