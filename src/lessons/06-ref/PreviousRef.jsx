import { useRef, useState, useEffect } from "react";

export default function PreviousRef() {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef(0);

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <h2>이전 값 저장</h2>

      <p>이전 값: {prevCountRef.current}</p>
      <p>현재 값: {count}</p>

      <button className="btn btn--primary" onClick={() => setCount((prev) => prev + 1)}>
        + 증가
      </button>
    </div>
  );
}
