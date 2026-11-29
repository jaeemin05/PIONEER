'use client';

import { useFadeIn } from '@/hooks/useFadeIn';
import { useSessionModal } from './SessionModalContext';

export default function Destination() {
  const fadeRef = useFadeIn();
  const { open } = useSessionModal();

  return (
    <section id="destination">
      <div className="destination-inner fade-in" ref={fadeRef}>
        <h2 className="destination-title">
          어디로 가고 싶은지,
          <br />
          <span>사실 알고 있습니다.</span>
        </h2>
        <p className="destination-sub">아직 말로 꺼낸 적이 없을 뿐입니다.</p>
        <a
          href="#"
          className="h-btn"
          onClick={(e) => { e.preventDefault(); open(); }}
        >
          나의 PLANET 만들기 <span className="h-arrow">→</span>
        </a>
      </div>
    </section>
  );
}
