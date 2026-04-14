"use client";
import React from "react";
import { OperatorStats } from "@/components/arena/OperatorStats";
import { BottomNav } from "@/components/ui/bottom-nav";
import { 
  Home, 
  User, 
  Settings, 
  LayoutDashboard, 
  Map as MapIcon,
  Bell,
  Search,
  Plus
} from "lucide-react";
import { motion } from "framer-motion";

export default function OperatorCommandCenter() {
  const links = [
    { title: "Home", icon: <Home className="h-full w-full" />, href: "/" },
    { title: "Attendee", icon: <User className="h-full w-full" />, href: "/attendee" },
    { title: "Dashboard", icon: <LayoutDashboard className="h-full w-full" />, href: "/operator" },
    { title: "Settings", icon: <Settings className="h-full w-full" />, href: "#" },
  ];

  return (
    <div className="min-h-screen bg-[#020617] pb-32">
      {/* Side-Nav Border Illusion */}
      <div className="fixed left-0 top-0 bottom-0 w-px bg-white/5 z-50 hidden lg:block" />
      
      {/* Top Console */}
      <div className="sticky top-0 z-40 w-full glass-dark px-8 py-6 flex items-center justify-between border-b border-white/5">
        <div className="flex items-center gap-6">
          <div>
            <h1 className="text-2xl font-black text-white tracking-tighter">COMMAND<span className="text-arena-violet">CENTER</span></h1>
            <p className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold">Venue Coordination Engine v2.4.1</p>
          </div>
          <div className="hidden md:flex items-center gap-4 ml-8 px-4 py-2 bg-white/5 rounded-full border border-white/10">
            <Search size={16} className="text-white/40" />
            <input 
              type="text" 
              placeholder="Search sectors, nodes, or staff..." 
              className="bg-transparent text-xs text-white outline-none w-64 placeholder:text-white/20"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const target = e.target as HTMLInputElement;
                  if(target.value.trim() !== "") alert(`Searching coordinates for: ${target.value}`);
                }
              }}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-4">
            <motion.button 
                whileHover={{ rotate: 15 }}
                onClick={() => alert("No new notifications at this moment.")}
                className="relative p-3 rounded-2xl border border-white/10 bg-white/5 text-white/60 hover:text-white hover:bg-white/10 cursor-pointer"
            >
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-arena-rose" />
            </motion.button>
            <button 
                onClick={() => alert("Creating a new high-priority alert...")}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-arena-blue text-white font-bold text-sm tracking-tight hover:bg-arena-blue/80 transition-all shadow-lg shadow-arena-blue/20 cursor-pointer"
            >
                <Plus size={18} /> New Alert
            </button>
        </div>
      </div>

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        {/* Real-time Status Bar */}
        <section className="flex flex-wrap gap-4">
             <StatusCard label="Active Nodes" value="1,204" sub="Synced" color="arena-blue" />
             <StatusCard label="Current Density" value="High" sub="Sector A-4" color="arena-violet" />
             <StatusCard label="Flow Integrity" value="Stable" sub="4.2 m/s" color="arena-cyan" />
             <StatusCard label="Active Alerts" value="2" sub="Immediate Action" color="arena-rose" />
        </section>

        {/* The Grid */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">System Visualizer</h2>
            <div className="flex gap-2">
                <button className="text-[10px] font-bold text-white/40 uppercase tracking-widest px-3 py-1 rounded-lg border border-white/10 bg-white/5">Graph</button>
                <button className="text-[10px] font-bold text-white uppercase tracking-widest px-3 py-1 rounded-lg border border-arena-blue/50 bg-arena-blue/20">3D Map</button>
            </div>
          </div>
          <OperatorStats />
        </section>

        {/* Activity Feed */}
        <section className="glass-dark rounded-3xl p-8 border border-white/10">
             <h3 className="text-lg font-bold text-white mb-6">Coordination Log</h3>
             <div className="space-y-6">
                <LogItem time="20:14" sector="Sector B-9" msg="Rerouting fan cluster from bottleneck at Gate 4 North." type="info" />
                <LogItem time="20:12" sector="System" msg="Automated crowd-pulse sync completed via beacon 108." type="success" />
                <LogItem time="20:09" sector="Sector A-2" msg="Elevated density detected in restroom corridor. Priority dispatch: Staff Team 4." type="alert" />
             </div>
        </section>
      </main>

      <div className="fixed bottom-10 inset-x-0 z-50 flex justify-center">
        <BottomNav items={links} />
      </div>
    </div>
  );
}

const StatusCard = ({ label, value, sub, color }: any) => (
    <div className="flex-1 min-w-[200px] glass-dark p-6 rounded-3xl border border-white/5 border-l-4" style={{borderLeftColor: `var(--${color})`}}>
        <div className="text-[10px] text-white/40 uppercase tracking-[0.2em] font-bold mb-2">{label}</div>
        <div className="text-3xl font-black text-white tracking-tighter mb-1">{value}</div>
        <div className="text-[10px] text-white/20 font-medium uppercase tracking-widest">{sub}</div>
    </div>
)

const LogItem = ({ time, sector, msg, type }: any) => {
    let colorClass = "text-arena-blue";
    if (type === "alert") colorClass = "text-arena-rose";
    if (type === "success") colorClass = "text-arena-cyan";

    return (
        <div className="flex items-start gap-6 group">
            <div className="text-xs font-mono text-white/20 pt-1">{time}</div>
            <div className="flex-1 pb-6 border-b border-white/5 group-last:border-0">
                <div className={`text-xs font-bold uppercase tracking-widest mb-1 ${colorClass}`}>{sector}</div>
                <p className="text-sm text-white/60 font-medium">{msg}</p>
            </div>
        </div>
    )
}
