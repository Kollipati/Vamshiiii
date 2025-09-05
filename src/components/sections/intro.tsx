import React from 'react';
import { Card, CardContent } from '@/components/ui/card';

const StickyNote = ({ children, className, rotation }: { children: React.ReactNode; className?: string; rotation: string }) => {
  return (
    <Card className={`w-48 h-48 flex items-center justify-center p-4 animate-float shadow-2xl ${className} ${rotation}`}>
      <CardContent className="p-0 text-center">
        {children}
      </CardContent>
    </Card>
  );
};

export function IntroSection() {
  return (
    <section id="intro" className="w-full min-h-screen flex items-center justify-center py-20 px-4">
      <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-16">
        <div className="text-center md:text-left">
          <h2 className="font-headline text-6xl md:text-8xl font-black tracking-tight">
            Hi, I’m Vamshi
          </h2>
        </div>
        <div className="relative flex items-center justify-center gap-4 md:gap-8">
          <StickyNote className="bg-yellow-200 text-yellow-800" rotation="-rotate-12">
            <span className="text-6xl">👋</span>
            <p className="font-bold text-2xl mt-2">Hi!</p>
          </StickyNote>
          <StickyNote className="bg-green-200 text-green-800" rotation="rotate-6">
            <p className="font-bold text-2xl">Open to Work</p>
          </StickyNote>
        </div>
      </div>
    </section>
  );
}
