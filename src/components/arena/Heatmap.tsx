"use client";
import React from "react";
import { motion } from "framer-motion";

export const ArenaHeatmap = () => {
  // Mock data for heat hotspots
  const hotspots = [
    { x: "25%", y: "20%", intensity: 0.8, color: "var(--arena-rose)" },
    { x: "75%", y: "25%", intensity: 0.6, color: "var(--arena-blue)" },
    { x: "50%", y: "70%", intensity: 0.9, color: "var(--arena-rose)" },
    { x: "80%", y: "80%", intensity: 0.4, color: "var(--arena-violet)" },
  ];

  return (
    <div className="relative w-full aspect-square max-w-md mx-auto glass-dark rounded-3xl p-6 overflow-hidden border border-white/10">
      <div className="absolute top-4 left-6 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full bg-arena-rose animate-pulse" />
        <span className="text-xs font-medium text-white/70 uppercase tracking-widest">Live Density Heatmap</span>
      </div>

      <svg viewBox="0 0 400 400" className="w-full h-full">
        {/* Stadium Outline */}
        <path
          d="M100 50 Q 200 20 300 50 L 350 150 Q 380 250 350 350 L 50 350 Q 20 250 50 150 Z"
          fill="none"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="2"
        />
        
        {/* Inner Pitch */}
        <rect x="120" y="120" width="160" height="200" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.1)" />

        {/* Heat Pulses */}
        {hotspots.map((spot, i) => (
          <g key={i}>
            <motion.circle
              cx={spot.x}
              cy={spot.y}
              r={20 * spot.intensity}
              fill={spot.color}
              initial={{ opacity: 0.2, scale: 0.8 }}
              animate={{ 
                opacity: [0.2, 0.6, 0.2],
                scale: [0.8, 1.2, 0.8] 
              }}
              transition={{ 
                duration: 3 / spot.intensity, 
                repeat: Infinity,
                delay: i * 0.5
              }}
              style={{ filter: "blur(15px)" }}
            />
            <circle
              cx={spot.x}
              cy={spot.y}
              r={4}
              fill="white"
              className="opacity-50"
            />
          </g>
        ))}
      </svg>

      <div className="absolute bottom-6 left-6 right-6 flex justify-between items-end">
        <div>
          <div className="text-2xl font-bold text-white tracking-tighter">92%</div>
          <div className="text-[10px] text-white/40 uppercase tracking-widest">Capacity Flow</div>
        </div>
        <div className="flex flex-col items-end">
          <div className="text-sm font-medium text-arena-blue">Sector A-4</div>
          <div className="text-[10px] text-white/40 uppercase tracking-widest text-right">High Congestion</div>
        </div>
      </div>
    </div>
  );
};
