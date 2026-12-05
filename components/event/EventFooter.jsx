import BusinessInfo from "../BusinessInfo";

export default function EventFooter() {
  return (
    <footer id="event-footer">
      <a href="/" className="event-footer-logo">PIONEER</a>
      <div className="event-footer-tag">Go. Lightly.</div>
      <div className="event-footer-links">
        <a href="/">홈으로</a>
        <a href="/#shop">The PLANET 보기</a>
        <a href="#">Instagram</a>
      </div>
      <BusinessInfo className="biz-info-center" />
    </footer>
  );
}
