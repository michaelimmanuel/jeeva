"use client";
import React, { useState } from "react";

interface Hotspot {
  id: number;
  top: string;
  left: string;
  label: string;
  description: string;
    image: string;
}

const hotspots: Hotspot[] = [
  { id: 1, top: "30%", left: "50%", label: "LASH", description: "Details about LASH TREATMENT", image: 'https://placehold.co/400' },
  { id: 2, top: "25%", left: "42%", label: "EYEBROW", description: "Details about EYEBROW TREATMENT", image:'https://placehold.co/400'},
  { id: 3, top: "4%", left: "60%", label: "HAIR", description: "Details about HAIR TREATMENT", image: 'https://placehold.co/400'},
  { id: 4, top: "43%", left: "67%", label: "EAR", description: "Details about EAR TREATMENT", image:' https://placehold.co/400'},
  { id: 5, top: "56%", left: "44%", label: "LIPS", description: "Details about LIPS TREATMENT", image:'https://placehold.co/400'},
];

const HotspotSection: React.FC = () => {
  const [hoveredSpot, setHoveredSpot] = useState<Hotspot | null>(null);

  return (
    <section className="relative w-screen bg-[#7A6047]">
      {/* Background Image */}
      <img
        src="/img/dots.JPG"
        alt="Background"
        className="w-full h-[60vh] lg:h-screen lg:w-screen object-cover"
      />

      {/* --- Desktop Hotspots --- */}
      <div className="hidden md:block absolute inset-0">
        {hotspots.map((spot) => (
          <div
            key={spot.id}
            className="absolute"
            style={{ top: spot.top, left: spot.left }}
          >
            {/* Glass Hotspot */}
            <div
              onMouseEnter={() => setHoveredSpot(spot)}
              onMouseLeave={() => setHoveredSpot(null)}
              className="w-10 h-10 flex items-center justify-center rounded-full 
                         bg-white/20 backdrop-blur-md border border-white/40 
                         text-white font-semibold shadow-lg cursor-pointer
                         hover:scale-110 transition-transform duration-200"
            >
              {spot.id}
            </div>
          </div>
        ))}
      </div>

      {/* --- Desktop Fixed Popup --- */}
        {hoveredSpot && (
        <div
            className="hidden md:flex absolute bottom-24 left-24 
                    bg-white/90 backdrop-blur-md 
                    text-black p-4 rounded-lg shadow-xl 
                    w-96 h-60 z-20 items-center space-x-4"
        >
            <img
            src={hoveredSpot.image}
            alt={hoveredSpot.label}
            className="w-30 h-30 object-cover rounded-md flex-shrink-0"
            />
            <div>
            <h4 className="font-semibold text-lg">{hoveredSpot.label}</h4>
            <p className="text-sm">{hoveredSpot.description}</p>
            </div>
        </div>
        )}

{/* --- Mobile Cards --- */}
<div className="block md:hidden px-4 py-6 space-y-4">
  {hotspots.map((spot) => (
    <div
      key={spot.id}
      className="flex items-center space-x-4 
                 bg-white/90 backdrop-blur-md 
                 p-4 rounded-lg shadow-md text-black"
    >
      <img
        src={spot.image}
        alt={spot.label}
        className="w-20 h-20 object-cover rounded-md flex-shrink-0"
      />
      <div>
        <h4 className="font-semibold text-lg">{spot.label}</h4>
        <p className="text-sm">{spot.description}</p>
      </div>
    </div>
  ))}
</div>


      

      {/* Gradient Overlay (desktop only) */}
      <div className="hidden md:block absolute bottom-0 left-0 w-full h-40 md:h-64 bg-gradient-to-b from-transparent to-[#7A6047]" />
    </section>
  );
};

export default HotspotSection;
