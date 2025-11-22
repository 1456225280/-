import React, { useMemo } from 'react';
import { Wind } from 'lucide-react';

export const WindAnimation: React.FC = () => {
  const windLines = useMemo(() => {
    return [...Array(8)].map((_, i) => ({
      top: 10 + Math.random() * 80,
      width: 50 + Math.random() * 100,
      duration: 0.8 + Math.random() * 1.5,
      delay: Math.random() * 2,
    }));
  }, []);

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl bg-stone-800 border border-stone-700">
      
      {/* Background Elements representing dust/leaves */}
      <div className="absolute inset-0 opacity-20">
         <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-amber-700 rounded-full animate-[wind-slide_2s_linear_infinite]" />
         <div className="absolute bottom-1/3 left-10 w-3 h-2 bg-amber-600 rounded-sm rotate-45 animate-[wind-slide_2.5s_linear_infinite_0.5s]" />
      </div>

      {/* Swaying Tree representation */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center origin-bottom animate-sway">
        <div className="w-32 h-32 bg-green-900/80 rounded-full blur-sm -mb-10"></div>
        <div className="w-4 h-24 bg-stone-600 rounded-full"></div>
      </div>

      {/* Wind Lines */}
      {windLines.map((line, i) => (
        <div
          key={i}
          className="absolute h-0.5 bg-white/30 rounded-full shadow-[0_0_5px_rgba(255,255,255,0.2)]"
          style={{
            top: `${line.top}%`,
            width: `${line.width}px`,
            left: '-20%', // Start off-screen
            animation: `wind-slide ${line.duration}s linear infinite`,
            animationDelay: `${line.delay}s`
          }}
        />
      ))}
      
      {/* Icon Overlay */}
      <div className="absolute top-4 left-4 opacity-50">
        <Wind className="text-white w-6 h-6" />
      </div>
    </div>
  );
};