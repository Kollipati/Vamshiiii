
import type {Config} from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      colors: {
        background: 'hsl(var(--background))',
        foreground: 'hsl(var(--foreground))',
        card: {
          DEFAULT: 'hsl(var(--card))',
          foreground: 'hsl(var(--card-foreground))',
        },
        popover: {
          DEFAULT: 'hsl(var(--popover))',
          foreground: 'hsl(var(--popover-foreground))',
        },
        primary: {
          DEFAULT: 'hsl(var(--primary))',
          foreground: 'hsl(var(--primary-foreground))',
        },
        secondary: {
          DEFAULT: 'hsl(var(--secondary))',
          foreground: 'hsl(var(--secondary-foreground))',
        },
        muted: {
          DEFAULT: 'hsl(var(--muted))',
          foreground: 'hsl(var(--muted-foreground))',
        },
        accent: {
          DEFAULT: 'hsl(var(--accent))',
          foreground: 'hsl(var(--accent-foreground))',
        },
        destructive: {
          DEFAULT: 'hsl(var(--destructive))',
          foreground: 'hsl(var(--destructive-foreground))',
        },
        border: 'hsl(var(--border))',
        input: 'hsl(var(--input))',
        ring: 'hsl(var(--ring))',
      },
      borderRadius: {
        lg: 'var(--radius)',
        md: 'calc(var(--radius) - 2px)',
        sm: 'calc(var(--radius) - 4px)',
      },
      keyframes: {
        'accordion-down': {
          from: { height: '0' },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: '0' },
        },
        'marquee': {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-100%)' },
        },
        'slide-in-left': {
          '0%': { transform: 'translateX(-100%) rotate(-20deg)', opacity: '0' },
          '100%': { transform: 'translateX(0) rotate(-6deg)', opacity: '1' },
        },
        'slide-in-right': {
          '0%': { transform: 'translateX(100%) rotate(20deg)', opacity: '0' },
          '100%': { transform: 'translateX(0) rotate(6deg)', opacity: '1' },
        },
        'wave-hand': {
          '0%, 60%, 100%': { transform: 'rotate(0deg)' },
          '10%, 30%': { transform: 'rotate(14deg)' },
          '20%': { transform: 'rotate(-8deg)' },
          '40%': { transform: 'rotate(-4deg)' },
          '50%': { transform: 'rotate(10deg)' },
        },
        'fade-in-down': {
          '0%': { opacity: '0', transform: 'translateY(-20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
         'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'fade-out': {
          '0%': { opacity: '1' },
          '100%': { opacity: '0' },
        },
        'fade-in-content': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'float-3d-1': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate3d(1, 1, 0, 0deg)' },
          '25%': { transform: 'translate3d(20px, -30px, 30px) rotate3d(1, 1, 0, 90deg)' },
          '50%': { transform: 'translate3d(-20px, 40px, -20px) rotate3d(1, 1, 0, 180deg)' },
          '75%': { transform: 'translate3d(10px, -10px, 10px) rotate3d(1, 1, 0, 270deg)' },
        },
        'float-3d-2': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate3d(0, 1, 1, 0deg)' },
          '25%': { transform: 'translate3d(-30px, 20px, -40px) rotate3d(0, 1, 1, 90deg)' },
          '50%': { transform: 'translate3d(40px, -20px, 30px) rotate3d(0, 1, 1, 180deg)' },
          '75%': { transform: 'translate3d(-10px, 10px, -10px) rotate3d(0, 1, 1, 270deg)' },
        },
        'float-3d-3': {
          '0%, 100%': { transform: 'translate3d(0, 0, 0) rotate3d(1, 0, 1, 0deg)' },
          '25%': { transform: 'translate3d(30px, 30px, 20px) rotate3d(1, 0, 1, 90deg)' },
          '50%': { transform: 'translate3d(-40px, -30px, -30px) rotate3d(1, 0, 1, 180deg)' },
          '75%': { transform: 'translate3d(20px, 10px, 0px) rotate3d(1, 0, 1, 270deg)' },
        },
        'text-pulse': {
            '0%, 100%': { transform: 'scale(1)', textShadow: '0 0 5px hsl(var(--primary) / 0.5)' },
            '50%': {
              transform: 'scale(1.05)',
              textShadow: '0 0 15px hsl(var(--primary) / 0.8), 0 0 30px hsl(var(--primary) / 0.6)',
            },
        },
        'spin-slow': {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        'wave-flow': {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' },
        }
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
        'marquee': 'marquee 40s linear infinite',
        'slide-in-left': 'slide-in-left 1s cubic-bezier(0.25, 1, 0.5, 1) forwards 1.2s',
        'slide-in-right': 'slide-in-right 1s cubic-bezier(0.25, 1, 0.5, 1) forwards 1.2s',
        'wave-hand': 'wave-hand 2.5s infinite',
        'fade-in-down': 'fade-in-down 0.8s ease-out forwards',
        'fade-in': 'fade-in 0.5s ease-in-out forwards',
        'fade-out': 'fade-out 0.5s ease-in-out forwards',
        'fade-in-content': 'fade-in 1s ease-in',
        'float-3d-1': 'float-3d-1 15s infinite ease-in-out',
        'float-3d-2': 'float-3d-2 15s infinite ease-in-out',
        'float-3d-3': 'float-3d-3 15s infinite ease-in-out',
        'text-pulse': 'text-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin-slow 3s linear infinite',
        'wave-flow': 'wave-flow 4s linear infinite',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
} satisfies Config;
