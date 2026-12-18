import { useState } from "react";

function BasicForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(null);
  const hasName = name.trim() !== "";
  const hasEmail = email.trim() !== "";
  const hasPhone = phone.trim() !== "";

  const isValid = hasName && hasEmail && hasPhone;
  function handleSubmit(e) {
    e.preventDefault();

    if (!isValid) return;

    setSubmitted({ name, email, phone });

    setName("");
    setEmail("");
    setPhone("");
  }

  return (
    <div className="form-section">
      <form className="basic-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="basic-name">이름</label>
          <input
            id="basic-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="basic-email">이메일</label>
          <input
            id="basic-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="이메일을 입력하세요"
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="basic-phone">전화번호</label>
          <input
            id="basic-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-0000-0000"
            required
          />
        </div>

        <button type="submit" className="btn btn--primary" disabled={!isValid}>
          등록하기
        </button>
      </form>

      {submitted && (
        <div className="form-result">
          <strong>등록이 완료되었습니다.</strong>
          <p>이름: {submitted.name}</p>
          <p>이메일: {submitted.email}</p>
          <p>전화번호: {submitted.phone}</p>
        </div>
      )}
    </div>
  );
}

export default BasicForm;
