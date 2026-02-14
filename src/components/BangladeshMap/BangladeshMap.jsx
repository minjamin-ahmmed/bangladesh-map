"use client";

import { districtsData } from "@/data/data";
import { mapPaths } from "@/data/mapPaths";
import { useState, useMemo } from "react";
import DistrictModal from "./DistrictModal";

const BangladeshMap = (props) => {
  const [selectedDistrict, setSelectedDistrict] = useState(null);
  const [hoveredDistrict, setHoveredDistrict] = useState(null);
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });

  const handleMapClick = (id) => {
    if (districtsData[id]) {
      setSelectedDistrict(districtsData[id]);
    }
  };

  const handleMouseEnter = (e, district) => {
    setHoveredDistrict(district); // district object from mapPaths
  };

  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseLeave = () => {
    setHoveredDistrict(null);
  };

  // Division colors for a visual pop
  const divisionColors = {
    Dhaka: "fill-emerald-400",
    Chattogram: "fill-teal-500",
    Rajshahi: "fill-green-400",
    Khulna: "fill-cyan-500",
    Barishal: "fill-sky-400",
    Sylhet: "fill-lime-400",
    Rangpur: "fill-emerald-300",
    Mymensingh: "fill-teal-300",
  };

  return (
    <div 
      className="container mx-auto flex items-center justify-center min-h-screen relative p-2"
      onMouseMove={handleMouseMove}
    >
      {/* Tooltip */}
      {hoveredDistrict && (
        <div
          className="fixed z-50 pointer-events-none bg-black/80 backdrop-blur-md text-white text-sm px-3 py-2 rounded-lg border border-white/10 transform -translate-x-1/2 -translate-y-full transition-opacity duration-150 shadow-xl"
          style={{
            left: cursorPos.x,
            top: cursorPos.y - 12, // Offset slightly above cursor
          }}
        >
          <p className="font-bold capitalize">{districtsData[hoveredDistrict.id]?.name || hoveredDistrict.id}</p>
          <p className="text-xs text-gray-300">{hoveredDistrict.division}</p>
        </div>
      )}

      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1530.748 2138"
        className="w-full h-full max-h-[95vh] filter"
        preserveAspectRatio="xMidYMid meet"
        version="1"
        style={{ maxWidth: "100%" }}
        {...props}
      >
        <g id="layer1">
          {mapPaths.map((pathItem) => {
            const isHovered = hoveredDistrict?.id === pathItem.id;
            // Get color class based on division, fallback to generic
            const colorClass = divisionColors[pathItem.division] || "fill-teal-200";
            
            return (
              <path
                key={pathItem.id}
                id={pathItem.id}
                d={pathItem.d}
                onClick={() => handleMapClick(pathItem.id)}
                onMouseEnter={(e) => handleMouseEnter(e, pathItem)}
                onMouseLeave={handleMouseLeave}
                className={`
                  stroke-white stroke-[2px] transition-all duration-300 ease-out cursor-pointer
                  ${colorClass}
                  ${isHovered ? "drop-shadow-lg opacity-100 scale-[1.01] z-10 brightness-110" : "opacity-90 hover:opacity-100"}
                `}
                style={{ 
                  transformOrigin: 'center',
                 
                }}
              />
            );
          })}
        </g>
      </svg>

      {/* Modal */}
      {selectedDistrict && (
        <DistrictModal
          data={selectedDistrict}
          onClose={() => setSelectedDistrict(null)}
        />
      )}
    </div>
  );
};

export default BangladeshMap;
