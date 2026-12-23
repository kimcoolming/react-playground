import { useState, useEffect } from "react";

export default function BasicEffect() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  return (
    <div>
      <h2>현재 숫자: {count}</h2>

      <button className="btn btn--primary" onClick={() => setCount(count + 1)}>
        증가
      </button>
    </div>
  );
}
