// FILE: src/components/Dashboard.jsx
// ============================================
import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';
import ProfilePanel from './ProfilePanel';
import ProjectList from './ProjectList';
import ActivityTimeline from './ActivityTimeline';

export default function Dashboard() {
  const [activeNav, setActiveNav] = useState('users');

  return (
    <div className="flex h-screen bg-linear-to-br from-green-50 to-green-100">
      {/* Sidebar */}
      <Sidebar activeNav={activeNav} setActiveNav={setActiveNav} />

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <Header />

        <div className="p-8">
          <div className="text-sm text-gray-500 mb-6">Management / Profile</div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Panel - Profile */}
            <ProfilePanel />

            {/* Right Panel - Projects and Activity */}
            <div className="lg:col-span-2 space-y-6">
              <ProjectList />
              <ActivityTimeline />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-gray-200 px-8 py-4 flex justify-end space-x-4">
          <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Documentation</a>
          <a href="#" className="text-blue-600 hover:text-blue-700 font-medium">Support</a>
        </div>
      </div>
    </div>
  );
}