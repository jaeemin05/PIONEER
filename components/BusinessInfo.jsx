// 푸터 하단 사업자 정보 — 홈 푸터와 이벤트 푸터가 같이 씀 (스마트스토어 판매자 정보 기준)
const BIZ = [
  ['상호', '파이어니어(PIONEER)'],
  ['대표자', '전00'],
  ['사업자등록번호', '683-09-03033'],
  ['주소', '(08649) 서울특별시 금천구 독산로6길 11, 1층'],
];

export default function BusinessInfo({ className = '' }) {
  return (
    <dl className={`biz-info ${className}`}>
      {BIZ.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
