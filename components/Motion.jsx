'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches || !('IntersectionObserver' in window)) return;
    const elements = document.querySelectorAll('[data-reveal]');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('revealed'); observer.unobserve(entry.target); }
      });
    }, { threshold: 0.08 });
    elements.forEach((el) => { el.classList.add('reveal-ready'); observer.observe(el); });
    const reset = () => { if (preference.matches) { observer.disconnect(); elements.forEach((el) => el.classList.add('revealed')); } };
    preference.addEventListener('change', reset);
    return () => { observer.disconnect(); preference.removeEventListener('change', reset); };
  }, [pathname]);
  return null;
}
