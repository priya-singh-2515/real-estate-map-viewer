"use client";

import { useEffect, useState, useMemo } from "react";
import dynamic from "next/dynamic";
import FilterBar from "@/components/FilterBar";
import PropertyDetails from "@/components/PropertyDetails";
import EnquiryModal from "@/components/EnquiryModal";
import { FilterState, Property } from "@/types";
import { Loader2 } from "lucide-react";

// Leaflet needs to be client-side only
const PropertyMap = dynamic(() => import("@/components/PropertyMap"), {
  ssr: false,
  loading: () => (
    <div className="h-full w-full flex items-center justify-center bg-gray-100">
      <div className="flex flex-col items-center gap-2">
        <Loader2 className="animate-spin text-blue-600" size={32} />
        <p className="text-gray-500">Loading Map...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);
  const [filters, setFilters] = useState<FilterState>({
    type: "",
    saleMode: "",
    usage: "",
    minPrice: "",
    maxPrice: "",
    search: "",
  });


  useEffect(() => {
    const fetchProperties = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (filters.type) params.append("type", filters.type);
        if (filters.saleMode) params.append("saleMode", filters.saleMode);
        if (filters.usage) params.append("usage", filters.usage);
        if (filters.minPrice) params.append("minPrice", filters.minPrice);
        if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);
        if (filters.search) params.append("search", filters.search);

        const res = await fetch(`/api/properties?${params.toString()}`);
        const data = await res.json();
        setProperties(data);
      } catch (error) {
        console.error("Failed to fetch properties:", error);
      } finally {
        setLoading(false);
      }
    };

    // Debounce API calls
    const timeoutId = setTimeout(fetchProperties, 300);
    return () => clearTimeout(timeoutId);
  }, [filters]);

  return (
    <main className="flex h-screen w-screen overflow-hidden bg-white">
      <div className="flex-shrink-0 z-20">
        <FilterBar filters={filters} onFilterChange={setFilters} />
      </div>

      <div className="flex-grow relative h-full w-full">
        <PropertyMap
          properties={properties}
          onSelectProperty={setSelectedProperty}
        />


        {loading && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-white px-4 py-2 rounded-full shadow-lg z-[1000] flex items-center gap-2">
            <Loader2 className="animate-spin text-blue-600" size={16} />
            <span className="text-sm font-medium">Updating...</span>
          </div>
        )}
      </div>


      <PropertyDetails
        property={selectedProperty}
        onClose={() => setSelectedProperty(null)}
        onEnquire={() => setIsEnquiryOpen(true)}
      />


      <EnquiryModal
        isOpen={isEnquiryOpen}
        onClose={() => setIsEnquiryOpen(false)}
        propertyTitle={selectedProperty?.title || ""}
      />
    </main>
  );
}
