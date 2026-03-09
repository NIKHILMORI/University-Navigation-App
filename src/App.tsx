import { useState } from 'react';
import { CampusMap } from './components/CampusMap';
import { Sidebar } from './components/Sidebar';
import { NavigationPanel } from './components/NavigationPanel';
import { useGeolocation } from './hooks/useGeolocation';
import { type AppLocation, campusLocations } from './data/blocks';
import './App.css';

function App() {
  const [selectedLocation, setSelectedLocation] = useState<AppLocation | null>(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // The main gate is our simulation start point
  const gateLocation = campusLocations.find(l => l.id === 'GATE') || { lat: 23.1045, lng: 72.5945 };

  const { lat, lng, error } = useGeolocation({
    simulateLocation: isSimulating ? { lat: gateLocation.lat, lng: gateLocation.lng } : null
  });

  const userLocation = lat && lng ? { lat, lng } : null;

  const handleSelectLocation = (loc: AppLocation) => {
    setSelectedLocation(loc);
    setIsNavigating(true);
  };

  const handleCancelNavigation = () => {
    setIsNavigating(false);
    setSelectedLocation(null);
  };

  return (
    <div className="app-container">
      {error && !isSimulating && (
        <div className="geo-error-toast glass-panel">
          ⚠️ {error}. Please enable location services or use Simulation.
        </div>
      )}

      {/* Background Map layer */}
      <CampusMap 
        selectedLocation={isNavigating ? selectedLocation : null} 
        userLocation={userLocation} 
        onSelectLocation={handleSelectLocation}
      />

      {/* UI Overlay layer */}
      <div className="ui-layer">
        {!isNavigating ? (
          <Sidebar 
            selectedLocation={selectedLocation} 
            onSelectLocation={handleSelectLocation}
            isSimulating={isSimulating}
            onSimulateToggle={setIsSimulating}
          />
        ) : (
          selectedLocation && (
            <NavigationPanel 
              destination={selectedLocation} 
              userLocation={userLocation} 
              onCancel={handleCancelNavigation}
            />
          )
        )}
      </div>
    </div>
  );
}

export default App;
