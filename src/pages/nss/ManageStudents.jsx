import React, { useState } from 'react';
import { mockNssStudents } from '../../utils/dummyData';

const ManageStudents = () => {
  const [students, setStudents] = useState(mockNssStudents);
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    s.nssId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Manage NSS Students</h1>
        <input 
          type="text" 
          placeholder="Search by Name or ID..." 
          className="input-field max-w-xs"
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="card overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200">
          <thead>
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Student Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">NSS ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Branch & Year</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Total Hours</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase">Events Participated</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map(student => (
              <tr key={student.id} className="hover:bg-slate-50">
                <td className="px-6 py-4 whitespace-nowrap font-medium text-slate-900">{student.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.nssId}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.branch} ({student.year})</td>
                <td className="px-6 py-4 whitespace-nowrap font-bold text-primary-600">{student.totalHours} hrs</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">{student.eventsParticipated} events</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageStudents;
