import React, { useState, useEffect } from 'react';
import { mockRequests } from '../utils/dummyData';
import { 
  Chart as ChartJS, 
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement,
  PointElement,
  LineElement,
  Title
} from 'chart.js';
import { Doughnut, Bar, Line } from 'react-chartjs-2';
import { TrendingUp, Activity, CheckCircle, Clock } from 'lucide-react';

ChartJS.register(
  ArcElement, 
  Tooltip, 
  Legend, 
  CategoryScale, 
  LinearScale, 
  BarElement,
  PointElement,
  LineElement,
  Title
);

const Analytics = () => {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // Simulated fetch
    setRequests(mockRequests);
  }, []);

  // Compute Metrics
  const totalRequests = requests.length;
  const completedRequests = requests.filter(r => r.status === 'Completed').length;
  const completionRate = totalRequests ? Math.round((completedRequests / totalRequests) * 100) : 0;
  
  const avgUrgency = requests.length ? Math.round(requests.reduce((acc, curr) => acc + curr.urgencyScore, 0) / requests.length) : 0;

  // Doughnut Chart Data (Requests by Category)
  const categories = {};
  requests.forEach(r => {
    categories[r.category] = (categories[r.category] || 0) + 1;
  });

  const categoryChartData = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories),
        backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6'],
        borderWidth: 0,
      },
    ],
  };

  // Bar Chart Data (Urgency Distribution)
  const urgencyDist = { 'Low (0-30)': 0, 'Medium (31-70)': 0, 'High (71-100)': 0 };
  requests.forEach(r => {
    if (r.urgencyScore <= 30) urgencyDist['Low (0-30)']++;
    else if (r.urgencyScore <= 70) urgencyDist['Medium (31-70)']++;
    else urgencyDist['High (71-100)']++;
  });

  const urgencyChartData = {
    labels: Object.keys(urgencyDist),
    datasets: [
      {
        label: 'Number of Requests',
        data: Object.values(urgencyDist),
        backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
        borderRadius: 6,
      },
    ],
  };

  // Line Chart Data (Simulated Trend over 7 days)
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const trendData = {
    labels,
    datasets: [
      {
        label: 'New Requests',
        data: [12, 19, 15, 22, 14, 28, requests.length], // mock data ending with current actual
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        tension: 0.3,
      },
      {
        label: 'Resolved Tasks',
        data: [10, 15, 12, 20, 18, 25, completedRequests],
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        tension: 0.3,
      }
    ],
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Analytics Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Deep dive into resource allocation metrics and platform performance.</p>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card flex flex-col justify-center p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <TrendingUp className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Completion Rate</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{completionRate}%</div>
          <div className="text-xs text-green-500 font-medium mt-1">↑ 12% from last week</div>
        </div>
        
        <div className="card flex flex-col justify-center p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Activity className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Avg Urgency Score</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{avgUrgency}</div>
          <div className="text-xs text-yellow-500 font-medium mt-1">Moderate overall priority</div>
        </div>

        <div className="card flex flex-col justify-center p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <Clock className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Avg Resolution Time</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">4.2h</div>
          <div className="text-xs text-green-500 font-medium mt-1">↓ 45m from last week</div>
        </div>

        <div className="card flex flex-col justify-center p-5">
          <div className="flex items-center text-slate-500 mb-2">
            <CheckCircle className="h-4 w-4 mr-2" />
            <span className="text-sm font-medium">Active Tasks</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">{totalRequests - completedRequests}</div>
          <div className="text-xs text-blue-500 font-medium mt-1">Pending assignment & action</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Line Chart */}
        <div className="card lg:col-span-2">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Request Volume Trends (Last 7 Days)</h2>
          <div className="h-72 w-full">
            <Line 
              data={trendData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                scales: { y: { beginAtZero: true } }
              }} 
            />
          </div>
        </div>

        {/* Categories Doughnut */}
        <div className="card flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Requests by Category</h2>
          <div className="flex-1 flex justify-center items-center h-64">
            <Doughnut 
              data={categoryChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'right' } }
              }} 
            />
          </div>
        </div>

        {/* Urgency Distribution Bar Chart */}
        <div className="card flex flex-col">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Urgency Distribution</h2>
          <div className="flex-1 h-64">
            <Bar 
              data={urgencyChartData} 
              options={{
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } },
                scales: { y: { beginAtZero: true, ticks: { stepSize: 1 } } }
              }} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
