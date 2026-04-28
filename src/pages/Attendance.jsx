import React, { useState, useEffect } from 'react';
import { Calendar, UserCheck, UserX, CheckCircle, Save } from 'lucide-react';
import { mockVolunteers } from '../utils/dummyData';

const Attendance = () => {
  const [volunteers, setVolunteers] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    // In a real app, fetch attendance records for the selected date
    // For now, we'll just initialize with mock volunteers and default 'present' state
    const initializedVolunteers = mockVolunteers.map(v => ({
      ...v,
      status: 'present' // default to present for the demo
    }));
    setVolunteers(initializedVolunteers);
  }, [selectedDate]);

  const handleStatusChange = (id, newStatus) => {
    setVolunteers(volunteers.map(v => 
      v.id === id ? { ...v, status: newStatus } : v
    ));
  };

  const handleSave = () => {
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      alert('Attendance saved successfully for ' + selectedDate);
    }, 800);
  };

  const presentCount = volunteers.filter(v => v.status === 'present').length;
  const absentCount = volunteers.length - presentCount;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center flex-wrap gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Volunteer Attendance</h1>
          <p className="text-sm text-slate-500 mt-1">Track and manage volunteer participation</p>
        </div>
        
        <div className="flex items-center space-x-3 bg-white border border-slate-200 rounded-lg p-2">
          <Calendar className="h-5 w-5 text-slate-400" />
          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="text-sm font-medium text-slate-700 outline-none border-none focus:ring-0 bg-transparent"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card flex items-center p-5 border-l-4 border-blue-500">
          <div className="p-3 rounded-full bg-blue-50 text-blue-600 mr-4">
            <UserCheck className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Volunteers</p>
            <p className="text-2xl font-bold text-slate-900">{volunteers.length}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-green-500">
          <div className="p-3 rounded-full bg-green-50 text-green-600 mr-4">
            <CheckCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Present Today</p>
            <p className="text-2xl font-bold text-slate-900">{presentCount}</p>
          </div>
        </div>
        <div className="card flex items-center p-5 border-l-4 border-red-500">
          <div className="p-3 rounded-full bg-red-50 text-red-600 mr-4">
            <UserX className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Absent Today</p>
            <p className="text-2xl font-bold text-slate-900">{absentCount}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-bold text-slate-900">Attendance Roster</h2>
          <button 
            onClick={handleSave}
            disabled={isSaving}
            className="btn-primary flex items-center"
          >
            <Save className="h-4 w-4 mr-2" />
            {isSaving ? 'Saving...' : 'Save Attendance'}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead>
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Volunteer Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {volunteers.map((volunteer) => (
                <tr key={volunteer.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="h-8 w-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center font-bold mr-3">
                        {volunteer.name.charAt(0)}
                      </div>
                      <div className="text-sm font-medium text-slate-900">{volunteer.name}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {volunteer.email}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {volunteer.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50">
                      <button
                        onClick={() => handleStatusChange(volunteer.id, 'present')}
                        className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${
                          volunteer.status === 'present' 
                            ? 'bg-green-500 text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        Present
                      </button>
                      <button
                        onClick={() => handleStatusChange(volunteer.id, 'absent')}
                        className={`px-4 py-1.5 text-xs font-medium rounded-md transition-colors ${
                          volunteer.status === 'absent' 
                            ? 'bg-red-500 text-white shadow-sm' 
                            : 'text-slate-500 hover:text-slate-700'
                        }`}
                      >
                        Absent
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
