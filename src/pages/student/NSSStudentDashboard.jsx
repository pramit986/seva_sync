import React from 'react';
import { Award, Calendar, CheckSquare } from 'lucide-react';
import { mockNssStudents, mockNssCamps } from '../../utils/dummyData';

const NSSStudentDashboard = () => {
  // Assume student ns1 is logged in
  const student = mockNssStudents[0]; 
  const upcomingCamps = mockNssCamps.filter(c => c.studentsAssigned.includes(student.id));

  return (
    <div className="space-y-6">
      <div className="bg-primary-600 rounded-xl p-8 text-white flex justify-between items-center shadow-lg">
        <div>
          <h1 className="text-3xl font-bold mb-2">Welcome, {student.name}!</h1>
          <p className="text-primary-100">NSS ID: {student.nssId} | Branch: {student.branch} ({student.year})</p>
        </div>
        <div className="hidden md:block">
          <Award className="h-20 w-20 text-primary-200 opacity-50" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card border-t-4 border-t-primary-500">
          <div className="flex items-center text-slate-500 mb-2">
            <CheckSquare className="h-5 w-5 mr-2" />
            <span className="font-semibold text-slate-700">Total Hours Completed</span>
          </div>
          <div className="text-4xl font-bold text-slate-900">{student.totalHours} <span className="text-lg text-slate-500 font-normal">/ 120 hrs</span></div>
          <div className="w-full bg-slate-200 rounded-full h-2.5 mt-4">
            <div className="bg-primary-600 h-2.5 rounded-full" style={{ width: `${(student.totalHours / 120) * 100}%` }}></div>
          </div>
        </div>
        
        <div className="card border-t-4 border-t-green-500">
          <div className="flex items-center text-slate-500 mb-2">
            <Calendar className="h-5 w-5 mr-2" />
            <span className="font-semibold text-slate-700">Events Participated</span>
          </div>
          <div className="text-4xl font-bold text-slate-900">{student.eventsParticipated}</div>
          <p className="text-xs text-slate-500 mt-2">Keep participating to unlock certificates!</p>
        </div>
      </div>

      <div className="card">
        <h2 className="text-lg font-bold text-slate-900 mb-4">My Assigned Upcoming Camps</h2>
        {upcomingCamps.length === 0 ? (
          <p className="text-sm text-slate-500">You have no upcoming camps. Go to Browse Events to book a slot.</p>
        ) : (
          <div className="space-y-4">
            {upcomingCamps.map(camp => (
              <div key={camp.id} className="p-4 border border-slate-200 rounded-lg flex justify-between items-center hover:bg-slate-50 transition-colors">
                <div>
                  <h3 className="font-bold text-slate-900">{camp.title}</h3>
                  <p className="text-sm text-slate-600">{camp.date} at {camp.time}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-primary-600 bg-primary-50 px-2 py-1 rounded">{camp.hoursValue} Hours</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default NSSStudentDashboard;
