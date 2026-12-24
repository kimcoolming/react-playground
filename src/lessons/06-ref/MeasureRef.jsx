import { useRef, useState, useEffect } from "react";

export default function MeasureRef() {
  const boxRef = useRef(null);

  const [width, setWidth] = useState(0);
  const [height, setHeight] = useState(0);

  const handleMeasure = () => {
    setWidth(boxRef.current.offsetWidth);
    setHeight(boxRef.current.offsetHeight);
  };
  useEffect(() => {
    handleMeasure();
  }, []);

  return (
    <div>
      <h2>DOM 크기 측정</h2>

      <div ref={boxRef} className="measure-box">
        측정 대상 영역
      </div>

      <button className="btn btn--primary" onClick={handleMeasure}>
        크기 측정
      </button>

      <div className="measure-result">
        <p>가로: {width}px</p>
        <p>세로: {height}px</p>
      </div>
    </div>
  );
}
