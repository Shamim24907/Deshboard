// FILE: src/components/ActivityTimeline.jsx
// ============================================
import React from 'react';

export default function ActivityTimeline() {
  const activities = [
    {
      title: '12 Invoices have been paid',
      description: 'Invoices have been paid to the company',
      attachment: 'Invoices.pdf',
      time: '12 min ago',
      color: 'bg-red-500'
    },
    {
      title: 'Meeting with john',
      description: 'Project meeting with john @10:15am',
      user: { name: 'John Doe (Admin)', subtitle: 'Project meeting with john @10:15am' },
      time: '45 min ago',
      color: 'bg-purple-500'
    },
    {
      title: 'Share your plan with the Service Team',
      description: '5 team members in this project',
      team: { name: "Farzana's Farming Project", members: 5 },
      time: '2 day ago',
      color: 'bg-yellow-500'
    },
    {
      title: 'Know your business Updates',
      description: 'Weekly review of freshly prepared Updates for your Farm field.',
      time: '5 day ago',
      color: 'bg-blue-500'
    }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">User Activity Timeline</h2>
      
      <div className="space-y-6">
        {activities.map((activity, index) => (
          <div key={index} className="flex space-x-4">
            <div className="flex flex-col items-center">
              <div className={`w-3 h-3 ${activity.color} rounded-full`}></div>
              {index < activities.length - 1 && <div className="w-0.5 h-full bg-gray-200 mt-2"></div>}
            </div>
            
            <div className="flex-1 pb-6">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{activity.title}</h3>
                <span className="text-xs text-gray-400">{activity.time}</span>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{activity.description}</p>
              
              {activity.attachment && (
                <div className="flex items-center space-x-2 bg-gray-50 px-3 py-2 rounded-lg w-fit">
                  <div className="w-8 h-8 bg-red-100 rounded flex items-center justify-center">
                    <svg className="w-4 h-4 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M4 4a2 2 0 012-2h8a2 2 0 012 2v12a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                    </svg>
                  </div>
                  <span className="text-sm font-medium text-gray-700">{activity.attachment}</span>
                </div>
              )}
              
              {activity.user && (
                <div className="flex items-center space-x-3">
                  <img src="https://i.pravatar.cc/150?img=12" alt="User" className="w-10 h-10 rounded-full" />
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{activity.user.name}</div>
                    <div className="text-xs text-gray-500">{activity.user.subtitle}</div>
                  </div>
                </div>
              )}
              
              {activity.team && (
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    <img src="https://i.pravatar.cc/150?img=1" alt="Member" className="w-8 h-8 rounded-full border-2 border-white" />
                    <img src="https://i.pravatar.cc/150?img=2" alt="Member" className="w-8 h-8 rounded-full border-2 border-white" />
                    <img src="https://i.pravatar.cc/150?img=3" alt="Member" className="w-8 h-8 rounded-full border-2 border-white" />
                    <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600">
                      +3
                    </div>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{activity.team.name}</div>
                    <div className="text-xs text-gray-500">{activity.team.members} team members in a project</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}