'use client';

import Hero3D from './Hero3D';
import HeroShaderBackground from './HeroShaderBackground';
import { useSessionModal } from './SessionModalContext';

export default function Hero() {
  const { open } = useSessionModal();

  return (
    <section id="hero">
      {/* WebGL(별 파티클 + 텍스처)이 JS/Three.js 초기화를 기다리는 동안
          체감 로딩 지연이 있어서, 같은 사진을 순수 CSS 배경으로 먼저
          깔아 즉시 보이게 함. 브라우저 캐시가 같은 URL이라 중복 다운로드
          없음 — WebGL 레이어가 준비되면 그 위에 자연스럽게 겹쳐짐. */}
      <div className="hero-photo" />
      {/* /event에서 써본 셰이더 그라데이션을 메인 히어로에도 시험 적용 —
          사진 위에 낮은 투명도로 얹어서 은은하게 움직이는 색감만 더함 */}
      <HeroShaderBackground />
      <Hero3D />
      <div className="hero-shade" />

      {/* 레퍼런스의 '행성 지평선' — 아래쪽 큰 원의 테두리 빛 + 궤도선 */}
      <svg className="hero-orbits" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <ellipse cx="720" cy="1180" rx="640" ry="520" />
        <ellipse cx="720" cy="1180" rx="820" ry="660" />
        <ellipse cx="720" cy="1180" rx="1000" ry="800" />
        <circle cx="190" cy="760" r="3" />
        <circle cx="1312" cy="600" r="2.5" />
        <circle cx="1010" cy="402" r="2" />
      </svg>
      <div className="hero-planet" aria-hidden="true" />
      <div className="hero-beam" aria-hidden="true" />
      <div className="hero-flare" aria-hidden="true" />

      <div className="hero-content">
        <div className="hero-eyebrow">Pioneer 10 · 1972 → You</div>
        <h1 className="hero-title">
          행성을 팝니다,
          <br />
          <span className="accent-grad-text">케이스</span>에 담아서.
        </h1>
        <p className="hero-sub">한 번도 출시된 적 없는, 당신만의 디자인으로.</p>
        <div className="hero-actions">
          <a href="#" className="h-btn" onClick={(e) => { e.preventDefault(); open(); }}>
            나의 PLANET 만들기 <span className="h-arrow">→</span>
          </a>
          <a href="#shop" className="h-btn ghost">The PLANET 보기</a>
        </div>
      </div>

      <div className="hero-foot">
        <span>37°N 126°E · PIONEER Station</span>
        <span>Go. Lightly.</span>
      </div>
    </section>
  );
}
