import { useRef, useEffect } from "react";

export default function BasicRef() {
  const nameRef = useRef(null);
  const emailRef = useRef(null);

  const handleNameFocus = () => {
    nameRef.current.focus();
  };

  const handleEmailFocus = () => {
    emailRef.current.focus();
  };
  const handleReset = () => {
    nameRef.current.value = "";
    emailRef.current.value = "";
    nameRef.current.focus();
  };
  useEffect(() => {
    nameRef.current.focus();
  }, []);

  return (
    <div>
      <h2>입력창 포커스 제어</h2>

      <div className="storage-actions">
        <input ref={nameRef} type="text" placeholder="이름을 입력하세요" />
        <input ref={emailRef} type="email" placeholder="이메일을 입력하세요" />
        <button className="btn btn--primary" onClick={handleNameFocus}>
          이름 포커스
        </button>
        <button className="btn btn--primary" onClick={handleEmailFocus}>
          이메일 포커스
        </button>
        <button className="btn" onClick={handleReset}>
          초기화
        </button>
      </div>
    </div>
  );
}
