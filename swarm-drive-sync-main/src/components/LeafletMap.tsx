import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useVesselData } from '@/hooks/useVesselData';

interface LeafletMapProps {
  filter: 'my-route' | 'fleet-nearby' | 'region';
}

// Fix for default marker icons in Leaflet with Vite
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

const LeafletMap = ({ filter }: LeafletMapProps) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);
  
  const { latestVessel, isConnected } = useVesselData();

  // Mock data for other filters
  const mockLocations = {
    'my-route': { lat: 19.0760, lng: 72.8777, label: 'Current Route - Mumbai' },
    'fleet-nearby': { lat: 18.5204, lng: 73.8567, label: 'Fleet Hub - Pune' },
    'region': { lat: 18.5852, lng: 73.7376, label: 'Live Vessel Location' }
  };

  useEffect(() => {
    if (!mapRef.current) return;

    // Initialize map only once
    if (!mapInstanceRef.current) {
      mapInstanceRef.current = L.map(mapRef.current, {
        zoomControl: true,
        attributionControl: true
      }).setView([19.0760, 72.8777], 12);

      // Add tile layer with a clean style
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(mapInstanceRef.current);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Update map based on filter and vessel data
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    const map = mapInstanceRef.current;
    
    // Remove existing marker
    if (markerRef.current) {
      map.removeLayer(markerRef.current);
    }

    let targetLocation: { lat: number; lng: number };
    let popupContent: string;
    let markerColor: string;

    if (filter === 'region' && latestVessel) {
      targetLocation = { lat: latestVessel.lat, lng: latestVessel.lon };
      markerColor = latestVessel.sos ? '#dc2626' : latestVessel.flame || latestVessel.mq5_raw > 500 ? '#f97316' : '#22c55e';
      popupContent = `
        <div style="min-width: 180px; font-family: system-ui;">
          <strong style="font-size: 14px;">🚛 Live Vessel</strong>
          <hr style="margin: 8px 0; border: none; border-top: 1px solid #ddd;">
          <div style="font-size: 12px; line-height: 1.6;">
            <div><strong>Speed:</strong> ${latestVessel.speed.toFixed(1)} km/h</div>
            <div><strong>Direction:</strong> ${latestVessel.direction}°</div>
            <div><strong>GPS:</strong> ${latestVessel.lat.toFixed(6)}, ${latestVessel.lon.toFixed(6)}</div>
            ${latestVessel.sos ? '<div style="color: #dc2626; font-weight: bold;">⚠️ SOS ACTIVE</div>' : ''}
            ${latestVessel.flame ? '<div style="color: #f97316; font-weight: bold;">🔥 FLAME DETECTED</div>' : ''}
            ${latestVessel.mq5_raw > 500 ? `<div style="color: #f97316; font-weight: bold;">💨 HIGH GAS: ${latestVessel.mq5_raw}</div>` : ''}
          </div>
        </div>
      `;
    } else {
      const mockData = mockLocations[filter];
      targetLocation = { lat: mockData.lat, lng: mockData.lng };
      markerColor = '#3b82f6';
      popupContent = `<strong>${mockData.label}</strong>`;
    }

    // Create custom icon
    const customIcon = L.divIcon({
      className: 'custom-marker',
      html: `
        <div style="
          width: 24px;
          height: 24px;
          background: ${markerColor};
          border: 3px solid white;
          border-radius: 50%;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ${filter === 'region' && latestVessel?.sos ? 'animation: pulse 1s infinite;' : ''}
        "></div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
      popupAnchor: [0, -15]
    });

    // Add marker
    markerRef.current = L.marker([targetLocation.lat, targetLocation.lng], { icon: customIcon })
      .addTo(map)
      .bindPopup(popupContent);

    // Pan to location
    map.flyTo([targetLocation.lat, targetLocation.lng], filter === 'region' ? 14 : 12, {
      duration: 1
    });

  }, [filter, latestVessel]);

  return (
    <div className="neumorphic-elevated rounded-3xl overflow-hidden h-full relative">
      <div ref={mapRef} className="w-full h-full" style={{ minHeight: '384px' }} />
      
      {/* Overlay Info */}
      <div className="absolute bottom-4 left-4 z-[1000]">
        <div className="neumorphic-soft px-4 py-2 rounded-xl">
          <span className="text-sm font-medium">
            {filter === 'my-route' && '📍 My Route'}
            {filter === 'fleet-nearby' && '🚛 Fleet Nearby'}
            {filter === 'region' && latestVessel && (
              <span className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-fleet-success animate-pulse' : 'bg-fleet-danger'}`}></span>
                {latestVessel.speed.toFixed(1)} km/h | {latestVessel.direction}°
              </span>
            )}
            {filter === 'region' && !latestVessel && '📡 Connecting...'}
          </span>
        </div>
      </div>
      
      {/* SOS Alert Overlay */}
      {filter === 'region' && latestVessel?.sos && (
        <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000]">
          <div className="bg-fleet-danger text-white px-6 py-2 rounded-xl font-bold animate-pulse shadow-lg">
            ⚠️ SOS ALERT ACTIVE
          </div>
        </div>
      )}

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
        }
      `}</style>
    </div>
  );
};

export default LeafletMap;
