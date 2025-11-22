import React, { useMemo } from 'react';

export const SnowAnimation: React.FC = () => {
  const snowflakes = useMemo(() => {
    return [...Array(30)].map((_, i) => ({
      left: Math.random() * 100,
      size: 2 + Math.random() * 4,
      duration: 3 + Math.random() * 4,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl bg-gradient-to-b from-slate-900 to-slate-800 border border-slate-700">
      {/* Falling Snow */}
      {snowflakes.map((flake, i) => (
        <div
          key={i}
          className="absolute top-0 bg-white rounded-full shadow-[0_0_4px_white]"
          style={{
            left: `${flake.left}%`,
            width: `${flake.size}px`,
            height: `${flake.size}px`,
            opacity: 0.8,
            animation: `snow-fall ${flake.duration}s linear infinite`,
            animationDelay: `${flake.delay}s`
          }}
        />
      ))}

      {/* Accumulated Snow at Bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white via-white/80 to-transparent blur-sm opacity-60"></div>
      <div className="absolute -bottom-4 left-0 right-0 h-8 bg-white/90 blur-md rounded-[100%]"></div>
    </div>
  );
};