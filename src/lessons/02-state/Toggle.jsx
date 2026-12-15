import { useState } from "react";

function Toggle() {
  const [isOn, setIsOn] = useState(false);

  return (
    <button
      type="button"
      className={isOn ? "toggle active" : "toggle"}
      onClick={() => setIsOn(!isOn)}
      aria-pressed={isOn}
    >
      <span className="toggle-thumb" />
      <span>{isOn ? "ON" : "OFF"}</span>
    </button>
  );
}

export default Toggle;