"use client";
import React from "react";
import { motion } from "framer-motion";
import { Coffee, Pizza, User, Clock } from "lucide-react";

const QueueItem = ({ icon: Icon, name, time, status, color }: any) => (
  <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
    <div className="flex items-center gap-4">
      <div className={`p-3 rounded-xl bg-${color}/20 text-${color}`}>
        <Icon size={20} />
      </div>
      <div>
        <div className="text-sm font-semibold text-white">{name}</div>
        <div className="text-[10px] text-white/40 uppercase tracking-widest flex items-center gap-1">
          <Clock size={10} /> {status}
        </div>
      </div>
    </div>
    <div className="text-right">
      <div className="text-lg font-bold text-white leading-none">{time}m</div>
      <div className="text-[10px] text-white/40 uppercase tracking-widest">Wait Time</div>
    </div>
  </div>
);

export const SmartQueue = () => {
  return (
    <div className="w-full max-w-md mx-auto flex flex-col gap-4">
      <div className="flex items-center justify-between px-2">
        <h3 className="text-lg font-bold text-white tracking-tight">Facility Hub</h3>
        <span className="text-[10px] bg-arena-blue/20 text-arena-blue px-2 py-1 rounded-full font-bold uppercase tracking-widest border border-arena-blue/30">Live Stats</span>
      </div>
      
      <div className="flex flex-col gap-3">
        <QueueItem 
          icon={Pizza} 
          name="West Concession" 
          time="4" 
          status="Fast Moving" 
          color="arena-blue" 
        />
        <QueueItem 
          icon={Coffee} 
          name="Premium Lounge" 
          time="12" 
          status="Moderate" 
          color="arena-violet" 
        />
        <QueueItem 
          icon={User} 
          name="Gate 4 Restrooms" 
          time="2" 
          status="Clear" 
          color="arena-cyan" 
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => alert("Loading an optimized route in your navigation module...")}
        className="w-full py-4 mt-2 rounded-2xl bg-arena-violet text-white font-bold text-sm tracking-wide shadow-lg shadow-arena-violet/20 border border-white/10 cursor-pointer"
      >
        View Optimized Route
      </motion.button>
    </div>
  );
};
