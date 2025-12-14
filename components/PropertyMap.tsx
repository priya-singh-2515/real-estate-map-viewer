"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { Property } from "@/types";
import { useEffect } from "react";

// Fix for default marker icons in Next.js
const iconUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png";
const iconRetinaUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png";
const shadowUrl = "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png";

const defaultIcon = L.icon({
    iconUrl,
    iconRetinaUrl,
    shadowUrl,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41],
});

interface PropertyMapProps {
    properties: Property[];
    onSelectProperty: (property: Property) => void;
}

// Component to auto-center map
function MapUpdater({ properties }: { properties: Property[] }) {
    const map = useMap();

    useEffect(() => {
        if (properties.length > 0) {
            // Calculate bounds
            const group = L.featureGroup(
                properties.map((p) => L.marker([p.lat, p.lng]))
            );
            map.fitBounds(group.getBounds(), { padding: [50, 50] });
        }
    }, [properties, map]);

    return null;
}

export default function PropertyMap({ properties, onSelectProperty }: PropertyMapProps) {
    // Default center (India)
    const defaultPosition: [number, number] = [20.5937, 78.9629];
    const defaultZoom = 5;

    return (
        <MapContainer
            center={defaultPosition}
            zoom={defaultZoom}
            className="h-full w-full z-0"
            style={{ height: "100%", width: "100%" }}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {properties.map((property) => (
                <Marker
                    key={property.id}
                    position={[property.lat, property.lng]}
                    icon={defaultIcon}
                >
                    <Popup>
                        <div className="min-w-[150px]">
                            <h3 className="font-bold text-sm mb-1">{property.title}</h3>
                            <p className="text-sm font-semibold text-blue-600 mb-2">
                                ₹{(property.price / 100000).toFixed(2)} L
                            </p>
                            <button
                                onClick={() => onSelectProperty(property)}
                                className="w-full bg-blue-600 text-white text-xs py-1 px-2 rounded hover:bg-blue-700 transition"
                            >
                                View Details
                            </button>
                        </div>
                    </Popup>
                </Marker>
            ))}

            <MapUpdater properties={properties} />
        </MapContainer>
    );
}
