"use client";

import React, { useState } from "react";
import { FaHome, FaBed, FaSortAmountDown, FaTimes, FaFilter, FaBuilding, FaCity } from "react-icons/fa";

interface FiltersProps {
  type: string;
  bedrooms: string;
  sort: string;
  setType: (type: string) => void;
  setBedrooms: (bedrooms: string) => void;
  setSort: (sort: string) => void;
}

const Filters = ({ type, bedrooms, sort, setType, setBedrooms, setSort }: FiltersProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const hasActiveFilters = type || bedrooms || sort;

  const clearAllFilters = () => {
    setType("");
    setBedrooms("");
    setSort("");
  };

  const propertyTypes = [
    { value: "Apartment", label: "Apartment", icon: <FaBuilding /> },
    { value: "Villa", label: "Villa", icon: <FaHome /> },
    { value: "House", label: "House", icon: <FaHome /> },
    { value: "Studio", label: "Studio", icon: <FaCity /> },
  ];

  const bedroomOptions = [
    { value: "1", label: "1" },
    { value: "2", label: "2" },
    { value: "3", label: "3" },
    { value: "4", label: "4" },
    { value: "5", label: "5+" },
  ];

  const sortOptions = [
    { value: "low", label: "Price: Low to High" },
    { value: "high", label: "Price: High to Low" },
    { value: "new", label: "Newest First" },
  ];

  return (
    <div className="w-full">
      {/* Filter Header */}
      <div className="bg-gradient-to-r from-sky-500 via-blue-500 to-indigo-500 rounded-2xl shadow-2xl shadow-blue-900/40 overflow-hidden">
        <div className="p-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="bg-white/20 p-2 rounded-xl backdrop-blur-sm">
                <FaFilter className="text-white text-lg" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">Filter Properties</h2>
                <p className="text-white/80 text-xs">Find your perfect home</p>
              </div>
            </div>
            {hasActiveFilters && (
              <button
                onClick={clearAllFilters}
                className="flex items-center gap-1 bg-white/20 hover:bg-white/30 text-white px-3 py-1.5 rounded-lg transition-all duration-200 backdrop-blur-sm text-xs"
              >
                <FaTimes />
                Clear All
              </button>
            )}
          </div>

          {/* Property Type */}
          <div className="mb-4">
            <label className="flex items-center gap-2 text-white font-semibold mb-2 text-sm">
              <FaHome className="text-white/80 text-sm" />
              Property Type
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
              {propertyTypes.map((pt) => (
                <button
                  key={pt.value}
                  onClick={() => setType(type === pt.value ? "" : pt.value)}
                  className={`relative p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                    type === pt.value
                      ? "bg-white text-sky-600 shadow-lg shadow-white/30"
                      : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
                >
                  <div className="text-2xl mb-1">{pt.icon}</div>
                  <div className="font-medium text-xs">{pt.label}</div>
                  {type === pt.value && (
                    <div className="absolute top-2 right-2 w-2 h-2 bg-sky-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Bedrooms */}
          <div className="mb-4">
            <label className="flex items-center gap-2 text-white font-semibold mb-2 text-sm">
              <FaBed className="text-white/80 text-sm" />
              Bedrooms
            </label>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setBedrooms("")}
                className={`px-3 py-1.5 rounded-xl font-medium transition-all duration-300 text-xs ${
                  !bedrooms
                    ? "bg-white text-sky-600 shadow-lg shadow-white/30"
                    : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                }`}
              >
                Any
              </button>
              {bedroomOptions.map((bo) => (
                <button
                  key={bo.value}
                  onClick={() => setBedrooms(bedrooms === bo.value ? "" : bo.value)}
                  className={`px-3 py-1.5 rounded-xl font-medium transition-all duration-300 text-xs ${
                    bedrooms === bo.value
                      ? "bg-white text-sky-600 shadow-lg shadow-white/30"
                      : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
                >
                  {bo.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sort By */}
          <div>
            <label className="flex items-center gap-2 text-white font-semibold mb-2 text-sm">
              <FaSortAmountDown className="text-white/80 text-sm" />
              Sort By
            </label>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {sortOptions.map((so) => (
                <button
                  key={so.value}
                  onClick={() => setSort(sort === so.value ? "" : so.value)}
                  className={`p-2.5 rounded-xl font-medium transition-all duration-300 text-left text-xs ${
                    sort === so.value
                      ? "bg-white text-sky-600 shadow-lg shadow-white/30"
                      : "bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm"
                  }`}
                >
                  {so.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Active Filters Summary */}
        {hasActiveFilters && (
          <div className="bg-white/10 backdrop-blur-sm px-4 py-2 border-t border-white/20">
            <div className="flex items-center gap-2 text-white/90 text-xs">
              <span className="font-semibold">Active filters:</span>
              {type && <span className="bg-white/20 px-2 py-0.5 rounded-full">{type}</span>}
              {bedrooms && <span className="bg-white/20 px-2 py-0.5 rounded-full">{bedrooms} bed</span>}
              {sort && <span className="bg-white/20 px-2 py-0.5 rounded-full">Sorted</span>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Filters;