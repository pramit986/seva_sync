import React, { useState, useEffect } from 'react';
import { MapPin, Clock, CheckCircle, Navigation, ListChecks, ArrowRight } from 'lucide-react';
import { mockRequests } from '../utils/dummyData';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('active'); // active, completed

  useEffect(() => {
    // In a real app, fetch from Firestore where the task is assigned to current user
    // Mock: treat 'Active' status as accepted/in-progress tasks
    const myTasks = mockRequests.map((r, idx) => ({
      ...r,
      assignedDate: new Date(Date.now() - idx * 86400000).toISOString(),
      myStatus: r.status === 'Completed' ? 'completed' : 'in-progress',
    }));
    setTasks(myTasks);
  }, []);

  const handleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, myStatus: 'completed', status: 'Completed' } : t));
    alert('Task marked as completed! Thank you for your service.');
  };

  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return t.myStatus === 'in-progress';
    if (filter === 'completed') return t.myStatus === 'completed';
    return true;
  });

  const activeCount = tasks.filter(t => t.myStatus === 'in-progress').length;
  const completedCount = tasks.filter(t => t.myStatus === 'completed').length;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">My Tasks</h1>
          <p className="text-sm text-slate-500 mt-1">Track and manage your assigned volunteer tasks</p>
        </div>
        
        <div className="flex space-x-2">
          <button 
            onClick={() => setFilter('active')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'active' ? 'bg-primary-600 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            In Progress ({activeCount})
          </button>
          <button 
            onClick={() => setFilter('completed')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'completed' ? 'bg-green-500 text-white' : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'}`}
          >
            Completed ({completedCount})
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card flex items-center p-5 border-l-4 border-blue-500">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
            <ListChecks className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Assigned</p>
            <p className="text-2xl font-bold text-slate-900">{tasks.length}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-yellow-500">
          <div className="p-3 rounded-full bg-yellow-50 text-yellow-600 mr-4">
            <Clock className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">In Progress</p>
            <p className="text-2xl font-bold text-slate-900">{activeCount}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-green-500">
          <div className="p-3 rounded-full bg-green-50 text-green-600 mr-4">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Completed</p>
            <p className="text-2xl font-bold text-slate-900">{completedCount}</p>
          </div>
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {filteredTasks.length === 0 ? (
          <div className="card text-center py-12">
            <CheckCircle className="h-12 w-12 text-green-500 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-slate-900">
              {filter === 'completed' ? 'No completed tasks yet' : 'All tasks completed!'}
            </h3>
            <p className="text-slate-500 mt-1">
              {filter === 'completed' ? 'Complete your assigned tasks to see them here.' : 'Great job! Check back later for new assignments.'}
            </p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div 
              key={task.id} 
              className={`card relative overflow-hidden transition-all hover:shadow-md border-l-4 ${
                task.myStatus === 'completed' ? 'border-l-green-500 bg-green-50/30' : ''
              }`}
              style={{ borderLeftColor: task.myStatus === 'completed' ? '#22c55e' : (task.urgencyScore >= 80 ? '#ef4444' : task.urgencyScore >= 50 ? '#f59e0b' : '#3b82f6') }}
            >
              {task.urgencyScore >= 80 && task.myStatus !== 'completed' && (
                <div className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg">
                  URGENT
                </div>
              )}
              {task.myStatus === 'completed' && (
                <div className="absolute top-0 right-0 bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-bl-lg flex items-center">
                  <CheckCircle className="h-3 w-3 mr-1" /> DONE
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
                  Assigned: {new Date(task.assignedDate).toLocaleDateString()}
                </div>
              </div>

              {/* Progress bar */}
              <div className="mb-4">
                <div className="flex justify-between text-xs text-slate-500 mb-1">
                  <span>Progress</span>
                  <span>{task.myStatus === 'completed' ? '100' : Math.floor(Math.random() * 60 + 20)}%</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-1.5">
                  <div 
                    className={`h-1.5 rounded-full transition-all duration-500 ${task.myStatus === 'completed' ? 'bg-green-500' : 'bg-primary-500'}`}
                    style={{ width: task.myStatus === 'completed' ? '100%' : `${Math.floor(Math.random() * 60 + 20)}%` }}
                  ></div>
                </div>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4 border-t border-slate-100">
                {task.myStatus === 'in-progress' ? (
                  <>
                    <button className="btn-secondary flex items-center">
                      <Navigation className="h-4 w-4 mr-2 text-blue-500" />
                      Navigate
                    </button>
                    <button 
                      onClick={() => handleComplete(task.id)}
                      className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center"
                    >
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Mark Complete
                    </button>
                  </>
                ) : (
                  <div className="flex items-center text-green-600 font-medium text-sm">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    Task completed successfully
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default MyTasks;
