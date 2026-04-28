import React, { useState } from 'react';
import { Calendar, Users, MapPin, Plus, Save } from 'lucide-react';
import { mockActivities, mockVolunteers } from '../utils/dummyData';

const ActivitiesTeacher = () => {
  const [activities, setActivities] = useState(mockActivities);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newActivity, setNewActivity] = useState({ title: '', description: '', date: '', location: '', capacity: 10 });

  const handleAddActivity = (e) => {
    e.preventDefault();
    const activity = {
      ...newActivity,
      id: `a${Date.now()}`,
      capacity: parseInt(newActivity.capacity),
      bookedStudents: []
    };
    setActivities([activity, ...activities]);
    setShowAddForm(false);
    setNewActivity({ title: '', description: '', date: '', location: '', capacity: 10 });
    alert('Activity created successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Manage NSS Activities</h1>
          <p className="text-sm text-slate-500 mt-1">Create activities and monitor student bookings</p>
        </div>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          className="btn-primary flex items-center"
        >
          <Plus className="h-4 w-4 mr-2" />
          {showAddForm ? 'Cancel' : 'Add Activity'}
        </button>
      </div>

      {showAddForm && (
        <div className="card border-l-4 border-primary-500">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Post New Activity</h2>
          <form onSubmit={handleAddActivity} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
                <input required type="text" className="input-field" value={newActivity.title} onChange={e => setNewActivity({...newActivity, title: e.target.value})} placeholder="e.g., Campus Cleanliness Drive" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Date</label>
                <input required type="date" className="input-field" value={newActivity.date} onChange={e => setNewActivity({...newActivity, date: e.target.value})} />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Location</label>
                <input required type="text" className="input-field" value={newActivity.location} onChange={e => setNewActivity({...newActivity, location: e.target.value})} placeholder="e.g., Main Ground" />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Maximum Capacity</label>
                <input required type="number" min="1" className="input-field" value={newActivity.capacity} onChange={e => setNewActivity({...newActivity, capacity: e.target.value})} />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
              <textarea required rows="3" className="input-field resize-none" value={newActivity.description} onChange={e => setNewActivity({...newActivity, description: e.target.value})} placeholder="Details about the activity..." />
            </div>
            <div className="flex justify-end pt-2">
              <button type="submit" className="btn-primary flex items-center">
                <Save className="h-4 w-4 mr-2" />
                Publish Activity
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6">
        {activities.map(activity => {
          const bookedCount = activity.bookedStudents.length;
          const isFull = bookedCount >= activity.capacity;
          
          return (
            <div key={activity.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{activity.title}</h3>
                  <div className="flex flex-wrap items-center text-sm text-slate-500 mt-2 gap-4">
                    <span className="flex items-center"><Calendar className="h-4 w-4 mr-1 text-primary-500" /> {activity.date}</span>
                    <span className="flex items-center"><MapPin className="h-4 w-4 mr-1 text-primary-500" /> {activity.location}</span>
                    <span className="flex items-center">
                      <Users className="h-4 w-4 mr-1 text-primary-500" /> 
                      {bookedCount} / {activity.capacity} Booked
                    </span>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${isFull ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                  {isFull ? 'FULL' : 'OPEN'}
                </div>
              </div>
              
              <p className="text-slate-600 text-sm mb-4 border-b border-slate-100 pb-4">{activity.description}</p>
              
              <div>
                <h4 className="text-sm font-bold text-slate-900 mb-2">Booked Students</h4>
                {bookedCount === 0 ? (
                  <p className="text-xs text-slate-500">No students have booked this activity yet.</p>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {activity.bookedStudents.map(studentId => {
                      const student = mockVolunteers.find(v => v.id === studentId);
                      return (
                        <div key={studentId} className="bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-lg text-xs flex items-center">
                          <div className="w-5 h-5 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-2">
                            {student?.name.charAt(0)}
                          </div>
                          <span className="font-medium text-slate-700">{student?.name}</span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ActivitiesTeacher;
