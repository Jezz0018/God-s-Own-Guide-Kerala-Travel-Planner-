import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix Leaflet icon issue
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const ChangeView = ({ center, zoom }) => {
  const map = useMap();
  map.setView(center, zoom);
  return null;
};

const RouteMap = ({ destinations }) => {
  if (!destinations || destinations.length === 0) {
    return (
      <div className="h-[500px] w-full bg-slate-100 rounded-[3rem] flex items-center justify-center border-8 border-white shadow-xl text-slate-400 font-bold">
         Route Map Preparing...
      </div>
    );
  }

  const positions = destinations.map(d => [d.latitude, d.longitude]);
  const center = positions[0] || [10.8505, 76.2711]; // Default to Kerala center

  return (
    <div className="h-[500px] w-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white relative z-10">
      <MapContainer center={center} zoom={8} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <ChangeView center={center} zoom={8} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {destinations.map((dest, idx) => (
          <Marker key={dest.id} position={[dest.latitude, dest.longitude]}>
            <Popup>
              <div className="p-2">
                <h3 className="font-bold text-lg">{dest.name}</h3>
                <p className="text-sm text-gray-600">Day {idx + 1}</p>
              </div>
            </Popup>
          </Marker>
        ))}
        <Polyline positions={positions} color="#3b82f6" weight={4} opacity={0.6} dashArray="10, 10" />
      </MapContainer>
      
      {/* Route Overlay */}
      <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl z-[1000] flex items-center justify-between pointer-events-none">
         <div className="flex items-center gap-4">
            {destinations.map((d, i) => (
              <React.Fragment key={d.id}>
                <span className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold">{i + 1}</span>
                <span className="text-gray-900 font-bold">{d.name}</span>
                {i < destinations.length - 1 && <span className="text-gray-400">→</span>}
              </React.Fragment>
            ))}
         </div>
      </div>
    </div>
  );
};

export default RouteMap;
