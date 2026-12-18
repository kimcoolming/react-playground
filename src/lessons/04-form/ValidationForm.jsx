import { useState } from "react";

function ValidationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitted, setSubmitted] = useState(null);

  // 유효성 검사
  const isNameValid = name.trim().length >= 3;
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isPhoneValid = /^010-\d{4}-\d{4}$/.test(phone);

  const isValid = isNameValid && isEmailValid && isPhoneValid;

  // 에러 메시지 표시 조건
  const nameError = name !== "" && !isNameValid;
  const emailError = email !== "" && !isEmailValid;
  const phoneError = phone !== "" && !isPhoneValid;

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
      <form className="basic-form" onSubmit={handleSubmit} noValidate>
        {/* 이름 */}
        <div className="form-group">
          <label htmlFor="validation-name">이름</label>
          <input
            id="validation-name"
            type="text"
            className={nameError ? "error" : ""}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="이름을 입력하세요"
            aria-invalid={nameError}
            aria-describedby={nameError ? "name-error" : undefined}
            required
          />
          {nameError && (
            <p id="name-error" className="error-message">
              이름을 3글자 이상 입력해 주세요.
            </p>
          )}
        </div>

        {/* 이메일 */}
        <div className="form-group">
          <label htmlFor="validation-email">이메일</label>
          <input
            id="validation-email"
            type="email"
            className={emailError ? "error" : ""}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="example@email.com"
            aria-invalid={emailError}
            aria-describedby={emailError ? "email-error" : undefined}
            required
          />
          {emailError && (
            <p id="email-error" className="error-message">
              올바른 이메일 형식을 입력해 주세요.
            </p>
          )}
        </div>

        {/* 전화번호 */}
        <div className="form-group">
          <label htmlFor="validation-phone">전화번호</label>
          <input
            id="validation-phone"
            type="tel"
            className={phoneError ? "error" : ""}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="010-0000-0000"
            aria-invalid={phoneError}
            aria-describedby={phoneError ? "phone-error" : undefined}
            required
          />
          {phoneError && (
            <p id="phone-error" className="error-message">
              010-0000-0000 형식으로 입력해 주세요.
            </p>
          )}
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

export default ValidationForm;
