import React from 'react';
import { AlignLeft } from 'lucide-react';

const DecisionLogs: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold flex items-center space-x-2 border-b border-gray-700 pb-4 mb-6">
        <AlignLeft className="w-6 h-6 text-orange-400" />
        <span>Decision Logs</span>
      </h1>
      <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg text-gray-300">
        Decision logs and explainability module will go here.
      </div>
    </div>
  );
};

export default DecisionLogs;
