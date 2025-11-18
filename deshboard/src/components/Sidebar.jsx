// FILE: src/components/Sidebar.jsx
// ============================================
import React from 'react';
import { Home, Mail, Calendar, Users, Clipboard, Grid, MessageSquare } from 'lucide-react';

export default function Sidebar({ activeNav, setActiveNav }) {
  const navItems = [
    { id: 'home', icon: Home },
    { id: 'mail', icon: Mail },
    { id: 'calendar', icon: Calendar },
    { id: 'users', icon: Users },
    { id: 'clipboard', icon: Clipboard },
    { id: 'grid', icon: Grid },
    { id: 'message', icon: MessageSquare }
  ];

  return (
    <div className="w-14 bg-white border-r border-gray-200 flex flex-col items-center py-6 space-y-6">
      <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
        <img src="https://via.placeholder.com/40" alt="Logo" className="w-8 h-8 rounded" />
      </div>
      
      <nav className="flex flex-col space-y-4">
        {navItems.map(({ id, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveNav(id)}
            className={`p-2 rounded-lg transition-colors ${
              activeNav === id 
                ? 'bg-green-600 text-white' 
                : 'text-gray-400 hover:text-gray-600'
            }`}
          >
            <Icon className="w-6 h-6" />
          </button>
        ))}
      </nav>
    </div>
  );
}