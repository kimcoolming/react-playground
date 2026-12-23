import { useState } from "react";

export default function SelectForm() {
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const isValid = category !== "" && message.trim() !== "";

  function handleSubmit(e) {
    e.preventDefault();
    alert("문의가 접수됐어요.");
  }

  return (
    <form className="select-form" onSubmit={handleSubmit}>
      <label htmlFor="category">문의 유형</label>
      <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="">선택하세요</option>
        <option value="product">상품 문의</option>
        <option value="delivery">배송 문의</option>
        <option value="etc">기타 문의</option>
      </select>

      <label htmlFor="message">문의 내용</label>
      <textarea
        id="message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        maxLength={100}
      />
      <button type="submit" disabled={!isValid} className="btn btn--primary">
        문의 보내기
      </button>
    </form>
  );
}
