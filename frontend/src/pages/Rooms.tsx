import React from 'react';
import { Home } from 'lucide-react';

const Rooms: React.FC = () => {
  return (
    <div className="flex flex-col space-y-6">
      <h1 className="text-2xl font-bold flex items-center space-x-2 border-b border-gray-700 pb-4 mb-6">
        <Home className="w-6 h-6 text-blue-400" />
        <span>Room Management</span>
      </h1>
      <div className="bg-gray-800 p-6 rounded-2xl border border-gray-700 shadow-lg text-gray-300">
        Rooms overview will go here.
      </div>
    </div>
  );
};

export default Rooms;
