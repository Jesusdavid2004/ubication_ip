"use client";

import { useEffect, useMemo, useState } from "react";
import "leaflet/dist/leaflet.css";
import {
  MapContainer,
  TileLayer,
  Polyline,
  Marker,
  useMapEvent,
} from "react-leaflet";

export default function MapClient() {
  // Centro inicial (cámbialo por tu ciudad)
  const center: [number, number] = [1.2144, -77.2816];

  // Ruta ejemplo
  const route: [number, number][] = useMemo(
    () => [
      [1.2130, -77.2830],
      [1.2134, -77.2823],
      [1.2138, -77.2817],
      [1.2142, -77.2821],
      [1.2146, -77.2815],
      [1.2150, -77.2819],
      [1.2154, -77.2812],
    ],
    []
  );

  // Icono opcional para el marcador final
  const [endIcon, setEndIcon] = useState<any>(null);
  useEffect(() => {
    (async () => {
      const L = await import("leaflet");
      setEndIcon(
        new L.Icon({
          iconUrl: "https://cdn-icons-png.flaticon.com/512/992/992700.png",
          iconSize: [30, 30],
          iconAnchor: [15, 30],
        })
      );
    })();
  }, []);

  // Ubicación del usuario (para botón "mi ubicación")
  const [myPos, setMyPos] = useState<[number, number] | null>(null);

  // Botón de “mi ubicación” usa geoloc del navegador
  function MyLocationButton() {
    const map = useMapEvent("click", () => {}); // sólo para obtener instancia

    const goToMyLocation = () => {
      if (!navigator.geolocation) return;
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const p: [number, number] = [
            pos.coords.latitude,
            pos.coords.longitude,
          ];
          setMyPos(p);
          map.flyTo(p, 17, { animate: true, duration: 0.8 });
        },
        (err) => {
          console.warn("No se pudo obtener ubicación:", err.message);
        },
        { enableHighAccuracy: true, timeout: 8000 }
      );
    };

    return (
      <button
        onClick={goToMyLocation}
        className="absolute right-3 bottom-3 z-[1000] rounded-full bg-white shadow px-3 py-2 text-sm"
        title="Mi ubicación"
      >
        📍 Mi ubicación
      </button>
    );
  }

  return (
    <div className="relative h-[380px] w-full rounded-[1.5rem] overflow-hidden">
      <MapContainer
        className="h-full w-full"
        center={center}
        zoom={16}
        zoomControl={true}          // ✅ Mostrar controles de zoom
        scrollWheelZoom={true}      // ✅ Zoom con rueda/pellizco
        dragging={true}             // ✅ Arrastrar con mouse/dedo
        doubleClickZoom={true}      // ✅ Zoom doble clic
        touchZoom={true}            // ✅ Zoom táctil
        inertia={true}              // ✅ Pan con inercia
      >
        {/* OpenStreetMap oficial */}
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* Ruta amarilla */}
        <Polyline
          positions={route}
          pathOptions={{ weight: 6, color: "#FFB800", opacity: 0.95 }}
        />

        {/* Marcador final de la ruta */}
        {endIcon ? (
          <Marker position={route.at(-1)!} icon={endIcon} />
        ) : (
          <Marker position={route.at(-1)!} />
        )}

        {/* Marcador de “mi ubicación” si el usuario lo pide */}
        {myPos && <Marker position={myPos} />}

        {/* Botón flotante para centrar en mi ubicación */}
        <MyLocationButton />
      </MapContainer>

      {/* Chip 2.03 Km (decorativo) */}
      <div
        className="absolute left-6 bottom-6 text-black font-semibold px-4 py-2 rounded-2xl shadow"
        style={{ background: "var(--color-primary, #FFB800)" }}
      >
        2.03 <span className="text-sm opacity-80 ml-1">Km</span>
      </div>
    </div>
  );
}
