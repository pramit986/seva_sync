import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, BrainCircuit, UploadCloud, AlertCircle } from 'lucide-react';
import { calculateUrgencyScore } from '../utils/dummyData';

const AddRequest = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    category: 'Food',
    description: '',
    location: ''
  });
  const [urgencyScore, setUrgencyScore] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAnalyze = () => {
    if (!formData.description) return;
    
    setIsAnalyzing(true);
    // Simulate AI processing delay
    setTimeout(() => {
      const score = calculateUrgencyScore(formData.description);
      setUrgencyScore(score);
      setIsAnalyzing(false);
    }, 1200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock save logic
    alert('Request successfully created!');
    navigate('/ngo-dashboard');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Create New Request</h1>
        <p className="text-sm text-slate-500 mt-1">Submit a new resource allocation or volunteer request to the network.</p>
      </div>

      <div className="card">
        <form onSubmit={handleSubmit} className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Request Title</label>
              <input 
                type="text" 
                name="title"
                required
                value={formData.title}
                onChange={handleInputChange}
                className="input-field" 
                placeholder="e.g. Flood relief supplies needed" 
              />
            </div>
            
            <div className="space-y-2">
              <label className="block text-sm font-medium text-slate-700">Category</label>
              <select 
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                className="input-field bg-white"
              >
                <option value="Food">Food & Water</option>
                <option value="Medical">Medical Assistance</option>
                <option value="Shelter">Shelter & Clothing</option>
                <option value="Rescue">Rescue Operations</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Location</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <MapPin className="h-5 w-5 text-slate-400" />
              </div>
              <input 
                type="text" 
                name="location"
                required
                value={formData.location}
                onChange={handleInputChange}
                className="input-field pl-10" 
                placeholder="Enter address or click map to select" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-end">
              <label className="block text-sm font-medium text-slate-700">Description</label>
              <button 
                type="button" 
                onClick={handleAnalyze}
                disabled={!formData.description || isAnalyzing}
                className="text-xs flex items-center text-primary-600 hover:text-primary-700 font-medium disabled:opacity-50 transition-colors"
              >
                <BrainCircuit className="h-4 w-4 mr-1" />
                {isAnalyzing ? 'Analyzing...' : 'AI Analyze Urgency'}
              </button>
            </div>
            <textarea 
              name="description"
              required
              rows="4"
              value={formData.description}
              onChange={handleInputChange}
              className="input-field resize-none" 
              placeholder="Provide detailed information about the situation to help us assess urgency and match the right volunteers." 
            />
          </div>

          {/* AI Urgency Score Widget */}
          <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 flex items-center justify-between">
            <div>
              <h4 className="text-sm font-bold text-slate-900 flex items-center">
                Smart Urgency Score
                <AlertCircle className="h-4 w-4 ml-2 text-slate-400" />
              </h4>
              <p className="text-xs text-slate-500 mt-1">Generated based on keywords and context analysis.</p>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-32 bg-slate-200 rounded-full h-2.5">
                <div 
                  className={`h-2.5 rounded-full transition-all duration-1000 ${urgencyScore >= 80 ? 'bg-red-500' : urgencyScore >= 50 ? 'bg-yellow-500' : 'bg-green-500'}`} 
                  style={{ width: `${urgencyScore}%` }}
                ></div>
              </div>
              <span className="text-xl font-bold text-slate-800 w-8">{urgencyScore}</span>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-sm font-medium text-slate-700">Image Upload (Optional)</label>
            <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center hover:bg-slate-50 transition-colors cursor-pointer">
              <UploadCloud className="h-8 w-8 text-slate-400 mb-2" />
              <p className="text-sm text-slate-600">Drag and drop an image, or click to browse</p>
              <p className="text-xs text-slate-400 mt-1">JPG, PNG up to 5MB</p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end space-x-4">
            <button 
              type="button" 
              onClick={() => navigate('/ngo-dashboard')}
              className="btn-secondary"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-primary"
            >
              Publish Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRequest;
