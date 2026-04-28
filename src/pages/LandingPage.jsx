import React from 'react';
import { useNavigate } from 'react-router-dom';
import { HeartHandshake, Shield, Zap, Map } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <HeartHandshake className="h-8 w-8 text-primary-600 mr-2" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-primary-400">
                SevaSync
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <button 
                onClick={() => navigate('/login')}
                className="text-slate-600 hover:text-slate-900 font-medium transition-colors"
              >
                Log in
              </button>
              <button 
                onClick={() => navigate('/login')}
                className="btn-primary"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative bg-white overflow-hidden border-b border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20">
            <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
              <div className="sm:text-center lg:text-left">
                <h1 className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl">
                  <span className="block xl:inline">Smart resource allocation for</span>{' '}
                  <span className="block text-primary-600">modern NGOs</span>
                </h1>
                <p className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                  Coordinate volunteers, manage emergency requests, and visualize impact in real-time with SevaSync's intelligent dashboard designed for speed and scale.
                </p>
                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                  <div className="rounded-md shadow">
                    <button 
                      onClick={() => navigate('/login')}
                      className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-primary-600 hover:bg-primary-700 md:py-4 md:text-lg transition-colors"
                    >
                      Start Free Trial
                    </button>
                  </div>
                  <div className="mt-3 sm:mt-0 sm:ml-3">
                    <button className="w-full flex items-center justify-center px-8 py-3 border border-slate-200 text-base font-medium rounded-lg text-primary-700 bg-white hover:bg-slate-50 md:py-4 md:text-lg transition-colors">
                      Live Demo
                    </button>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
        <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 bg-slate-100 flex items-center justify-center border-l border-slate-200">
          <div className="p-8">
            <div className="bg-white rounded-xl shadow-lg border border-slate-200 p-4 max-w-md w-full relative">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                Live Data
              </div>
              <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-100">
                <h3 className="font-bold text-slate-800">Active Requests</h3>
                <span className="text-xs text-green-500 font-medium">+12 today</span>
              </div>
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex items-center p-3 bg-slate-50 rounded-lg border border-slate-100">
                    <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Medical Supplies Needed</div>
                      <div className="text-xs text-slate-500">2.4 km away • High Priority</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Features</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to scale impact
            </p>
          </div>

          <div className="mt-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="card text-center hover:border-primary-200 transition-colors">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <Map className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">Real-time Mapping</h3>
                <p className="text-slate-500 text-sm">Visualize all active requests and volunteer locations on a live interactive map.</p>
              </div>

              <div className="card text-center hover:border-primary-200 transition-colors">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-red-50 text-red-600 rounded-xl">
                    <Zap className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">Smart Urgency Scoring</h3>
                <p className="text-slate-500 text-sm">AI analyzes request descriptions to automatically prioritize urgent life-saving tasks.</p>
              </div>

              <div className="card text-center hover:border-primary-200 transition-colors">
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                    <Shield className="h-8 w-8" />
                  </div>
                </div>
                <h3 className="text-lg font-medium text-slate-900 mb-2">Secure Roles</h3>
                <p className="text-slate-500 text-sm">Separate dashboards and permissions for NGO Admins and Volunteers to ensure data integrity.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
