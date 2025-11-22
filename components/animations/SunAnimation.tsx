import React from 'react';

export const SunAnimation: React.FC = () => {
  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl bg-gradient-to-b from-sky-400 to-blue-300 flex items-center justify-center">
      {/* Core Sun */}
      <div className="relative z-10 w-24 h-24 bg-yellow-300 rounded-full shadow-[0_0_40px_rgba(253,224,71,0.8)] animate-pulse-glow"></div>
      
      {/* Rotating Rays Inner */}
      <div className="absolute z-0 w-48 h-48 animate-[spin_12s_linear_infinite]">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-full h-2 bg-yellow-200/50 rounded-full -translate-y-1/2 -translate-x-1/2"
            style={{ transform: `translate(-50%, -50%) rotate(${i * 45}deg)` }}
          />
        ))}
      </div>

      {/* Rotating Rays Outer */}
      <div className="absolute z-0 w-64 h-64 animate-[spin_20s_linear_infinite_reverse]">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute top-1/2 left-1/2 w-full h-1 bg-yellow-100/30 rounded-full -translate-y-1/2 -translate-x-1/2"
            style={{ transform: `translate(-50%, -50%) rotate(${i * 30}deg)` }}
          />
        ))}
      </div>
      
      {/* Lens Flares */}
      <div className="absolute top-4 right-4 w-4 h-4 bg-white/40 rounded-full blur-sm animate-pulse" />
      <div className="absolute bottom-8 left-12 w-6 h-6 bg-yellow-100/30 rounded-full blur-md" />
    </div>
  );
};