"use client";

import { Button } from '@/components/ui/button';
import { Mail, Linkedin, Instagram, Ghost } from 'lucide-react';

export function ContactSection() {
  return (
    <section id="contact" className="w-full py-10 px-4 bg-muted/30 mt-20 pb-24">
      <div className="container mx-auto">
        <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
                © {new Date().getFullYear()} Vamshi. All Rights Reserved.
            </p>
          <div className="flex justify-center gap-2">
             <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <a href="mailto:example@example.com" aria-label="Email"><Mail size={24} /></a>
            </Button>
            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <a href="#" aria-label="LinkedIn"><Linkedin size={24} /></a>
            </Button>
            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <a href="#" aria-label="Instagram"><Instagram size={24} /></a>
            </Button>
            <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12 hover:bg-primary/10 hover:text-primary transition-all duration-300">
              <a href="#" aria-label="Snapchat"><Ghost size={24} /></a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
