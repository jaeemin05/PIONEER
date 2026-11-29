'use client';
// 자매용 폰케이스를 두 개씩 짝지어 보여주는 홈 섹션 (쌍성 = BINARY)

import { useFadeIn } from '@/hooks/useFadeIn';

// 세트 구성·이름은 사진만 보고 잡은 임시값 — 확정되면 여기만 고치면 됨
const PAIRS = [
  { set: 'Set A', name: 'MOON', desc: '민트와 보라를 서로 뒤집은 한 쌍', imgs: ['/shop/sister/sister-02.webp', '/shop/sister/sister-05.webp'] },
  { set: 'Set B', name: 'Heart Planet', desc: 'Little moon, big dreams', imgs: ['/shop/sister/sister-03.webp', '/shop/sister/sister-06.webp'] },
  { set: 'Set C', name: 'Pink Moon', desc: '같은 달을 두 가지 결로', imgs: ['/shop/sister/sister-07.webp', '/shop/sister/sister-08.webp'] },
  { set: 'Set D', name: 'Twilight', desc: '해 질 녘 라벤더 하늘', imgs: ['/shop/sister/sister-01.webp', '/shop/sister/sister-04.webp'] },
  { set: 'Set E', name: 'Deep Sky', desc: '짙은 파랑 밤하늘', imgs: ['/shop/sister/sister-09.webp'] },
];

export default function Binary() {
  const fadeRef = useFadeIn();

  return (
    <section id="binary" className="section">
      <div className="section-inner">
        <div className="section-label">Binary · 자매 세트</div>
        <h2 className="binary-h2">
          서로를 도는
          <br />
          두 개의 행성
        </h2>
        <p className="binary-lede">쌍성처럼 짝을 이루는 자매용 케이스. 둘이 하나씩 나눠 가져요.</p>

        <div className="binary-grid fade-in" ref={fadeRef}>
          {PAIRS.map((p) => (
            <article key={p.set} className={`binary-pair${p.imgs.length === 1 ? ' solo' : ''}`}>
              <div className="binary-stage">
                <svg className="binary-orbit" viewBox="0 0 400 200" aria-hidden="true">
                  <ellipse cx="200" cy="100" rx={p.imgs.length === 1 ? 120 : 190} ry={p.imgs.length === 1 ? 44 : 60} />
                </svg>
                {p.imgs.map((src) => (
                  <img key={src} src={src} alt={`${p.name} 자매 폰케이스`} loading="lazy" />
                ))}
              </div>
              <div className="binary-meta">
                <span>{p.set}</span>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
