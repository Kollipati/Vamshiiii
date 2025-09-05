import React from 'react';
import { cn } from '@/lib/utils';
import Image from 'next/image';

export function AboutSection({ className }: { className?: string }) {
  return (
    <section id="about" className={cn("w-full py-20 px-4 bg-background overflow-hidden", className)}>
      <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div className="relative flex justify-center items-center">
            <div className="absolute inset-0 bg-primary/10 rounded-full blur-3xl animate-pulse-slow" />
            <Image
                src="/profile.jpg"
                alt="Vamshi"
                width={500}
                height={500}
                className="rounded-full w-64 h-64 md:w-80 md:h-80 object-cover relative z-10 shadow-lg animate-pulse-slow"
            />
        </div>
        <div className="text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>About Me</h2>
          <p className="text-lg text-muted-foreground leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            I am a passionate Data Engineer with a knack for transforming complex datasets into actionable insights. With expertise in building scalable data pipelines, optimizing database performance, and implementing robust ETL processes, I thrive on solving challenging data problems. My goal is to leverage data to drive innovation and create intelligent solutions that make a tangible impact.
          </p>
        </div>
      </div>
    </section>
  );
}
