import React, { useEffect, useRef, useState } from 'react';
import { Loader } from '@googlemaps/js-api-loader';
import { Clock, Fuel, Navigation, Compass, AlertTriangle } from "lucide-react";
import { useVesselData } from '@/hooks/useVesselData';

declare global {
  interface Window {
    google: typeof google;
  }
}

interface GoogleMapProps {
  filter: 'my-route' | 'fleet-nearby' | 'region';
}

const GoogleMap: React.FC<GoogleMapProps> = ({ filter }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const { latestVessel, isConnected, sosAlerts } = useVesselData();

  useEffect(() => {
    const initMap = async () => {
      if (!mapRef.current) return;

      const loader = new Loader({
        apiKey: "AIzaSyBF12gnxt-STkLBblgLDoAPZ4ZDnSwjg1U",
        version: "weekly",
        libraries: ["places", "geometry"]
      });

      try {
        await loader.load();
        
        // Different configurations based on filter
        const mapConfigs = {
          'my-route': {
            center: { lat: 28.6139, lng: 77.2090 }, // Delhi, India
            zoom: 15
          },
          'fleet-nearby': {
            center: { lat: 28.6139, lng: 77.2090 },
            zoom: 12
          },
          'region': {
            // Use real vessel coordinates if available, otherwise default
            center: latestVessel 
              ? { lat: latestVessel.lat, lng: latestVessel.lon }
              : { lat: 18.5204, lng: 73.8567 }, // Pune, India (near your sensor location)
            zoom: 14
          }
        };

        const config = mapConfigs[filter];
        
        const map = new google.maps.Map(mapRef.current, {
          center: config.center,
          zoom: config.zoom,
          styles: [
            {
              featureType: "all",
              elementType: "geometry.fill",
              stylers: [{ color: "#f0f0f0" }]
            },
            {
              featureType: "water",
              elementType: "geometry.fill",
              stylers: [{ color: "#b8d4e3" }]
            },
            {
              featureType: "road",
              elementType: "geometry.stroke",
              stylers: [{ color: "#c0c0c0" }]
            },
            {
              featureType: "poi",
              stylers: [{ visibility: "off" }]
            }
          ]
        });

        // Add route for 'my-route' filter
        if (filter === 'my-route') {
          const routePath = [
            { lat: 28.6139, lng: 77.2090 },
            { lat: 28.6169, lng: 77.2095 },
            { lat: 28.6189, lng: 77.2105 },
            { lat: 28.6209, lng: 77.2115 }
          ];

          const routePolyline = new google.maps.Polyline({
            path: routePath,
            geodesic: true,
            strokeColor: '#3B82F6',
            strokeOpacity: 1.0,
            strokeWeight: 4
          });

          routePolyline.setMap(map);
          
          // Add current location marker
          new google.maps.Marker({
            position: routePath[0],
            map: map,
            icon: {
              path: google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: '#10B981',
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: '#ffffff'
            },
            title: 'Your Location'
          });
        }

        // Add fleet vehicles for 'fleet-nearby' filter (mock data)
        if (filter === 'fleet-nearby') {
          const vehicles = [
            { id: 'VAN-12', lat: 28.6159, lng: 77.2100, status: 'active' },
            { id: 'VAN-15', lat: 28.6179, lng: 77.2080, status: 'delayed' },
            { id: 'VAN-08', lat: 28.6199, lng: 77.2120, status: 'active' },
            { id: 'VAN-19', lat: 28.6119, lng: 77.2070, status: 'rerouting' }
          ];

          vehicles.forEach(vehicle => {
            const statusColors: Record<string, string> = {
              active: '#10B981',
              delayed: '#EF4444',
              rerouting: '#F59E0B'
            };

            new google.maps.Marker({
              position: { lat: vehicle.lat, lng: vehicle.lng },
              map: map,
              icon: {
                path: 'M12 2L13.09 8.26L22 9L17 14L18.18 22L12 19L5.82 22L7 14L2 9L10.91 8.26L12 2Z',
                scale: 0.6,
                fillColor: statusColors[vehicle.status],
                fillOpacity: 1,
                strokeWeight: 2,
                strokeColor: '#ffffff'
              },
              title: `${vehicle.id} - ${vehicle.status}`
            });
          });
        }

        // Add real vessel marker for 'region' filter from Supabase
        if (filter === 'region' && latestVessel) {
          // Clear previous markers
          markersRef.current.forEach(marker => marker.setMap(null));
          markersRef.current = [];

          // Determine marker color based on vessel status
          let markerColor = '#10B981'; // Green - normal
          if (latestVessel.sos) {
            markerColor = '#EF4444'; // Red - SOS
          } else if (latestVessel.flame || latestVessel.mq5_raw > 500) {
            markerColor = '#F59E0B'; // Orange - danger
          }

          const vesselMarker = new google.maps.Marker({
            position: { lat: latestVessel.lat, lng: latestVessel.lon },
            map: map,
            icon: {
              path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
              scale: 6,
              fillColor: markerColor,
              fillOpacity: 1,
              strokeWeight: 2,
              strokeColor: '#ffffff',
              rotation: latestVessel.direction
            },
            title: `Vessel - ${latestVessel.active ? 'Active' : 'Inactive'}`
          });

          markersRef.current.push(vesselMarker);

          // Center map on vessel
          map.setCenter({ lat: latestVessel.lat, lng: latestVessel.lon });
        }

        mapInstanceRef.current = map;
        setIsLoaded(true);
        setError(null);
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        setError('Failed to load Google Maps');
      }
    };

    initMap();
  }, [filter, latestVessel]);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden neumorphic">
      <div ref={mapRef} className="w-full h-full bg-gray-200" />
      
      {error && (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-primary">
          <div className="text-center p-6">
            <div className="text-muted-foreground mb-2">Map Preview</div>
            <div className="text-sm text-muted-foreground">
              Configure Google Maps API key to enable live maps
            </div>
          </div>
        </div>
      )}
      
      {/* Speed and Direction Overlay - Bottom */}
      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
        <div className="neumorphic-soft px-4 py-2 rounded-2xl">
          <div className="flex items-center space-x-2">
            <Navigation size={16} className="text-fleet-primary" />
            <span className="text-sm font-medium">
              {filter === 'region' && latestVessel 
                ? `${latestVessel.speed.toFixed(1)} km/h` 
                : '45 km/h'}
            </span>
          </div>
        </div>
        
        <div className="neumorphic-soft px-4 py-2 rounded-2xl">
          <div className="flex items-center space-x-2">
            {filter === 'region' && latestVessel ? (
              <>
                <Compass size={16} className="text-fleet-info" />
                <span className="text-sm font-medium">{latestVessel.direction}°</span>
              </>
            ) : (
              <>
                <Clock size={16} className="text-fleet-info" />
                <span className="text-sm font-medium">ETA: 14:25</span>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Status Overlay - Top Right */}
      <div className="absolute top-4 right-4">
        {filter === 'region' && latestVessel?.sos ? (
          <div className="neumorphic-soft px-4 py-2 rounded-2xl border-2 border-fleet-danger animate-pulse">
            <div className="flex items-center space-x-2">
              <AlertTriangle size={16} className="text-fleet-danger" />
              <span className="text-sm font-medium text-fleet-danger">SOS ACTIVE</span>
            </div>
          </div>
        ) : (
          <div className="neumorphic-soft px-4 py-2 rounded-2xl">
            <div className="flex items-center space-x-2">
              <Fuel size={16} className="text-fleet-success" />
              <span className="text-sm font-medium">
                {filter === 'region' && isConnected ? 'Live' : '75%'}
              </span>
            </div>
          </div>
        )}
      </div>
      
      {/* Route Alert Badge */}
      <div className="absolute top-4 left-4">
        <div className="neumorphic-soft px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-fleet-warning">
            {filter === 'my-route' ? 'My Route' : filter === 'fleet-nearby' ? 'Fleet View' : 'Region View'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default GoogleMap;