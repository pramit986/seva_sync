import React from 'react';
import { mockAdoptedAreas } from '../../utils/dummyData';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

const containerStyle = { width: '100%', height: '500px' };
const center = [19.6967, 72.7699];

// Custom marker for adopted areas
const createAreaIcon = (status) => {
  const color = status === 'Active' ? '#3b82f6' : status === 'Completed' ? '#10b981' : '#f59e0b';
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 20px; height: 20px;
      background: ${color};
      border: 3px solid white;
      border-radius: 50%;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [20, 20],
    iconAnchor: [10, 10],
    popupAnchor: [0, -14],
  });
};

const AreaAdoption = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Area Adoption Tracking</h1>
        <p className="text-sm text-slate-500 mt-1">Visualize adopted villages and community impact zones</p>
      </div>

      <div className="card overflow-hidden p-0">
        <MapContainer
          center={center}
          zoom={10}
          style={containerStyle}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {mockAdoptedAreas.map(area => (
            <React.Fragment key={area.id}>
              <Marker
                position={[area.lat, area.lng]}
                icon={createAreaIcon(area.status)}
              >
                <Popup>
                  <div style={{ minWidth: '180px' }}>
                    <h3 style={{ fontSize: '14px', fontWeight: 700, margin: '0 0 4px' }}>{area.name}</h3>
                    <p style={{ fontSize: '11px', color: '#64748b', margin: '0 0 6px' }}>{area.impact}</p>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', fontWeight: 600, color: area.status === 'Active' ? '#3b82f6' : '#10b981' }}>
                        {area.status}
                      </span>
                      <span style={{ fontSize: '11px', fontWeight: 700 }}>
                        {area.tasksDone} tasks done
                      </span>
                    </div>
                  </div>
                </Popup>
              </Marker>
              <Circle
                center={[area.lat, area.lng]}
                radius={5000}
                pathOptions={{
                  fillColor: area.status === 'Active' ? '#3b82f6' : '#10b981',
                  fillOpacity: 0.15,
                  color: area.status === 'Active' ? '#3b82f6' : '#10b981',
                  weight: 2,
                  opacity: 0.6,
                }}
              />
            </React.Fragment>
          ))}
        </MapContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {mockAdoptedAreas.map(area => (
          <div key={area.id} className="card border-l-4" style={{ borderColor: area.status === 'Active' ? '#3b82f6' : area.status === 'Completed' ? '#10b981' : '#f59e0b'}}>
            <h3 className="font-bold text-lg">{area.name}</h3>
            <p className="text-sm text-slate-500">Status: <span className="font-semibold">{area.status}</span></p>
            <p className="text-sm text-slate-500 mt-1">{area.impact}</p>
            <p className="text-sm text-slate-500 mt-2">Total Tasks Completed: <span className="font-bold text-slate-900">{area.tasksDone}</span></p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AreaAdoption;
