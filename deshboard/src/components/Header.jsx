// FILE: src/components/Header.jsx
// ============================================
import React from 'react';
import { Settings, Bell } from 'lucide-react';

export default function Header() {
  return (
    <div className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between">
      <div className="flex items-center space-x-3">
        <img src="https://via.placeholder.com/40" alt="Logo" className="h-10" />
      </div>
      
      <div className="flex items-center space-x-4">
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <img src="https://flagcdn.com/w40/us.png" alt="US Flag" className="w-6 h-4" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
          <Settings className="w-5 h-5 text-gray-600" />
        </button>
        <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors relative">
          <Bell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        <img 
          src="https://i.pravatar.cc/150?img=5" 
          alt="Profile" 
          className="w-10 h-10 rounded-full border-2 border-green-500" 
        />
      </div>
    </div>
  );
}
