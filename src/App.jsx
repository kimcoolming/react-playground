import Button from "./lessons/01-props/Button";
import Badge from "./lessons/01-props/Badge";
import Toggle from "./lessons/02-state/Toggle";
import Accordion from "./lessons/02-state/Accordion";
import Tabs from "./lessons/02-state/Tabs";
import { useState } from "react";
import Modal from "./lessons/02-state/Modal";
import FruitList from "./lessons/03-list/FruitList";
import DynamicTabs from "./lessons/03-list/DynamicTabs";
import ProductList from "./lessons/03-list/ProductList";
import FilteredProducts from "./lessons/03-list/FilteredProducts";
import TaskList from "./lessons/03-list/TaskList";
import SearchProducts from "./lessons/03-list/SearchProducts";
import ProductManager from "./lessons/03-list/ProductManager";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);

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
      <h2>01. Props — 뱃지</h2>
      <div className="examples">
        <Badge type="success" size="small">
          정상
        </Badge>
        <Badge>확인 필요</Badge>
        <Badge type="danger" size="large">
          오류 발생
        </Badge>
      </div>
      <h2>02. State — 토글 버튼</h2>
      <Toggle />
      <h2>02. State — 아코디언</h2>
      <div className="faq-list">
        <Accordion question="배송 기간은 얼마나 걸리나요?">
          주문 후 영업일 기준 7~14일 정도 소요됩니다.
        </Accordion>

        <Accordion question="교환 및 반품이 가능한가요?">
          상품 수령 후 7일 이내에 신청할 수 있습니다.
        </Accordion>

        <Accordion question="배송비는 얼마인가요?">상품별 배송비가 다릅니다.</Accordion>
      </div>

      <h2>02. State — 탭 메뉴</h2>
      <Tabs />
      <h2>02. State — 모달 팝업</h2>

      <Button onClick={() => setIsOpen(true)}>모달 열기</Button>

      <Modal isOpen={isOpen} title="삭제 확인" onClose={() => setIsOpen(false)}>
        정말 삭제하시겠습니까?
      </Modal>
      <h2>03. List — 배열과 map()</h2>
      <FruitList />
      <h2>03. List — 데이터 기반 탭 메뉴</h2>
      <DynamicTabs />
      <h2>03. List — 상품 카드 리스트</h2>
      <ProductList />
      <h2>03. List — 카테고리 필터</h2>
      <FilteredProducts />
      <h2>03. List — 업무 상태 필터</h2>
      <TaskList />
      <h2>03. List — 상품 검색</h2>
      <SearchProducts />
      <h2>03. List — 상품 관리</h2>
      <ProductManager />
    </main>
  );
}
