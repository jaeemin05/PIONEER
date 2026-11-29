"use client";

import { useState } from "react";
import { useFadeIn } from "@/hooks/useFadeIn";

export default function PlaqueReveal() {
  const fadeRef = useFadeIn();
  const [revealed, setRevealed] = useState(false);

  return (
    <section id="plaque-reveal" className="section">
      <div className="section-inner plaque-reveal-grid">
        <div className="plaque-stage">
          {/* 케이스 뒤 궤도선 + 실제 케이스에 새겨진 좌표 표기 */}
          <svg viewBox="0 0 500 620" aria-hidden="true">
            <ellipse cx="250" cy="310" rx="235" ry="96" transform="rotate(-14 250 310)" />
            <ellipse cx="250" cy="310" rx="180" ry="250" strokeDasharray="2 6" />
            <text x="8" y="40">RA 06H 39M 55S</text>
            <text x="330" y="600">DEC +23° 33′</text>
          </svg>
          <img
            src="/plaque-reveal/origin-plaque.webp"
            alt="The PLANET — 파이오니어 오리진 라인 폰케이스"
          />
        </div>

        <div className="plaque-reveal-text fade-in" ref={fadeRef}>
          <div className="section-label">We Made</div>
          <h2 className="h-h2">
            당신이 누구인지를 담은 행성,{" "}
            <span className="accent-grad-text">PLANET</span>
          </h2>
          <p className="plaque-quote">‘사람에게도 각자의 좌표가 있다면 어떨까?’</p>
          <p className="plaque-body">
            파이어니어 탐사선을 타고 당신만의 좌표를 찾아 떠납니다.{" "}
            <button
              type="button"
              className={`blur-reveal${revealed ? " revealed" : ""}`}
              onClick={() => setRevealed(true)}
              aria-label={revealed ? undefined : "클릭해서 문구 보기"}
            >
              그 행성에는 무엇이 있을까요?
            </button>{" "}
            PIONEER는 그 행성을 세상에 하나뿐인 케이스로 만듭니다.
          </p>
          <a href="#shop" className="h-btn ghost">
            The PLANET 보기 <span className="h-arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
