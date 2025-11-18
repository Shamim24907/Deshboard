// FILE: src/components/ProfilePanel.jsx
// ============================================
import React from 'react';

export default function ProfilePanel() {
  const profileData = {
    name: 'Danya Garcia',
    username: '@Dnaya',
    email: 'Ddaya21@gmail.com',
    role: 'Designer',
    taxId: '772756377B',
    contact: '+7 (916) 162-0600',
    language: 'English',
    country: 'Moscow',
    avatar: 'https://i.pravatar.cc/150?img=5'
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <div className="flex flex-col items-center mb-6">
        <img 
          src={profileData.avatar} 
          alt={profileData.name} 
          className="w-32 h-32 rounded-2xl mb-4 object-cover" 
        />
        <h2 className="text-xl font-bold text-gray-800">{profileData.name}</h2>
      </div>

      <div className="space-y-4 mb-6">
        <h3 className="font-bold text-gray-800 text-lg">Details</h3>
        <div className="space-y-3 text-sm">
          <div>
            <span className="text-gray-600">Username:</span>
            <span className="ml-2 text-gray-800">{profileData.username}</span>
          </div>
          <div>
            <span className="text-gray-600">Email:</span>
            <span className="ml-2 text-gray-800">{profileData.email}</span>
          </div>
          <div>
            <span className="text-gray-600">Role:</span>
            <span className="ml-2 text-gray-800">{profileData.role}</span>
          </div>
          <div>
            <span className="text-gray-600">Tax ID:</span>
            <span className="ml-2 text-gray-800">{profileData.taxId}</span>
          </div>
          <div>
            <span className="text-gray-600">Contact:</span>
            <span className="ml-2 text-gray-800">{profileData.contact}</span>
          </div>
          <div>
            <span className="text-gray-600">Language:</span>
            <span className="ml-2 text-gray-800">{profileData.language}</span>
          </div>
          <div>
            <span className="text-gray-600">Country:</span>
            <span className="ml-2 text-gray-800">{profileData.country}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-green-600 text-white font-semibold py-3 rounded-lg hover:bg-green-700 transition-colors">
        EDIT
      </button>
    </div>
  );
}
