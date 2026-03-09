import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from 'react-leaflet';
import L from 'leaflet';
import { type AppLocation, campusCenter, campusLocations } from '../data/blocks';

// Define custom icons for different location types
const createCustomIcon = (color: string) => {
  return L.divIcon({
    className: 'custom-icon',
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  });
};

const departmentIcon = createCustomIcon('var(--primary)');
const hostelIcon = createCustomIcon('#e11d48'); // Rose
const amenityIcon = createCustomIcon('var(--secondary)');

const userIcon = L.divIcon({
  className: 'user-icon-container',
  html: `<div class="custom-user-marker"></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

// Helper component to handle map flies and view updates
function MapController({ 
  selectedLocation, 
  userLocation 
}: { 
  selectedLocation: AppLocation | null;
  userLocation: { lat: number; lng: number } | null;
}) {
  const map = useMap();

  useEffect(() => {
    if (selectedLocation) {
       // If we have both, bound the map to show both user and destination
      if (userLocation) {
        const bounds = L.latLngBounds(
          [userLocation.lat, userLocation.lng],
          [selectedLocation.lat, selectedLocation.lng]
        );
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 18, animate: true, duration: 1 });
      } else {
        // Just fly to destination
        map.flyTo([selectedLocation.lat, selectedLocation.lng], 18, { duration: 1.5 });
      }
    } else if (userLocation) {
       map.flyTo([userLocation.lat, userLocation.lng], 18, { duration: 1.5 });
    } else {
       map.flyTo([campusCenter.lat, campusCenter.lng], 17, { duration: 1.5 });
    }
  }, [selectedLocation, userLocation, map]);

  return null;
}


interface CampusMapProps {
  selectedLocation: AppLocation | null;
  userLocation: { lat: number; lng: number } | null;
  onSelectLocation: (loc: AppLocation) => void;
}

export function CampusMap({ selectedLocation, userLocation, onSelectLocation }: CampusMapProps) {
  
  // Navigation path coordinates
  const [routeData, setRouteData] = useState<{ path: [number, number][], distance: number } | null>(null);

  useEffect(() => {
    if (userLocation && selectedLocation) {
      import('../utils/routing').then(({ getRoutePath }) => {
        const { path } = getRoutePath(userLocation, selectedLocation);
        setRouteData({
          path: path.map(p => [p.lat, p.lng]),
          distance: 0
        });
      });
    } else {
      setRouteData(null);
    }
  }, [userLocation, selectedLocation]);

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}>
      <MapContainer 
        center={[campusCenter.lat, campusCenter.lng]} 
        zoom={17} 
        style={{ width: '100%', height: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={20}
        />
        
        <MapController selectedLocation={selectedLocation} userLocation={userLocation} />

        {/* Render Campus Locations */}
        {campusLocations.map((loc) => {
          let icon = departmentIcon;
          if (loc.type === 'hostel') icon = hostelIcon;
          if (loc.type === 'amenity') icon = amenityIcon;

          return (
            <Marker 
              key={loc.id} 
              position={[loc.lat, loc.lng]} 
              icon={icon}
              eventHandlers={{
                click: () => onSelectLocation(loc)
              }}
            >
              <Popup className="glass-popup">
                <strong>{loc.name}</strong>
                <br />
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{loc.type.toUpperCase()}</span>
              </Popup>
            </Marker>
          );
        })}

        {/* Render User Location */}
        {userLocation && (
          <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon} zIndexOffset={1000}>
            <Popup>You are here</Popup>
          </Marker>
        )}

        {/* Render Navigation Path */}
        {routeData && routeData.path.length >= 2 && (
          <Polyline 
            positions={routeData.path} 
            color="var(--primary)" 
            weight={4} 
            dashArray="10, 10"
            className="animate-pulse-path"
          />
        )}
      </MapContainer>
    </div>
  );
}
