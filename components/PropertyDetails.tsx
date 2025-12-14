"use client";

import { Property } from "@/types";
import { X, MapPin, Home, IndianRupee, Ruler } from "lucide-react";
import Image from "next/image";

interface PropertyDetailsProps {
    property: Property | null;
    onClose: () => void;
    onEnquire: () => void;
}

export default function PropertyDetails({
    property,
    onClose,
    onEnquire,
}: PropertyDetailsProps) {
    if (!property) return null;

    return (
        <div className="fixed inset-y-0 right-0 z-[2000] w-full md:w-[400px] bg-white shadow-2xl transform transition-transform duration-300 ease-in-out border-l border-gray-200 overflow-y-auto">
            <div className="relative h-64 w-full bg-gray-200">
                <button
                    onClick={onClose}
                    className="absolute top-4 left-4 z-10 bg-white/90 p-2 rounded-full shadow-md hover:bg-white text-gray-800"
                >
                    <X size={20} />
                </button>
                <Image
                    src={property.images[0]}
                    alt={property.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <span className="bg-blue-600 text-white text-xs px-2 py-1 rounded inline-block mb-1">
                        {property.saleMode}
                    </span>
                    <h2 className="text-white text-xl font-bold leading-tight">
                        {property.title}
                    </h2>
                </div>
            </div>

            <div className="p-6 space-y-6">
                <div className="flex justify-between items-start">
                    <div>
                        <p className="text-gray-500 text-sm mb-1">Price</p>
                        <p className="text-2xl font-bold text-blue-600 flex items-center">
                            <IndianRupee size={20} />
                            {(property.price / 100000).toFixed(2)} Lakh
                        </p>
                    </div>
                    <div className="text-right">
                        <p className="text-gray-500 text-sm mb-1">Area</p>
                        <p className="text-gray-900 font-semibold flex items-center justify-end gap-1">
                            <Ruler size={16} /> {property.area} sq ft
                        </p>
                    </div>
                </div>

                <hr />

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <p className="text-gray-500 text-xs uppercase">Type</p>
                        <p className="font-medium flex items-center gap-1">
                            <Home size={16} className="text-gray-400" /> {property.type}
                        </p>
                    </div>
                    <div>
                        <p className="text-gray-500 text-xs uppercase">Usage</p>
                        <p className="font-medium">{property.usage}</p>
                    </div>
                    <div className="col-span-2">
                        <p className="text-gray-500 text-xs uppercase">Location</p>
                        <p className="font-medium flex items-center gap-1">
                            <MapPin size={16} className="text-gray-400" /> {property.locality}, {property.city}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                            {property.lat.toFixed(4)}, {property.lng.toFixed(4)}
                        </p>
                    </div>
                </div>

                <hr />

                <div>
                    <h3 className="font-bold text-gray-900 mb-2">Description</h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        {property.description}
                    </p>
                </div>

                <button
                    onClick={onEnquire}
                    className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition shadow-md"
                >
                    Send Enquiry
                </button>
            </div>
        </div>
    );
}
