import { useState, useEffect } from 'react';

interface GeolocationState {
  lat: number | null;
  lng: number | null;
  accuracy: number | null;
  error: string | null;
}

interface UseGeolocationOptions {
  simulateLocation?: { lat: number; lng: number } | null;
}

export function useGeolocation(options: UseGeolocationOptions = {}) {
  const [state, setState] = useState<GeolocationState>({
    lat: null,
    lng: null,
    accuracy: null,
    error: null,
  });

  useEffect(() => {
    // If simulation is enabled, use the simulated coordinates
    if (options.simulateLocation) {
      setState({
        lat: options.simulateLocation.lat,
        lng: options.simulateLocation.lng,
        accuracy: 5, // High accuracy for simulation
        error: null,
      });
      return;
    }

    if (!navigator.geolocation) {
      setState((s) => ({ ...s, error: 'Geolocation is not supported by your browser' }));
      return;
    }

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        setState({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: position.coords.accuracy,
          error: null,
        });
      },
      (error) => {
        setState((s) => ({ ...s, error: error.message }));
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0,
      }
    );

    return () => {
      navigator.geolocation.clearWatch(watchId);
    };
  }, [options.simulateLocation?.lat, options.simulateLocation?.lng]); // Only re-run if simulateLocation reference/values change

  return state;
}
