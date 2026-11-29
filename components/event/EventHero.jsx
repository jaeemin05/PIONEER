"use client";

import { useFadeIn } from "@/hooks/useFadeIn";
import { useEventApply } from "./EventApplyContext";

export default function EventHero() {
  const fadeRef = useFadeIn();
  const { open, copy } = useEventApply();

  return (
    <section id="event-hero">
      {/* 홈 히어로와 같은 '행성 지평선' — 프로모 카드 뒤로 테두리 빛이 지나감 */}
      <svg className="event-hero-orbits" viewBox="0 0 480 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <ellipse cx="240" cy="980" rx="330" ry="560" />
        <ellipse cx="240" cy="980" rx="420" ry="660" />
        <circle cx="52" cy="560" r="2.5" />
        <circle cx="430" cy="470" r="2" />
      </svg>
      <div className="event-hero-planet" aria-hidden="true" />
      <a href="/" className="event-logo">
        PIONEER
      </a>
      <div className="event-tag">Origin Session Preview</div>
      <h1 className="event-h1">
        나만의 <span className="accent-grad-text">행성</span>을
        <br />단 하나뿐인 PLANET으로
      </h1>
      <p className="event-sub">
        당신의 이야기와 취향을 발견하고
        <br />
        세상에 하나뿐인 PLANET으로 옮겨 담습니다.
      </p>

      <div className="event-promo-card event-coord-frame fade-in" ref={fadeRef}>
        {copy.headline && <div className="event-promo-headline">{copy.headline}</div>}
        <div className="event-promo-title">{copy.title}</div>
        <div className="event-promo-eligibility">{copy.eligibility}</div>
        <div className="event-promo-cond">
          나의 우주를 담은 폰케이스를 디자인해드려요!
          <br />
          선착순 {copy.limit}명 · 커스텀 <span style={{ color: "var(--green)" }}>폰케이스</span> 제작 무료 이벤트
        </div>
        <button type="button" className="btn-filled event-cta" onClick={open}>
          지금 참여하기 →
        </button>
      </div>
    </section>
  );
}
