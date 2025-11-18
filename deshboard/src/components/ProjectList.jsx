// FILE: src/components/ProjectList.jsx
// ============================================
import React from 'react';

export default function ProjectList() {
  const projects = [
    { name: 'Soil Testing', location: 'Bishopur / Paddy field', area: '10 Acres', progress: 78, hours: '18:42', color: 'bg-green-500' },
    { name: 'Digital Surveying', location: 'Taker Hat / Sugarcane Field', area: '05 Acres', progress: 18, hours: '20:42', color: 'bg-red-500' },
    { name: 'Drone Surveillance', location: 'Boda / Corn Field', area: '12 Acres', progress: 62, hours: '120:87', color: 'bg-purple-500' },
    { name: 'IoT Implementation', location: 'Kulaura / Tea Garden', area: '0.9 Acres', progress: 8, hours: '89:19', color: 'bg-red-500' },
    { name: 'Smart Carping', location: 'Rosulpur / Paddy Field', area: '4 Acres', progress: 92, hours: '342:41', color: 'bg-green-500' },
    { name: 'Smart Logistics', location: 'Tanguar Hawor / Vegitables', area: '20 TONs', progress: 88, hours: '342:41', color: 'bg-green-500' }
  ];

  return (
    <div className="bg-white rounded-2xl shadow-sm p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Project List</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-600">ACTIVE SERVICES</th>
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-600">TOTAL AREA/TONS</th>
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-600">PROGRESS</th>
              <th className="text-left py-4 px-2 text-sm font-semibold text-gray-600">HOURS</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project, index) => (
              <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                <td className="py-4 px-2">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-800">{project.name}</div>
                      <div className="text-sm text-gray-500">{project.location}</div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-gray-700">{project.area}</td>
                <td className="py-4 px-2">
                  <div className="flex items-center space-x-2">
                    <span className="text-sm font-semibold text-gray-700">{project.progress}%</span>
                    <div className="w-20 bg-gray-200 rounded-full h-2">
                      <div className={`${project.color} h-2 rounded-full`} style={{ width: `${project.progress}%` }}></div>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-gray-700">{project.hours}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}