'use client';

import { useSessionModal } from './SessionModalContext';
import BusinessInfo from './BusinessInfo';

export default function Footer() {
  const { open } = useSessionModal();

  return (
    <footer id="site-footer">
      <div className="footer-row">
        <div>
          <div className="footer-logo">PIONEER</div>
          <div className="footer-tagline">Go. Lightly.</div>
        </div>
        <nav className="footer-links" aria-label="푸터 메뉴">
          <a href="#narrative">Story</a>
          <a href="#shop">The PLANET</a>
          <a href="#binary">Binary</a>
          <a href="#" onClick={(e) => { e.preventDefault(); open(); }}>Session</a>
          <a href="#">Instagram</a>
        </nav>
      </div>
      <div className="footer-bottom">
        <BusinessInfo />
        <div>37°N 126°E · PIONEER Station · 2024</div>
      </div>
    </footer>
  );
}
