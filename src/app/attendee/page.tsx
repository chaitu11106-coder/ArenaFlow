"use client";
import React from "react";
import { ArenaHeatmap } from "@/components/arena/Heatmap";
import { SmartQueue } from "@/components/arena/SmartQueue";
import { BottomNav } from "@/components/ui/bottom-nav";
import { 
  Home, 
  User, 
  Settings, 
  LayoutDashboard, 
  Map as MapIcon,
  ChevronRight,
  ShieldAlert
} from "lucide-react";
import { motion } from "framer-motion";

export default function AttendeeDashboard() {
  const links = [
    { title: "Home", icon: <Home className="h-full w-full" />, href: "/" },
    { title: "Dashboard", icon: <User className="h-full w-full" />, href: "/attendee" },
    { title: "Venue Map", icon: <MapIcon className="h-full w-full" />, href: "#map" },
    { title: "Operator", icon: <LayoutDashboard className="h-full w-full" />, href: "/operator" },
    { title: "Settings", icon: <Settings className="h-full w-full" />, href: "#" },
  ];

  return (
    <div className="min-h-screen bg-arena-dark pb-32">
      {/* Top Header */}
      <div className="sticky top-0 z-40 w-full glass px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-black text-white tracking-tight">Arena<span className="text-arena-violet">Flow</span></h1>
          <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Attendee Portal • Gate 4</p>
        </div>
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 overflow-hidden">
                <User size={20} className="text-white/60" />
            </div>
        </div>
      </div>

      <main className="px-5 mt-8 space-y-8 max-w-lg mx-auto">
        {/* Welcome Section */}
        <section>
          <div className="flex items-end justify-between mb-4">
            <div>
              <h2 className="text-3xl font-black text-white tracking-tighter">Welcome, Fan</h2>
              <p className="text-white/40 text-sm font-medium">Your event experience is optimized.</p>
            </div>
            <div className="text-right">
                <div className="text-arena-blue font-bold">Section 104</div>
                <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold text-right">Row L • Seat 12</div>
            </div>
          </div>
          
          <div className="glass-dark rounded-3xl p-6 border border-arena-blue/20">
            <div className="flex items-center gap-3 mb-4">
                <div className="w-2 h-2 rounded-full bg-arena-blue animate-pulse" />
                <span className="text-xs font-bold text-arena-blue uppercase tracking-widest">Personalized Tip</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              Crowd density is increasing near <span className="text-white font-bold">Main Exit B</span>. We recommend using the <span className="text-arena-cyan font-bold">North Corridor</span> for a 4-minute faster route to your seat.
            </p>
            <button 
                onClick={() => alert("Displaying alternate navigation path...")}
                className="mt-4 flex items-center gap-2 text-white font-bold text-xs uppercase tracking-widest hover:text-arena-blue transition-colors cursor-pointer"
            >
                View Route <ChevronRight size={14} />
            </button>
          </div>
        </section>

        {/* Heatmap Section */}
        <section id="map">
          <ArenaHeatmap />
        </section>

        {/* Facility Hub */}
        <section>
          <SmartQueue />
        </section>

        {/* SOS / Assistance */}
        <section className="pt-4">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => alert("Connecting to site security dispatch...")}
            className="w-full p-6 rounded-3xl bg-arena-rose/10 border border-arena-rose/30 flex items-center justify-between group cursor-pointer"
          >
            <div className="flex items-center gap-4">
                <div className="p-3 rounded-2xl bg-arena-rose/20 text-arena-rose">
                    <ShieldAlert size={24} />
                </div>
                <div className="text-left">
                    <div className="text-lg font-bold text-arena-rose">Emergency Assistance</div>
                    <div className="text-xs text-arena-rose/60 font-medium">Instant coordination with site security</div>
                </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-arena-rose/20 flex items-center justify-center text-arena-rose group-hover:bg-arena-rose group-hover:text-white transition-all">
                <ChevronRight size={20} />
            </div>
          </motion.button>
        </section>
      </main>

      <div className="fixed bottom-10 inset-x-0 z-50 flex justify-center">
        <BottomNav items={links} />
      </div>
    </div>
  );
}
