import { type AppLocation } from '../data/blocks';
import { getRoutePath } from '../utils/routing';

interface NavigationPanelProps {
  destination: AppLocation;
  userLocation: { lat: number; lng: number } | null;
  onCancel: () => void;
}

export function NavigationPanel({ destination, userLocation, onCancel }: NavigationPanelProps) {
  
  let distanceStr = "Calculating...";
  let etaStr = "-- min";

  if (userLocation) {
    const { totalDistance: distMeters } = getRoutePath(userLocation, destination);
    
    if (distMeters < 10) {
      distanceStr = "You have arrived!";
      etaStr = "0 min";
    } else {
      distanceStr = `${Math.round(distMeters)} m`;
      // Walking speed ~1.2 m/s
      const etaMinutes = Math.max(1, Math.round(distMeters / 1.2 / 60));
      etaStr = `${etaMinutes} min walk`;
    }
  }

  return (
    <div className="navigation-panel glass-panel animate-slide-up">
      <div className="nav-header">
        <div className="nav-title">Navigating to</div>
        <h2 className="nav-destination">{destination.name}</h2>
      </div>
      
      <div className="nav-stats">
        <div className="stat-box">
          <div className="stat-value">{distanceStr}</div>
          <div className="stat-label">Distance (Walking)</div>
        </div>
        <div className="stat-box">
          <div className="stat-value">{etaStr}</div>
          <div className="stat-label">Estimated Time</div>
        </div>
      </div>

      <button className="btn-cancel" onClick={onCancel}>
        Cancel Navigation
      </button>
    </div>
  );
}
