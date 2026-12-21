import { useState } from "react";

function ChoiceForm() {
  const [gender, setGender] = useState("");
  const [agree, setAgree] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    if (!agree) return;

    setSubmitted(true);
  }

  return (
    <div className="form-section">
      <form className="basic-form" onSubmit={handleSubmit}>
        <fieldset className="choice-group">
          <legend>성별</legend>

          <div className="radio-list">
            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={gender === "male"}
                onChange={(e) => {
                  setGender(e.target.value);
                  setSubmitted(false);
                }}
              />
              남성
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={gender === "female"}
                onChange={(e) => {
                  setGender(e.target.value);
                  setSubmitted(false);
                }}
              />
              여성
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="none"
                checked={gender === "none"}
                onChange={(e) => {
                  setGender(e.target.value);
                  setSubmitted(false);
                }}
              />
              선택 안 함
            </label>
          </div>
        </fieldset>

        <fieldset className="choice-group">
          <legend>약관 동의</legend>

          <div className="checkbox-list">
            <label>
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => {
                  setAgree(e.target.checked);
                  setSubmitted(false);
                }}
              />
              (필수) 이용약관 동의
            </label>

            <label>
              <input
                type="checkbox"
                checked={marketing}
                onChange={(e) => {
                  setMarketing(e.target.checked);
                  setSubmitted(false);
                }}
              />
              (선택) 마케팅 정보 수신 동의
            </label>
          </div>
        </fieldset>

        <button type="submit" className="btn btn--primary" disabled={!agree}>
          등록하기
        </button>
      </form>

      {submitted && (
        <div className="form-result" role="status">
          등록이 완료되었습니다.
        </div>
      )}
    </div>
  );
}

export default ChoiceForm;
