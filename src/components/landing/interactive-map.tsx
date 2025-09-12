
"use client";

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import 'leaflet.heat';
import type { LatLngExpression, LatLngTuple } from 'leaflet';
import L from 'leaflet';

// Fix for default icon issue with Webpack
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});


type Clinic = {
    id: number;
    name: string;
    lat: number;
    lng: number;
    hotspotScore: number;
}

const HeatmapLayer = ({ points }: { points: Clinic[] }) => {
    const map = useMap();
  
    useEffect(() => {
        if (!map || points.length === 0) return;

        const heatLayer = (L as any).heatLayer(
            points.map(p => [p.lat, p.lng, p.hotspotScore]), 
            { 
                radius: 25,
                blur: 15,
                maxZoom: 18,
                gradient: { 0.4: 'blue', 0.65: 'lime', 1: 'red' }
            }
        ).addTo(map);

        return () => {
            map.removeLayer(heatLayer);
        };

    }, [map, points]);

    return null;
};

export default function InteractiveMap() {
  const [clinics, setClinics] = useState<Clinic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchClinics = async () => {
      try {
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

  const position: LatLngExpression = [10.8505, 76.2711]; // Centered on Kerala

  return (
    <MapContainer center={position} zoom={7} scrollWheelZoom={false} className="h-[500px] w-full z-0">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      
      {!loading && !error && (
          <>
            <HeatmapLayer points={clinics} />
            {clinics.map(clinic => (
                <Marker key={clinic.id} position={[clinic.lat, clinic.lng]}>
                    <Popup>
                        <strong>{clinic.name}</strong>
                    </Popup>
                </Marker>
            ))}
          </>
      )}

    </MapContainer>
  );
}
