"use client";
import { cn } from "@/lib/utils";
import React from "react";
import { 
  Zap, 
  Users, 
  Map as MapIcon, 
  Bell, 
  BarChart3, 
  ShieldAlert 
} from "lucide-react";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid md:auto-rows-[18rem] grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto ",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  header,
  icon,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "row-span-1 rounded-3xl group/bento hover:shadow-xl transition duration-200 shadow-input dark:shadow-none p-4 bg-white/5 border border-white/10 justify-between flex flex-col space-y-4",
        className
      )}
    >
      {header}
      <div className="group-hover/bento:translate-x-2 transition duration-200">
        {icon}
        <div className="font-bold text-white mb-2 mt-2 tracking-tight">
          {title}
        </div>
        <div className="font-normal text-white/40 text-xs">
          {description}
        </div>
      </div>
    </div>
  );
};

export const OperatorStats = () => {
  const items = [
    {
      title: "Crowd Flow Monitoring",
      description: "Real-time velocity tracking in Gate 4 & 5.",
      header: <SkeletonOne />,
      icon: <Users className="h-4 w-4 text-arena-blue" />,
      className: "md:col-span-2",
    },
    {
      title: "System Health",
      description: "Node synchronization and path calculation latency.",
      header: <SkeletonTwo />,
      icon: <Zap className="h-4 w-4 text-arena-violet" />,
      className: "md:col-span-1",
    },
    {
      title: "Emergency Coordination",
      description: "Active response team deployment status.",
      header: <SkeletonThree />,
      icon: <ShieldAlert className="h-4 w-4 text-arena-rose" />,
      className: "md:col-span-1",
    },
    {
      title: "Venue Heat Intensity",
      description: "Aggregate density mapping across 42 sectors.",
      header: <SkeletonFour />,
      icon: <MapIcon className="h-4 w-4 text-arena-cyan" />,
      className: "md:col-span-2",
    },
  ];
  return (
    <BentoGrid className="max-w-4xl mx-auto">
      {items.map((item, i) => (
        <BentoGridItem
          key={i}
          title={item.title}
          description={item.description}
          header={item.header}
          icon={item.icon}
          className={item.className}
        />
      ))}
    </BentoGrid>
  );
};

const SkeletonOne = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-2xl bg-gradient-to-br from-arena-blue/20 to-arena-violet/20 border border-white/5 overflow-hidden p-4">
    <div className="w-full h-full border-b border-white/10 flex items-end gap-1">
      {[40, 70, 45, 90, 65, 80, 50, 95, 75, 60].map((h, i) => (
         <div key={i} className="flex-1 bg-arena-blue/40 rounded-t-sm" style={{height: `${h}%`}} />
      ))}
    </div>
  </div>
);

const SkeletonTwo = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-2xl glass-dark flex-center justify-center items-center">
    <div className="text-3xl font-black text-arena-violet">99.8%</div>
  </div>
);

const SkeletonThree = () => (
  <div className="flex flex-col p-4 flex-1 w-full h-full min-h-[6rem] rounded-2xl bg-arena-rose/10 text-arena-rose justify-center">
    <div className="flex justify-between items-center mb-2">
      <span className="text-xs font-bold uppercase tracking-wider">Teams Deployed</span>
      <span className="text-xl font-black">4</span>
    </div>
    <div className="flex justify-between items-center mb-4 opacity-80">
      <span className="text-xs">Est. Response Wait</span>
      <span className="text-sm font-bold">1m 12s</span>
    </div>
    <div className="flex items-center gap-2 mt-auto">
      <div className="w-2 h-2 rounded-full bg-arena-rose animate-pulse" />
      <span className="text-xs font-semibold uppercase tracking-widest">Active Resolving</span>
    </div>
  </div>
);

const SkeletonFour = () => (
  <div className="flex flex-1 w-full h-full min-h-[6rem] rounded-2xl bg-arena-dark relative overflow-hidden">
     <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,var(--arena-blue)_0%,transparent_70%)]" />
     <div className="p-4 grid grid-cols-5 gap-2 w-full">
        {Array.from({length: 15}).map((_, i) => (
            <div key={i} className={`h-4 rounded-sm ${i % 3 === 0 ? 'bg-arena-blue/40' : 'bg-white/5'}`} />
        ))}
     </div>
  </div>
);
