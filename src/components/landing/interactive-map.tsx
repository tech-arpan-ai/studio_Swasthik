
"use client";

import { useState, useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import L from 'leaflet';
import type { Map, LatLngExpression } from 'leaflet';

// Fix for default icon issue with Webpack
if (typeof window !== 'undefined') {
  delete (L.Icon.Default.prototype as any)._getIconUrl;
  L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  });
}

type Clinic = {
    id: number;
    name: string;
    lat: number;
    lng: number;
    hotspotScore: number;
}

export default function InteractiveMap() {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<Map | null>(null);
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch clinic data
  useEffect(() => {
    const fetchClinics = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/clinics');
        if (!res.ok) {
          throw new Error('Failed to fetch clinic data');
        }
        const data = await res.json();
        setClinics(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchClinics();
  }, []);

  // Initialize map
  useEffect(() => {
    if (mapContainerRef.current && !mapRef.current) { // Ensure map is initialized only once
      const position: LatLngExpression = [10.8505, 76.2711]; // Centered on Kerala
      
      const map = L.map(mapContainerRef.current, {
        center: position,
        zoom: 7,
        scrollWheelZoom: false,
      });

      L.tileLayer(
        'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        {
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }
      ).addTo(map);

      mapRef.current = map;
    }
  }, []); // Empty dependency array ensures this runs only once on mount


  // Add markers and heatmap when clinics data is available
  useEffect(() => {
    const map = mapRef.current;
    if (map && clinics.length > 0) {
      // Clear existing layers before adding new ones
      map.eachLayer((layer) => {
        if (layer instanceof L.Marker || (layer as any)._heat) {
           map.removeLayer(layer);
        }
      });
      
      // Add Heatmap
      const heatLayer = (L as any).heatLayer(
        clinics.map(p => [p.lat, p.lng, p.hotspotScore]),
        {
          radius: 25,
          blur: 15,
          maxZoom: 18,
          gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
        }
      ).addTo(map);

      // Add Markers
      clinics.forEach(clinic => {
        L.marker([clinic.lat, clinic.lng])
          .addTo(map)
          .bindPopup(`<strong>${clinic.name}</strong>`);
      });
    }
  }, [clinics]); // Re-run when clinics data changes


  if (error) {
      return <div className="h-[500px] w-full flex items-center justify-center bg-destructive/10 text-destructive">{error}</div>;
  }
  
  return (
    <div 
      ref={mapContainerRef} 
      className="h-[500px] w-full z-0 bg-muted"
    />
  );
}
