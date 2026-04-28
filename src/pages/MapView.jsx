import React, { useState, useEffect } from 'react';
import { MapPin, Search, Filter } from 'lucide-react';
import { mockRequests } from '../utils/dummyData';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Custom colored marker icon creator
const createMarkerIcon = (color, isUrgent) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      position: relative;
      width: 28px; height: 28px; 
      background: ${color}; 
      border: 3px solid white; 
      border-radius: 50% 50% 50% 0; 
      transform: rotate(-45deg);
      box-shadow: 0 2px 8px rgba(0,0,0,0.35);
    ">${isUrgent ? '<span style="position:absolute;top:3px;left:7px;color:white;font-weight:900;font-size:14px;transform:rotate(45deg);">!</span>' : ''}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 28],
    popupAnchor: [0, -28],
  });
};

// Helper component to fly to a location
const FlyToLocation = ({ position, zoom }) => {
  const map = useMap();
  useEffect(() => {
    if (position) {
      map.flyTo(position, zoom || 15, { duration: 1 });
    }
  }, [position, zoom, map]);
  return null;
};

const center = [18.5204, 73.8567];

const MapView = () => {
  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [flyTarget, setFlyTarget] = useState(null);

  useEffect(() => {
    // In a real app, fetch real-time from Firestore
    setRequests(mockRequests);
  }, []);

  const handleRequestClick = (request) => {
    setSelectedRequest(request);
    if (request.location) {
      setFlyTarget([request.location.lat, request.location.lng]);
    }
  };

  const filteredRequests = requests.filter(r => 
    r.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="h-[calc(100vh-6rem)] flex flex-col lg:flex-row gap-6 -m-6 bg-slate-50">
      
      {/* Left Panel: Request List */}
      <div className="w-full lg:w-96 bg-white border-r border-slate-200 flex flex-col h-full z-10 shadow-sm">
        <div className="p-4 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Request Explorer</h2>
          
          <div className="relative mb-3">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-200 rounded-lg leading-5 bg-slate-50 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500 sm:text-sm transition-colors"
              placeholder="Search active requests..."
            />
          </div>
          
          <div className="flex space-x-2">
            <button className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-1.5 px-3 rounded-md text-xs font-medium transition-colors flex items-center justify-center">
              <Filter className="h-3 w-3 mr-1" />
              Filter
            </button>
            <button className="flex-1 bg-red-50 text-red-600 hover:bg-red-100 py-1.5 px-3 rounded-md text-xs font-medium transition-colors">
              Urgent Only
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-2">
          {filteredRequests.map(request => (
            <div 
              key={request.id}
              onClick={() => handleRequestClick(request)}
              className={`p-3 rounded-lg border cursor-pointer transition-all ${
                selectedRequest?.id === request.id 
                  ? 'border-primary-500 bg-primary-50 shadow-sm' 
                  : 'border-slate-100 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <h3 className="text-sm font-bold text-slate-900 pr-2 truncate">{request.title}</h3>
                {request.urgencyScore > 80 && (
                  <span className="flex-shrink-0 w-2 h-2 rounded-full bg-red-500 mt-1.5"></span>
                )}
              </div>
              <div className="flex items-center text-xs text-slate-500 mb-2">
                <span className="bg-slate-200 text-slate-700 px-1.5 py-0.5 rounded text-[10px] font-semibold mr-2">
                  {request.category}
                </span>
                <span className={request.status === 'Pending' ? 'text-yellow-600' : request.status === 'Completed' ? 'text-green-600' : 'text-blue-600'}>
                  {request.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2">{request.description}</p>
            </div>
          ))}
          {filteredRequests.length === 0 && (
            <div className="p-4 text-center text-sm text-slate-500">No requests found.</div>
          )}
        </div>
      </div>

      {/* Right Panel: Map */}
      <div className="flex-1 relative h-full">
        <MapContainer
          center={center}
          zoom={12}
          style={{ width: '100%', height: '100%' }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          
          {flyTarget && <FlyToLocation position={flyTarget} zoom={15} />}

          {filteredRequests.map(req => {
            if (!req.location) return null;
            const color = req.urgencyScore > 80 ? '#ef4444' : (req.status === 'Completed' ? '#22c55e' : '#3b82f6');
            return (
              <Marker 
                key={req.id} 
                position={[req.location.lat, req.location.lng]}
                icon={createMarkerIcon(color, req.urgencyScore > 80)}
                eventHandlers={{
                  click: () => setSelectedRequest(req),
                }}
              >
                <Popup>
                  <div style={{ minWidth: '200px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 6px' }}>{req.title}</h3>
                    <p style={{ fontSize: '12px', color: '#64748b', margin: '0 0 8px' }}>{req.description}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '8px' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, padding: '2px 8px', background: '#f1f5f9', borderRadius: '4px' }}>
                        {req.category}
                      </span>
                      <span style={{ fontSize: '12px', fontWeight: 700, color: req.urgencyScore > 80 ? '#ef4444' : '#3b82f6' }}>
                        Score: {req.urgencyScore}
                      </span>
                    </div>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>

    </div>
  );
};

export default MapView;
