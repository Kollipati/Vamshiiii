"use client";

import { useEffect, useRef } from 'react';

type ObserverCallback = (entry: IntersectionObserverEntry) => void;

export function useScrollReveal(
  selector: string,
  callback?: ObserverCallback,
  options: IntersectionObserverInit = { threshold: 0.1, rootMargin: "0px" }
) {
  const observer = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const internalCallback: IntersectionObserverCallback = (entries) => {
      entries.forEach((entry) => {
        if (callback) {
          callback(entry);
        } else if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
        }
      });
    };

    observer.current = new IntersectionObserver(internalCallback, options);

    const elements = document.querySelectorAll(selector);
    elements.forEach((el) => {
      if(observer.current) {
        observer.current.observe(el);
      }
    });

    return () => {
      if (observer.current) {
        observer.current.disconnect();
      }
    };
  }, [selector, options, callback]);
}
