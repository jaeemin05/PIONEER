'use client';

import { useEffect, useState } from 'react';
import { useSessionModal } from './SessionModalContext';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const { open } = useSessionModal();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="site-header" className={scrolled ? 'scrolled' : ''}>
      <a href="#" className="header-logo">PIONEER</a>
      <nav>
        <a href="#narrative">Story</a>
        <a href="#shop">The PLANET</a>
        <a href="#binary">Binary</a>
        <a
          href="#"
          className="h-btn nav-cta"
          onClick={(e) => { e.preventDefault(); open(); }}
        >
          PLANET 만들기 <span className="h-arrow">→</span>
        </a>
      </nav>
    </header>
  );
}
