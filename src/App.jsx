import Button from "./lessons/01-props/Button";
import Badge from "./lessons/01-props/Badge";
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
        <Button variant="primary">등록</Button>
        <Button variant="danger">회원 탈퇴</Button>
        <Button variant="primary" disabled>
          처리 중
        </Button>
      </div>

      <div className="examples">   
        <Badge type="success" size="small">정상</Badge>
        <Badge>확인 필요</Badge>
        <Badge type="danger" size="large">오류 발생</Badge>
      </div>
    </main>
  );
}
