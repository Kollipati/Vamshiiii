"use client";

import React from 'react';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

const certifications = [
  {
    name: 'Google Cloud Certified - Professional Data Engineer',
    logo: 'https://placehold.co/400x300.png',
    aiHint: 'certificate award',
  },
  {
    name: 'Snowflake SnowPro Core Certification',
    logo: 'https://placehold.co/400x300.png',
    aiHint: 'certificate award',
  },
  {
    name: 'Certified Kubernetes Administrator (CKA)',
    logo: 'https://placehold.co/400x300.png',
    aiHint: 'certificate award',
  },
];

export function CertificationsSection({ className }: { className?: string }) {
  return (
    <section id="certifications" className={cn("w-full py-20 px-4 bg-background", className)}>
      <div className="container mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12">Certifications</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <Dialog key={index}>
              <DialogTrigger asChild>
                <Card className="overflow-hidden group cursor-pointer text-center transition-all duration-300 hover:shadow-primary/20 hover:-translate-y-2 hover:shadow-xl scroll-reveal" style={{animationDelay: `${index * 100}ms`}}>
                  <CardHeader className="p-0 overflow-hidden">
                    <Image
                      src={cert.logo}
                      alt={`${cert.name} logo`}
                      width={400}
                      height={300}
                      data-ai-hint={cert.aiHint}
                      className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                  </CardHeader>
                  <CardContent className="p-6">
                    <CardTitle className="text-lg">{cert.name}</CardTitle>
                  </CardContent>
                </Card>
              </DialogTrigger>
              <DialogContent className="max-w-4xl p-0">
                <Image src={cert.logo} alt={cert.name} width={1200} height={900} data-ai-hint={cert.aiHint} className="w-full h-auto rounded-lg" />
              </DialogContent>
            </Dialog>
          ))}
        </div>
      </div>
    </section>
  );
}
