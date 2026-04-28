import React, { useState } from 'react';
import { Camera, Check } from 'lucide-react';
import { mockNssCamps } from '../../utils/dummyData';

const ActivityProof = () => {
  const [selectedCamp, setSelectedCamp] = useState(mockNssCamps[0].id);
  const [isUploaded, setIsUploaded] = useState(false);

  const handleUpload = (e) => {
    e.preventDefault();
    setIsUploaded(true);
    setTimeout(() => {
      setIsUploaded(false);
      alert('Activity proof submitted for verification!');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Upload Activity Proof</h1>
        <p className="text-sm text-slate-500 mt-1">Submit photos of your completed field work to verify hours.</p>
      </div>

      <div className="card max-w-2xl">
        <form onSubmit={handleUpload} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Completed Event</label>
            <select 
              className="input-field"
              value={selectedCamp}
              onChange={(e) => setSelectedCamp(e.target.value)}
            >
              {mockNssCamps.map(c => (
                <option key={c.id} value={c.id}>{c.title} ({c.date})</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Upload Geo-tagged Photos</label>
            <div className="border-2 border-dashed border-primary-200 bg-primary-50 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-primary-100 transition-colors">
              {isUploaded ? (
                <Check className="h-10 w-10 text-green-500 mb-2" />
              ) : (
                <Camera className="h-10 w-10 text-primary-500 mb-2" />
              )}
              <span className="text-sm font-medium text-primary-700">
                {isUploaded ? 'File Uploaded Successfully' : 'Tap to open camera or select files'}
              </span>
            </div>
          </div>

          <button type="submit" disabled={isUploaded} className="w-full btn-primary">
            Submit for Verification
          </button>
        </form>
      </div>
    </div>
  );
};

export default ActivityProof;
