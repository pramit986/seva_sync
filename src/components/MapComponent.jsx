import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix default marker icon issue in Leaflet + bundlers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

// Custom colored marker icon creator
const createMarkerIcon = (color) => {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="
      width: 24px; height: 24px; 
      background: ${color}; 
      border: 3px solid white; 
      border-radius: 50% 50% 50% 0; 
      transform: rotate(-45deg);
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 24],
    popupAnchor: [0, -24],
  });
};

// Default center: Pune, India
const center = [18.5204, 73.8567];

const MapComponent = ({ requests }) => {
  return (
    <MapContainer
      center={center}
      zoom={12}
      style={{ width: '100%', height: '100%', borderRadius: '0.75rem' }}
      scrollWheelZoom={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {requests && requests.map(req => {
        if (!req.location) return null;
        const color = req.urgencyScore > 80 ? '#ef4444' : (req.status === 'Completed' ? '#22c55e' : '#3b82f6');
        return (
          <Marker
            key={req.id}
            position={[req.location.lat, req.location.lng]}
            icon={createMarkerIcon(color)}
          >
            <Popup>
              <div style={{ minWidth: '160px' }}>
                <strong style={{ fontSize: '13px' }}>{req.title}</strong>
                <p style={{ fontSize: '11px', color: '#64748b', margin: '4px 0' }}>{req.description?.substring(0, 80)}...</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid #e2e8f0', paddingTop: '6px', marginTop: '4px' }}>
                  <span style={{ fontSize: '10px', background: '#f1f5f9', padding: '2px 6px', borderRadius: '4px', fontWeight: 600 }}>{req.category}</span>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: req.urgencyScore > 80 ? '#ef4444' : '#3b82f6' }}>Score: {req.urgencyScore}</span>
                </div>
              </div>
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
};

export default React.memo(MapComponent);
