
"use client";

import { useState, useEffect, useRef, RefObject } from 'react';
import L from 'leaflet';
import 'leaflet.heat';
import 'leaflet/dist/leaflet.css';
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
    image: string;
}

interface InteractiveMapProps {
    clinics: Clinic[] | null;
    mapRef: RefObject<Map>;
}

export default function InteractiveMap({ clinics, mapRef }: InteractiveMapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [initialClinics, setInitialClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const markerLayerRef = useRef<L.LayerGroup | null>(null);

  // Fetch initial clinic data for default view
  useEffect(() => {
    const fetchInitialClinics = async () => {
      try {
        setLoading(true);
        const res = await fetch('/api/clinics');
        if (!res.ok) {
          throw new Error('Failed to fetch clinic data');
        }
        const data = await res.json();
        setInitialClinics(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };
    fetchInitialClinics();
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
        'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Tiles &copy; Esri &mdash; Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
        }
      ).addTo(map);

      // Assign the map instance to the mutable ref object
      (mapRef as React.MutableRefObject<Map>).current = map;

       // Initialize the layer group for markers
      markerLayerRef.current = L.layerGroup().addTo(map);
    }

    // Do not add cleanup for mapRef here, as the parent component manages its lifecycle
  }, [mapRef]);


  // Add markers and heatmap when clinics data is available
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    // Clear previous markers
    markerLayerRef.current?.clearLayers();

    const clinicsToDisplay = clinics ?? initialClinics;

    if (clinicsToDisplay.length > 0) {
      
      // Add Heatmap
      const heatLayer = (L as any).heatLayer(
        clinicsToDisplay.map(p => [p.lat, p.lng, p.hotspotScore]),
        {
          radius: 25,
          blur: 15,
          maxZoom: 18,
          gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
        }
      ).addTo(map);

      // Add Markers to the dedicated layer group
      clinicsToDisplay.forEach(clinic => {
        const popupContent = `
          <div style="font-family: sans-serif; text-align: center;">
            <img src="${clinic.image}" alt="${clinic.name}" style="width: 100%; height: auto; border-radius: 4px; margin-bottom: 8px;" />
            <strong style="font-size: 14px;">${clinic.name}</strong>
          </div>
        `;

        L.marker([clinic.lat, clinic.lng])
          .addTo(markerLayerRef.current!)
          .bindPopup(popupContent);
      });

      // Cleanup function to remove layers
      return () => {
        if (map) {
             map.removeLayer(heatLayer);
             // Markers are cleared at the beginning of the effect
        }
      }
    }
  }, [clinics, initialClinics, mapRef]);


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
