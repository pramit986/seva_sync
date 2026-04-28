import React, { useState } from 'react';
import { UploadCloud, Bot, AlertCircle } from 'lucide-react';

const SurveyUpload = () => {
  const [text, setText] = useState('');
  const [isExtracting, setIsExtracting] = useState(false);
  const [result, setResult] = useState(null);

  const handleUpload = (e) => {
    e.preventDefault();
    setIsExtracting(true);
    
    // Simulate Gemini AI parsing the field survey
    setTimeout(() => {
      setIsExtracting(false);
      setResult({
        needs: ['Clean drinking water', 'Medical checkups for elderly'],
        urgencyScore: 85,
        category: 'Medical/Sanitation'
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Field Work Data Collection</h1>
        <p className="text-sm text-slate-500 mt-1">Upload surveys and let our AI analyze community needs.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Submit Survey Findings</h2>
          <form onSubmit={handleUpload} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Upload Survey Photos (Optional)</label>
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-6 flex flex-col items-center justify-center bg-slate-50 cursor-pointer hover:bg-slate-100">
                <UploadCloud className="h-8 w-8 text-slate-400 mb-2" />
                <span className="text-sm text-slate-500">Click to upload images</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Field Observations</label>
              <textarea 
                required 
                rows="5" 
                className="input-field resize-none" 
                placeholder="Type the survey findings here..."
                value={text}
                onChange={e => setText(e.target.value)}
              />
            </div>
            <button type="submit" disabled={isExtracting || !text} className="w-full btn-primary flex justify-center items-center">
              {isExtracting ? 'Analyzing via AI...' : 'Submit to AI'}
            </button>
          </form>
        </div>

        {result ? (
          <div className="card bg-green-50 border border-green-200">
            <div className="flex items-center text-green-700 font-bold mb-4">
              <Bot className="h-6 w-6 mr-2" />
              AI Analysis Complete
            </div>
            <div className="space-y-4">
              <div>
                <p className="text-sm font-semibold text-slate-700">Identified Primary Category:</p>
                <p className="text-lg text-slate-900">{result.category}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-700">Extracted Needs:</p>
                <ul className="list-disc pl-5 mt-1 text-slate-900">
                  {result.needs.map((n, i) => <li key={i}>{n}</li>)}
                </ul>
              </div>
              <div className="flex items-center mt-4 pt-4 border-t border-green-200">
                <AlertCircle className="h-5 w-5 text-red-500 mr-2" />
                <span className="font-bold text-slate-900">Assigned Urgency Score: <span className="text-red-600">{result.urgencyScore}/100</span></span>
              </div>
            </div>
            <button className="mt-6 w-full bg-white border border-slate-300 text-slate-700 font-medium py-2 rounded-lg hover:bg-slate-50">
              Convert to NGO Request
            </button>
          </div>
        ) : (
          <div className="card flex flex-col items-center justify-center text-slate-400 bg-slate-50 border-dashed">
            <Bot className="h-12 w-12 mb-4 opacity-50" />
            <p>AI Analysis will appear here after submission.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default SurveyUpload;
