import Button from "./lessons/01-props/Button";
export default function App() {
  return (
    <main>
      <h1>React Playground</h1>
      <h2>01. Props — 공통 버튼</h2>
      <div className="examples">
        <Button variant="primary">저장</Button>
        <Button variant="secondary">취소</Button>
        <Button variant="danger">삭제</Button>
        <Button disabled>승인 대기</Button>
      </div>
    </main>
  );
}