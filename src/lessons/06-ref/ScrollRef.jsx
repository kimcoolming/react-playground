import { useRef } from "react";

export default function ScrollRef() {
  const section1Ref = useRef(null);
  const section2Ref = useRef(null);
  const section3Ref = useRef(null);

  const handleScroll = (ref) => {
    ref.current.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <div>
      <h2>스크롤 이동 제어</h2>

      <div className="scroll-actions">
        <button className="btn btn--primary" onClick={() => handleScroll(section1Ref)}>
          Section 1
        </button>
        <button className="btn btn--primary" onClick={() => handleScroll(section2Ref)}>
          Section 2
        </button>
        <button className="btn btn--primary" onClick={() => handleScroll(section3Ref)}>
          Section 3
        </button>
      </div>

      <div className="scroll-container">
        <section ref={section1Ref} className="scroll-section">
          <h3>Section 1</h3>
          <p>첫 번째 콘텐츠 영역입니다.</p>
        </section>

        <section ref={section2Ref} className="scroll-section">
          <h3>Section 2</h3>
          <p>두 번째 콘텐츠 영역입니다.</p>
        </section>
        <section ref={section3Ref} className="scroll-section">
          <h3>Section 3</h3>
          <p>세 번째 콘텐츠 영역입니다.</p>
        </section>
      </div>
      <div className="scroll-actions scroll-actions--bottom">
        <button className="btn btn--primary" onClick={() => handleScroll(section1Ref)}>
          ↑ 맨 위로 이동
        </button>
      </div>
    </div>
  );
}
