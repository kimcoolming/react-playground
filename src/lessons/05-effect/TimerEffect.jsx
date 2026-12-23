import { useState, useEffect } from "react";

export default function TimerEffect() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(true);

  useEffect(() => {
    if (!isRunning) return;

    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="timer-effect">
      <h2>경과 시간: {seconds}초</h2>
      <p>{isRunning ? "실행 중입니다." : "일시정지 상태입니다."}</p>

      <div className="timer-actions">
        <button className="btn btn--secondary" onClick={() => setIsRunning((prev) => !prev)}>
          {isRunning ? "일시정지" : "시작"}
        </button>

        <button className="btn btn--primary" onClick={() => setSeconds(0)}>
          초기화
        </button>
      </div>
    </div>
  );
}
