import React from 'react';
import { Users, Clock, Calendar, Map } from 'lucide-react';
import { mockNssStudents, mockNssCamps, mockAdoptedAreas } from '../../utils/dummyData';
import { Doughnut, Bar } from 'react-chartjs-2';

const NSSDashboard = () => {
  const totalStudents = mockNssStudents.length;
  const totalHours = mockNssStudents.reduce((acc, curr) => acc + curr.totalHours, 0);
  const totalCamps = mockNssCamps.length;
  const totalAreas = mockAdoptedAreas.length;

  // Chart Data
  const branchData = {};
  mockNssStudents.forEach(s => {
    branchData[s.branch] = (branchData[s.branch] || 0) + 1;
  });

  const chartData = {
    labels: Object.keys(branchData),
    datasets: [{
      data: Object.values(branchData),
      backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b']
    }]
  };

  const hourTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    datasets: [{
      label: 'Hours Contributed',
      data: [120, 200, 150, 300, totalHours],
      backgroundColor: '#3b82f6',
      borderRadius: 4
    }]
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">NSS Impact Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Overview of college NSS activities and social impact</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Users className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Total Volunteers</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{totalStudents}</div>
        </div>
        <div className="card p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Clock className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Total Hours</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{totalHours}</div>
        </div>
        <div className="card p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Calendar className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Events Conducted</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{totalCamps}</div>
        </div>
        <div className="card p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Map className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Adopted Areas</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{totalAreas}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Volunteers by Branch</h2>
          <div className="h-64 flex justify-center">
            <Doughnut data={chartData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Monthly Hours Trend</h2>
          <div className="h-64">
            <Bar data={hourTrendData} options={{ maintainAspectRatio: false }} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NSSDashboard;
