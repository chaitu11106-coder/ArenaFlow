"use client";
import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { AnimatedBg } from "../ui/animated-bg";
import Link from "next/link";

export const LandingHero = () => {
  const titleRef = useRef(null);
  const subRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();
    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 50, filter: "blur(10px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 1.2, ease: "power4.out" }
    ).fromTo(subRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1, duration: 1, ease: "back.out(1.7)" },
      "-=0.8"
    );
  }, []);

  return (
    <AnimatedBg>
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <div ref={titleRef} className="space-y-2">
          <h2 className="text-arena-blue font-bold tracking-[0.3em] uppercase text-sm mb-4">
            Next Generation Venue Logistics
          </h2>
          <h1 className="text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.85]">
            ARENA<span className="text-arena-violet">FLOW</span>
          </h1>
        </div>
        
        <p ref={subRef} className="mt-8 text-lg md:text-xl text-white/60 font-medium max-w-2xl mx-auto leading-relaxed">
          The ultimate physical event experience. Smart routing, real-time coordination, and seamless crowd dynamics powered by AI.
        </p>

        <div className="mt-12 flex flex-col md:flex-row items-center justify-center gap-6">
          <Link href="/attendee">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 20px rgba(139, 92, 246, 0.4)" }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-full bg-arena-violet text-white font-bold text-lg transition-shadow border border-white/10"
            >
              Enter Experience
            </motion.button>
          </Link>
          
          <Link href="/operator">
            <motion.button
              whileHover={{ backgroundColor: "rgba(255,255,255,0.1)" }}
              className="px-8 py-4 rounded-full bg-transparent text-white/80 font-bold text-lg border border-white/20 backdrop-blur-sm"
            >
              Operator Login
            </motion.button>
          </Link>
        </div>

        {/* Floating Stats */}
        <div className="mt-24 grid grid-cols-2 md:grid-cols-3 gap-8 border-t border-white/10 pt-12">
          <StatItem label="Active Capacity" value="94.2%" />
          <StatItem label="Avg Flow Rate" value="4.8 m/s" />
          <StatItem label="Response Time" value="&lt; 2s" className="hidden md:block" />
        </div>
      </div>
    </AnimatedBg>
  );
};

const StatItem = ({ label, value, className }: any) => (
  <div className={className}>
    <div className="text-3xl font-black text-white tracking-tighter">{value}</div>
    <div className="text-[10px] text-white/40 uppercase tracking-widest font-bold mt-1">{label}</div>
  </div>
);
