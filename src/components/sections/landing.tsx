
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

const StickyNote = ({ children, className, animationClass }: { children: React.ReactNode; className?: string; animationClass: string; }) => {
  return (
    <Card className={`w-48 h-32 flex items-center justify-center p-4 shadow-2xl rounded-lg ${className} ${animationClass} opacity-0`}>
      <CardContent className="p-0 text-center">
        {children}
      </CardContent>
    </Card>
  );
};


export function LandingSection() {
  return (
    <section id="home" className="relative h-screen w-full flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 z-[-2] bg-background" />
        <div className="absolute inset-0 z-[-1] bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
        
        <div className="z-10 flex flex-col items-center gap-8 p-4">
            <div 
                className="group animate-fade-in-down opacity-0"
                style={{ animationDelay: '0.5s' }}
            >
                <h1 
                    className="font-bold text-6xl md:text-8xl tracking-tight"
                >
                    Hi, I’m Vamshi
                </h1>
            </div>
          <div className="flex flex-wrap items-center justify-center gap-4 md:gap-8 mt-4">
            <StickyNote 
              className="bg-yellow-100 dark:bg-yellow-900/50 text-yellow-800 dark:text-yellow-200 -rotate-6"
              animationClass="animate-slide-in-left"
            >
              <span className="text-5xl animate-wave-hand">👋</span>
            </StickyNote>
            <StickyNote 
              className="bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 rotate-6"
              animationClass="animate-slide-in-right"
            >
              <p className="font-bold text-xl flex items-center gap-2">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 dark:bg-green-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 dark:bg-green-500"></span>
                </span>
                Open to Work
              </p>
            </StickyNote>
          </div>
        </div>
        
        <a href="#about" className="absolute bottom-10 animate-fade-in-down opacity-0" style={{ animationDelay: '2.5s'}}>
          <Button variant="ghost" size="lg" className="group flex flex-col items-center h-auto text-muted-foreground">
            <span className="animate-bounce">↓</span>
            Scroll down
          </Button>
        </a>
    </section>
  );
}
