"use client";
import { cn } from "@/lib/utils";
import React, { ReactNode } from "react";

interface AnimatedBgProps extends React.HTMLProps<HTMLDivElement> {
  children: ReactNode;
  showRadialGradient?: boolean;
}

export const AnimatedBg = ({
  className,
  children,
  showRadialGradient = true,
  ...props
}: AnimatedBgProps) => {
  return (
    <main>
      <div
        className={cn(
          "relative flex flex-col  h-[100vh] items-center justify-center bg-arena-dark  transition-bg",
          className
        )}
        {...props}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div
            //   I'm using a mix of modern tailwind classes and custom aurora animation
            className={cn(
              `
            [--white-gradient:linear-gradient(to_bottom,white,white)]
            [--dark-gradient:linear-gradient(to_bottom,var(--arena-dark),var(--arena-dark))]
            [--aurora:repeating-linear-gradient(100deg,var(--arena-blue)_10%,var(--arena-violet)_15%,var(--arena-purple)_20%,var(--arena-cyan)_25%,var(--arena-blue)_30%)]
            [background-image:var(--dark-gradient),var(--aurora)]
            [background-size:300%,_200%]
            [background-position:50%_50%,50%_50%]
            filter blur-[10px] invert-0
            after:content-[""] after:absolute after:inset-0 after:[background-image:var(--dark-gradient),var(--aurora)] 
            after:[background-size:200%,_100%] 
            after:animate-aurora after:[background-attachment:fixed] after:mix-blend-difference
            pointer-events-none
            absolute -inset-[10px] opacity-30`,
              showRadialGradient &&
                `[mask-image:radial-gradient(ellipse_at_100%_0%,black_10%,transparent_70%)]`
            )}
          ></div>
        </div>
        {children}
      </div>
    </main>
  );
};
