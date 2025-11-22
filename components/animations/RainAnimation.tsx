import React, { useMemo } from 'react';

export const RainAnimation: React.FC = () => {
  // Generate random drops
  const drops = useMemo(() => {
    return [...Array(20)].map((_, i) => ({
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 0.5 + Math.random() * 0.5
    }));
  }, []);

  return (
    <div className="relative w-full h-64 overflow-hidden rounded-xl bg-slate-800 border border-slate-700">
      {/* Clouds */}
      <div className="absolute -top-8 -left-8 w-40 h-40 bg-slate-600 rounded-full blur-xl opacity-80"></div>
      <div className="absolute -top-10 right-0 w-56 h-56 bg-slate-700 rounded-full blur-xl opacity-80"></div>
      
      {/* Rain Drops */}
      {drops.map((drop, i) => (
        <div
          key={i}
          className="absolute top-0 w-0.5 h-4 bg-blue-400/70 rounded-full"
          style={{
            left: `${drop.left}%`,
            animation: `rain-drop ${drop.duration}s linear infinite`,
            animationDelay: `${drop.delay}s`
          }}
        />
      ))}

      {/* Puddles */}
      <div className="absolute bottom-4 left-1/4 w-12 h-2 bg-blue-500/30 rounded-[100%] animate-pulse">
         <div className="absolute inset-0 border border-blue-400/50 rounded-[100%] animate-[puddle-splash_2s_infinite]" />
      </div>
      <div className="absolute bottom-6 right-1/3 w-8 h-1.5 bg-blue-500/30 rounded-[100%] animate-pulse delay-700">
         <div className="absolute inset-0 border border-blue-400/50 rounded-[100%] animate-[puddle-splash_2s_infinite_0.5s]" />
      </div>

      {/* Lightning Flash Overlay (Subtle) */}
      <div className="absolute inset-0 bg-white/10 animate-[pulse_5s_ease-in-out_infinite] pointer-events-none mix-blend-overlay" />
    </div>
  );
};