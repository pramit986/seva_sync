import React, { useState } from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';
import { mockNssCamps } from '../../utils/dummyData';

const CampManagement = () => {
  const [camps, setCamps] = useState(mockNssCamps);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-slate-900">Events & Camps</h1>
        <button className="btn-primary">Create New Camp</button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {camps.map(camp => (
          <div key={camp.id} className="card">
            <h3 className="text-xl font-bold text-slate-900 mb-2">{camp.title}</h3>
            <p className="text-sm text-slate-600 mb-4">{camp.description}</p>
            
            <div className="space-y-2 text-sm text-slate-500 mb-4">
              <div className="flex items-center"><Calendar className="h-4 w-4 mr-2" /> {camp.date}</div>
              <div className="flex items-center"><Clock className="h-4 w-4 mr-2" /> {camp.time} ({camp.hoursValue} Hours Value)</div>
              <div className="flex items-center"><MapPin className="h-4 w-4 mr-2" /> {camp.location}</div>
            </div>

            <div className="border-t pt-4">
              <span className="text-sm font-semibold text-slate-900">{camp.studentsAssigned.length} Students Registered</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CampManagement;
