import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Home, LayoutDashboard, Smartphone, Settings, AlignLeft, Bell, Settings as SettingsIcon } from 'lucide-react';

const MainLayout: React.FC = () => {
  const { logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Rooms', path: '/rooms', icon: <Home className="w-5 h-5" /> },
    { name: 'Devices', path: '/devices', icon: <Smartphone className="w-5 h-5" /> },
    { name: 'Automation', path: '/automation', icon: <Settings className="w-5 h-5" /> },
    { name: 'Decision Logs', path: '/logs', icon: <AlignLeft className="w-5 h-5" /> },
  ];

  return (
    <div className="flex h-screen bg-gray-900 text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col hidden md:flex">
        <div className="p-6 flex items-center space-x-3 border-b border-gray-800">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
            <Home className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">SmartHome</span>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const isActive = location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive 
                    ? 'bg-blue-600/10 text-blue-400 font-medium' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-gray-200'
                }`}
              >
                {item.icon}
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-20 px-8 flex items-center justify-between border-b border-gray-800/60 bg-gray-900/50 backdrop-blur-sm z-10">
          <h2 className="text-xl font-semibold text-gray-200">
            {navItems.find(i => location.pathname.startsWith(i.path))?.name || 'Overview'}
          </h2>
          <div className="flex items-center space-x-6">
            <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-800">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-gray-800">
              <SettingsIcon className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-gray-700 mx-2"></div>
            <button 
              onClick={logout} 
              className="text-sm font-medium text-gray-400 hover:text-red-400 transition-colors"
            >
              Sign out
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-black/20">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
