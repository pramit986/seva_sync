import React, { useState } from 'react';
import { mockNssCamps, mockNssStudents } from '../../utils/dummyData';
import { Save } from 'lucide-react';

const AttendanceTracking = () => {
  const [selectedCamp, setSelectedCamp] = useState(mockNssCamps[0].id);

  const camp = mockNssCamps.find(c => c.id === selectedCamp);
  const students = camp ? camp.studentsAssigned.map(id => mockNssStudents.find(s => s.id === id)) : [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Mark Attendance</h1>
        <button className="btn-primary flex items-center"><Save className="h-4 w-4 mr-2" /> Save Records</button>
      </div>

      <div className="card">
        <label className="block text-sm font-medium text-slate-700 mb-2">Select Camp/Event</label>
        <select 
          className="input-field max-w-md"
          value={selectedCamp}
          onChange={(e) => setSelectedCamp(e.target.value)}
        >
          {mockNssCamps.map(c => (
            <option key={c.id} value={c.id}>{c.title} ({c.date}) - {c.hoursValue} Hours</option>
          ))}
        </select>
      </div>

      <div className="card overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">NSS ID</th>
              <th className="px-6 py-3 text-center text-xs font-medium text-slate-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {students.map(student => (
              <tr key={student.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">{student.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.nssId}</td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <select className="border border-slate-300 rounded text-sm p-1 bg-white focus:ring-primary-500 focus:border-primary-500">
                    <option value="present">Present (+{camp.hoursValue} hrs)</option>
                    <option value="absent">Absent</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceTracking;
