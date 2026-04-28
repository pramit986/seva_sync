import React, { useState, useEffect } from 'react';
import { MapPin, Clock, CheckCircle, Navigation } from 'lucide-react';
import { mockRequests } from '../utils/dummyData';
import MapComponent from '../components/MapComponent';

const VolunteerDashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // all, urgent, nearby

  useEffect(() => {
    // In a real app, this would fetch from Firestore based on volunteer location and preferences
    setTasks(mockRequests.filter(r => r.status !== 'Completed'));
  }, []);

  const handleAcceptTask = (id) => {
    // Mock update
    setTasks(tasks.map(t => t.id === id ? { ...t, status: 'Assigned' } : t));
    alert('Task Accepted! Thank you for volunteering.');
  };

  const handleCompleteTask = (id) => {
    // Mock update
    setTasks(tasks.filter(t => t.id !== id));
    alert('Task marked as completed!');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'urgent') return t.urgencyScore >= 80;
    // Mock nearby logic: just return all for 'nearby' in this demo
    return true; 
  }).sort((a, b) => b.urgencyScore - a.urgencyScore);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <h1 className="text-2xl font-bold text-slate-900">Volunteer Dashboard</h1>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            All Tasks
          </button>
          <button 
            onClick={() => setFilter('urgent')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'urgent' ? 'bg-red-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            Urgent First
          </button>
          <button 
            onClick={() => setFilter('nearby')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'nearby' ? 'bg-blue-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            Nearby
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tasks List */}
        <div className="space-y-4">
          {filteredTasks.length === 0 ? (
            <div className="card text-center py-12">
              <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900">No tasks available</h3>
              <p className="text-slate-500">Check back later for new requests in your area.</p>
            </div>
          ) : (
            filteredTasks.map(task => (
              <div key={task.id} className="card relative overflow-hidden transition-all hover:shadow-md border-l-4" style={{ borderLeftColor: task.urgencyScore >= 80 ? '#ef4444' : task.urgencyScore >= 50 ? '#f59e0b' : '#3b82f6' }}>
                {task.urgencyScore >= 80 && (
                  <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                    URGENT
                  </div>
                )}
                
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-slate-900 pr-16">{task.title}</h3>
                  <span className="px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-slate-100 text-slate-700">
                    {task.category}
                  </span>
                </div>
                
                <p className="text-sm text-slate-600 mb-4 line-clamp-2">{task.description}</p>
                
                <div className="flex items-center text-xs text-slate-500 mb-4 space-x-4">
                  <div className="flex items-center">
                    <MapPin className="h-4 w-4 mr-1 text-slate-400" />
                    Pune City (2.4 km away)
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1 text-slate-400" />
                    {new Date(task.createdAt).toLocaleDateString()}
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                  {task.status === 'Pending' ? (
                    <button 
                      onClick={() => handleAcceptTask(task.id)}
                      className="btn-primary flex items-center"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Accept Task
                    </button>
                  ) : (
                    <>
                      <button className="btn-secondary flex items-center">
                        <Navigation className="h-4 w-4 mr-2 text-blue-500" />
                        Navigate
                      </button>
                      <button 
                        onClick={() => handleCompleteTask(task.id)}
                        className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Complete
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Map View */}
        <div className="card flex flex-col h-[600px] lg:sticky lg:top-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Task Locations</h2>
          <div className="flex-1 rounded-xl overflow-hidden bg-slate-100 border border-slate-200">
            <MapComponent requests={filteredTasks} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VolunteerDashboard;
