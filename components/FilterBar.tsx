"use client";

import { FilterState } from "@/types";
import { Filter, Search, X } from "lucide-react";
import { useState } from "react";

interface FilterBarProps {
    filters: FilterState;
    onFilterChange: (newFilters: FilterState) => void;
}

/**
 * Sidebar component for filtering properties.
 * Handles search, property type, sale mode, usage, and budget range.
 * Collapses into a floating button on mobile.
 */
export default function FilterBar({ filters, onFilterChange }: FilterBarProps) {
    const [isOpen, setIsOpen] = useState(false);

    const handleChange = (key: keyof FilterState, value: string) => {
        onFilterChange({ ...filters, [key]: value });
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed bottom-4 right-4 z-[1000] bg-blue-600 text-white p-3 rounded-full shadow-lg"
            >
                <Filter size={24} />
            </button>

            <div
                className={`fixed inset-y-0 left-0 z-[1000] w-80 bg-white shadow-xl transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"
                    } md:relative md:translate-x-0 md:w-80 md:shadow-none border-r border-gray-200 h-screen overflow-y-auto p-4`}
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold flex items-center gap-2 text-gray-700" >
                        <Filter size={20} /> Filters
                    </h2>
                    <button onClick={() => setIsOpen(false)} className="md:hidden">
                        <X size={24} />
                    </button>
                </div>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Search Location
                        </label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="City, Locality..."
                                value={filters.search}
                                onChange={(e) => handleChange("search", e.target.value)}
                                className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
                            />
                            <Search className="absolute left-3 top-2.5 text-gray-400" size={16} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Property Type
                        </label>
                        <select
                            value={filters.type}
                            onChange={(e) => handleChange("type", e.target.value)}
                            className="w-full border border-gray-300 rounded-md p-2 text-gray-700"
                        >
                            <option value="">All Types</option>
                            <option value="Land">Land</option>
                            <option value="Plot">Plot</option>
                            <option value="Flat">Flat</option>
                            <option value="Villa">Villa</option>
                            <option value="Office">Office</option>
                            <option value="Shop">Shop</option>
                            <option value="Warehouse">Warehouse</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Sale Mode
                        </label>
                        <div className="flex gap-2">
                            {["Fresh", "Resale"].map((mode) => (
                                <button
                                    key={mode}
                                    onClick={() =>
                                        handleChange("saleMode", filters.saleMode === mode ? "" : mode)
                                    }
                                    className={`flex-1 py-2 px-3 rounded-md text-sm border ${filters.saleMode === mode
                                        ? "bg-blue-600 text-white border-blue-600"
                                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                                        }`}
                                >
                                    {mode}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Usage
                        </label>
                        <div className="flex gap-2">
                            {["Residential", "Commercial"].map((usage) => (
                                <button
                                    key={usage}
                                    onClick={() =>
                                        handleChange("usage", filters.usage === usage ? "" : usage)
                                    }
                                    className={`flex-1 py-2 px-3 rounded-md text-sm border ${filters.usage === usage
                                        ? "bg-blue-600 text-white border-blue-600"
                                        : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                                        }`}
                                >
                                    {usage}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Budget Range (₹)
                        </label>
                        <div className="flex gap-2 items-center">
                            <input
                                type="number"
                                placeholder="Min"
                                value={filters.minPrice}
                                onChange={(e) => handleChange("minPrice", e.target.value)}
                                className="w-full border border-gray-300 rounded-md p-2 text-gray-700"
                            />
                            <span className="text-gray-400">-</span>
                            <input
                                type="number"
                                placeholder="Max"
                                value={filters.maxPrice}
                                onChange={(e) => handleChange("maxPrice", e.target.value)}
                                className="w-full border border-gray-300 rounded-md p-2 text-gray-700"
                            />
                        </div>
                    </div>

                    <button
                        onClick={() =>
                            onFilterChange({
                                type: "",
                                saleMode: "",
                                usage: "",
                                minPrice: "",
                                maxPrice: "",
                                search: "",
                            })
                        }
                        className="w-full py-2 text-sm text-blue-600 hover:text-blue-800 underline"
                    >
                        Clear All Filters
                    </button>
                </div>
            </div>
        </>
    );
}
