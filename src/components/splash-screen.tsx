
"use client";

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface SplashScreenProps {
  onAnimationComplete: () => void;
}

export function SplashScreen({ onAnimationComplete }: SplashScreenProps) {
  const [loadingPercent, setLoadingPercent] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingPercent(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setExiting(true);
            // Wait for fade-out animation (500ms) to complete before calling back
            setTimeout(onAnimationComplete, 500); 
          }, 500); // Small delay after 100% before fade-out
          return 100;
        }
        return prev + 1;
      });
    }, 30); // Controls the speed of the loading bar

    return () => clearInterval(interval);
  }, [onAnimationComplete]);

  // Calculate wave properties based on loading percentage
  const waveHeight = loadingPercent;
  const wavePath = `M0,${100 - waveHeight} C150,${80 - waveHeight} 350,${120 - waveHeight} 500,${100 - waveHeight} V100 H0 Z`;

  return (
    <div className={cn(
      "fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#111] text-white transition-opacity duration-500 ease-in-out",
      exiting ? "opacity-0" : "opacity-100"
    )}>
      <div className="relative w-full max-w-md md:max-w-2xl text-center">
        <svg viewBox="0 0 500 100" className="w-full">
          <defs>
            <clipPath id="wave-clip-path">
              <path d={wavePath} className="animate-wave-flow" />
            </clipPath>
          </defs>

          {/* Background Text (Muted) */}
          <text
            x="50%"
            y="50%"
            dy="0.35em"
            textAnchor="middle"
            className="text-7xl md:text-9xl font-black"
            fill="rgba(255, 255, 255, 0.1)"
          >
            VAMSHI
          </text>

          {/* Foreground Text (Filled with Wave) */}
          <text
            x="50%"
            y="50%"
            dy="0.35em"
            textAnchor="middle"
            className="text-7xl md:text-9xl font-black"
            fill="white"
            clipPath="url(#wave-clip-path)"
          >
            VAMSHI
          </text>
        </svg>

        <p className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-lg font-mono text-neutral-400">
          loading... {loadingPercent}%
        </p>
      </div>
    </div>
  );
}
