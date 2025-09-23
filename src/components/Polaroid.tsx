"use client";
import React from "react";

const PolaroidFrame: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  return (
    <div className="relative w-64 h-80 bg-white shadow-lg">
      {/* Transparent middle */}
      <div className="absolute inset-4 top-4 bottom-16 bg-transparent border border-gray-300"></div>

      {/* Bottom caption area */}
      <div className="absolute bottom-4 left-0 right-0 px-4 text-center">
        <p className="text-sm text-gray-700">{children}</p>
      </div>
    </div>
  );
};

export default PolaroidFrame;
