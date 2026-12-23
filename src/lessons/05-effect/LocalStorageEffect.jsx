import { useState, useEffect } from "react";

export default function LocalStorageEffect() {
  const [name, setName] = useState(() => localStorage.getItem("userName") || "");

  useEffect(() => {
    localStorage.setItem("userName", name);
  }, [name]);

  return (
    <div>
      <h2>사용자 이름 저장</h2>

      <div className="storage-actions">
        <input
          type="text"
          value={name}
          placeholder="이름을 입력하세요"
          onChange={(e) => setName(e.target.value)}
        />

        <button className="btn btn--primary" onClick={() => setName("")} disabled={!name}>
          초기화
        </button>
      </div>

      <p>안녕하세요, {name || "사용자"}님!</p>
    </div>
  );
}
