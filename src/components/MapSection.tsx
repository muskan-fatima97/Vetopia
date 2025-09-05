"use client";

import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  useMap,
} from "react-leaflet";
import L, { LatLngExpression, Icon } from "leaflet";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

// Custom clinic icon
const clinicIcon: Icon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
  iconSize: [38, 38],
  iconAnchor: [19, 38],
  popupAnchor: [0, -38],
});

// Custom user icon
const userIcon: Icon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [32, 32],
  iconAnchor: [16, 32],
  popupAnchor: [0, -32],
});

interface Clinic {
  id: number;
  name: string;
  position: LatLngExpression;
  description: string;
}

const clinics: Clinic[] = [
  {
    id: 1,
    name: "Happy Paws Clinic",
    position: [31.5204, 74.3587], // Lahore
    description: "24/7 emergency care & vaccinations.",
  },
  {
    id: 2,
    name: "Pet Wellness Center",
    position: [33.6844, 73.0479], // Islamabad
    description: "Specialized surgery and grooming services.",
  },
  {
    id: 3,
    name: "Guardian Vet Hospital",
    position: [24.8607, 67.0011], // Karachi
    description: "Comprehensive health checkups and advanced treatment.",
  },
];

// Floating recenter button
function RecenterButton({ position }: { position: LatLngExpression | null }) {
  const map = useMap();

  return (
    <button
      onClick={() => {
        if (position) {
          map.flyTo(position, 15, { duration: 1.5 });
        }
      }}
      className="absolute bottom-4 right-4 bg-white shadow-lg rounded-full p-3 hover:bg-gray-100 transition z-[1000]"
    >
      📍
    </button>
  );
}

export default function MapSection() {
  const [userPosition, setUserPosition] = useState<LatLngExpression | null>(
    null
  );

  useEffect(() => {
    if (navigator.geolocation) {
      const watchId = navigator.geolocation.watchPosition(
        (pos) => {
          setUserPosition([pos.coords.latitude, pos.coords.longitude]);
        },
        (err) => {
          console.error("Geolocation error:", err);
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );
      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  return (
    <section className="py-20 bg-background relative">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-4xl font-bold text-foreground"
        >
          Find <span className="text-primary">Nearby Clinics</span>
        </motion.h2>
        <p className="mt-4 text-muted-foreground">
          Explore veterinary clinics around you. Click on a marker to learn more.
        </p>
      </div>

      <div className="mt-12 h-[500px] w-full max-w-6xl mx-auto rounded-2xl overflow-hidden shadow-lg relative">
        <MapContainer
          center={[30.3753, 69.3451]} // Pakistan default
          zoom={5}
          scrollWheelZoom
          className="h-full w-full"
        >
          <TileLayer
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            attribution="© OpenStreetMap contributors"
          />

          {/* Clinics */}
          {clinics.map((clinic) => (
            <Marker key={clinic.id} position={clinic.position} icon={clinicIcon}>
              <Popup>
                <h3 className="font-semibold">{clinic.name}</h3>
                <p className="text-sm">{clinic.description}</p>
              </Popup>
            </Marker>
          ))}

          {/* User Location */}
          {userPosition && (
            <>
              <Marker position={userPosition} icon={userIcon}>
                <Popup>
                  <strong>You are here</strong>
                </Popup>
              </Marker>

              {/* Accuracy circle */}
              <Circle
                center={userPosition}
                radius={50}
                pathOptions={{
                  color: "#2563EB", // Tailwind blue-600
                  fillColor: "#3B82F6",
                  fillOpacity: 0.15,
                }}
              />

              {/* Pulsing ring effect */}
              <Circle
                center={userPosition}
                radius={100}
                pathOptions={{
                  color: "#3B82F6",
                  fillColor: "#3B82F6",
                  fillOpacity: 0.1,
                }}
                className="animate-ping"
              />

              {/* Floating recenter */}
              <RecenterButton position={userPosition} />
            </>
          )}
        </MapContainer>
      </div>
    </section>
  );
}
