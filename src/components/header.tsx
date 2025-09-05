
"use client";

import React, { useState, useEffect } from 'react';
import { ThemeToggle } from '@/components/theme-toggle';
import { Button } from '@/components/ui/button';
import { Menu, X, ArrowUp } from 'lucide-react';
import { Sheet, SheetContent, SheetTrigger, SheetClose } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#contact', label: 'Contact' },
];

const ScrollToTopProgress = () => {
    const [progress, setProgress] = useState(0);
    const [showScrollTop, setShowScrollTop] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrollPosition = window.scrollY;
            setProgress(scrollPosition / totalHeight);
            setShowScrollTop(scrollPosition > 300);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const size = 48;
    const strokeWidth = 4;
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference * (1 - progress);

    return (
        <a href="#home" aria-label="Scroll to top" className={cn(
            'fixed bottom-8 right-8 z-50 transition-all duration-300 ease-in-out',
            showScrollTop ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
            )}>
            <div className="relative group">
                <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90">
                    <circle
                        cx={size/2}
                        cy={size/2}
                        r={radius}
                        strokeWidth={strokeWidth}
                        className="stroke-border/30"
                        fill="none"
                    />
                    <circle
                        cx={size/2}
                        cy={size/2}
                        r={radius}
                        strokeWidth={strokeWidth}
                        className="stroke-primary transition-all duration-300 ease-linear"
                        fill="none"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm rounded-full m-[3px]">
                     <ArrowUp className="h-5 w-5 text-primary" />
                </div>
            </div>
        </a>
    )
}

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const NavContent = ({ inSheet }: { inSheet?: boolean }) => (
    <>
      {navLinks.map((link) => {
        const Comp = inSheet ? SheetClose : 'a';
        return (
          <Button key={link.href} asChild variant="ghost">
            <Comp href={link.href} onClick={() => inSheet && setIsOpen(false)}>{link.label}</Comp>
          </Button>
        )
      })}
      <ThemeToggle />
    </>
  );

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-transparent"
      >
        <div className="container mx-auto flex h-20 items-center justify-between px-4">
          <a href="#home" className="flex items-center gap-2">
            <span className="text-2xl font-bold text-black dark:text-white">Vamshi</span>
          </a>
          <nav className="hidden md:flex items-center gap-1">
            <NavContent />
          </nav>
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  {isOpen ? <X/> : <Menu />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <nav className="flex flex-col items-center justify-center h-full gap-6">
                  <NavContent inSheet />
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
      <ScrollToTopProgress />
    </>
  );
}
