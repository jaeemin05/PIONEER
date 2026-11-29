'use client';
// 자매용 폰케이스를 두 개씩 짝지어 보여주는 홈 섹션 (쌍성 = BINARY)

import { useFadeIn } from '@/hooks/useFadeIn';

// 짝 구성은 사진만 보고 잡은 임시값 — 확정되면 여기만 고치면 됨 (이름은 표시하지 않음)
const PAIRS = [
  { imgs: ['/shop/sister/sister-02.webp', '/shop/sister/sister-05.webp'] },
  { imgs: ['/shop/sister/sister-03.webp', '/shop/sister/sister-06.webp'] },
  { imgs: ['/shop/sister/sister-07.webp', '/shop/sister/sister-08.webp'] },
  { imgs: ['/shop/sister/sister-01.webp', '/shop/sister/sister-04.webp'] },
  { imgs: ['/shop/sister/sister-09.webp'] },
];

export default function Binary() {
  const fadeRef = useFadeIn();

  return (
    <section id="binary" className="section">
      <div className="section-inner">
        <div className="section-label">Binary · 자매 세트</div>
        <h2 className="h-h2">
          서로를 도는
          <br />
          두 개의 행성
        </h2>
        <p className="binary-lede">쌍성처럼 짝을 이루는 자매용 케이스. 둘이 하나씩 나눠 가져요.</p>

        <div className="binary-grid fade-in" ref={fadeRef}>
          {PAIRS.map((p) => (
            <article key={p.imgs[0]} className={`binary-pair${p.imgs.length === 1 ? ' solo' : ''}`}>
              <div className="binary-stage">
                <svg className="binary-orbit" viewBox="0 0 400 200" aria-hidden="true">
                  <ellipse cx="200" cy="100" rx={p.imgs.length === 1 ? 120 : 190} ry={p.imgs.length === 1 ? 44 : 60} />
                </svg>
                {p.imgs.map((src) => (
                  <img key={src} src={src} alt="자매 폰케이스" loading="lazy" />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
