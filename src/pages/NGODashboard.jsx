import React, { useState, useEffect } from 'react';
import { 
  Users, 
  AlertTriangle, 
  CheckCircle, 
  FileText 
} from 'lucide-react';
import { mockRequests } from '../utils/dummyData';
import MapComponent from '../components/MapComponent';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, BarElement);

const NGODashboard = () => {
  const [requests, setRequests] = useState([]);
  
  useEffect(() => {
    // In a real app, this would fetch from Firestore
    setRequests(mockRequests);
  }, []);

  // Calculate KPIs
  const totalRequests = requests.length;
  const urgentCases = requests.filter(r => r.urgencyScore > 80).length;
  const completedTasks = requests.filter(r => r.status === 'Completed').length;
  const activeVolunteers = 12; // Mock data

  // Chart Data
  const chartData = {
    labels: ['Pending', 'Assigned', 'Completed'],
    datasets: [
      {
        data: [
          requests.filter(r => r.status === 'Pending').length,
          requests.filter(r => r.status === 'Assigned').length,
          completedTasks
        ],
        backgroundColor: ['#f59e0b', '#3b82f6', '#22c55e'],
        borderWidth: 0,
      },
    ],
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
        <div className="text-sm text-slate-500">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="card flex items-center p-5 border-l-4 border-blue-500">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
            <FileText className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Requests</p>
            <p className="text-2xl font-bold text-slate-900">{totalRequests}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-red-500">
          <div className="p-3 rounded-full bg-red-50 text-red-600 mr-4">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Urgent Cases</p>
            <p className="text-2xl font-bold text-slate-900">{urgentCases}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-purple-500">
          <div className="p-3 rounded-full bg-purple-50 text-purple-600 mr-4">
            <Users className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Active Volunteers</p>
            <p className="text-2xl font-bold text-slate-900">{activeVolunteers}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-green-500">
          <div className="p-3 rounded-full bg-green-50 text-green-600 mr-4">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Completed Tasks</p>
            <p className="text-2xl font-bold text-slate-900">{completedTasks}</p>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Table & Charts */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card flex flex-col h-full">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-bold text-slate-900">Recent Requests</h2>
              <button className="text-sm text-primary-600 font-medium hover:text-primary-700">View All</button>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="min-w-full divide-y divide-slate-200">
                <thead>
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Urgency</th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {requests.map((request) => (
                    <tr key={request.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-900">{request.title}</div>
                        <div className="text-xs text-slate-500 truncate max-w-xs">{request.description}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-700">
                          {request.category}
                        </span>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-slate-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${request.urgencyScore > 80 ? 'bg-red-500' : request.urgencyScore > 50 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                              style={{ width: `${request.urgencyScore}%` }}
                            ></div>
                          </div>
                          <span className="text-xs font-medium text-slate-600">{request.urgencyScore}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                          ${request.status === 'Completed' ? 'bg-green-100 text-green-800' : 
                            request.status === 'Assigned' ? 'bg-blue-100 text-blue-800' : 
                            'bg-yellow-100 text-yellow-800'}`}>
                          {request.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Right Column: Map */}
        <div className="card flex flex-col h-[500px]">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Live Activity Map</h2>
          <div className="flex-1 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 relative">
            <MapComponent requests={requests} />
            <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm p-2 rounded-lg shadow-sm border border-slate-200 text-xs">
              <div className="flex items-center mb-1"><div className="w-3 h-3 rounded-full bg-red-500 mr-2"></div> Urgent</div>
              <div className="flex items-center mb-1"><div className="w-3 h-3 rounded-full bg-blue-500 mr-2"></div> Active</div>
              <div className="flex items-center"><div className="w-3 h-3 rounded-full bg-green-500 mr-2"></div> Completed</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NGODashboard;
