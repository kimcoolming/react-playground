import { useState } from "react";

import Sidebar from "./components/Sidebar";

import Badge from "./lessons/01-props/Badge";
import Button from "./lessons/01-props/Button";

import Accordion from "./lessons/02-state/Accordion";
import Modal from "./lessons/02-state/Modal";
import Tabs from "./lessons/02-state/Tabs";
import Toggle from "./lessons/02-state/Toggle";

import DynamicTabs from "./lessons/03-list/DynamicTabs";
import FilteredProducts from "./lessons/03-list/FilteredProducts";
import FruitList from "./lessons/03-list/FruitList";
import ProductList from "./lessons/03-list/ProductList";
import ProductManager from "./lessons/03-list/ProductManager";
import SearchProducts from "./lessons/03-list/SearchProducts";
import TaskList from "./lessons/03-list/TaskList";

import BasicForm from "./lessons/04-form/BasicForm";
import ChoiceForm from "./lessons/04-form/ChoiceForm";
import ValidationForm from "./lessons/04-form/ValidationForm";
import SelectForm from "./lessons/04-form/SelectForm";

import BasicEffect from "./lessons/05-effect/BasicEffect";
import TimerEffect from "./lessons/05-effect/TimerEffect";
import LocalStorageEffect from "./lessons/05-effect/LocalStorageEffect";
import FetchEffect from "./lessons/05-effect/FetchEffect";

import BasicRef from "./lessons/06-ref/BasicRef";
import ScrollRef from "./lessons/06-ref/ScrollRef";
import MeasureRef from "./lessons/06-ref/MeasureRef";
import PreviousRef from "./lessons/06-ref/PreviousRef";

import BasicContext from "./lessons/07-context/BasicContext";
import ThemeContextLesson from "./lessons/07-context/ThemeContext";
import PersistentTheme from "./lessons/07-context/PersistentTheme";

// 공통 버튼 실습
function ButtonDemo() {
  return (
    <div className="examples">
      <Button variant="primary">저장</Button>
      <Button variant="secondary">취소</Button>
      <Button variant="danger">삭제</Button>
      <Button disabled>승인 대기</Button>
      <Button variant="primary">등록</Button>
      <Button variant="danger">회원 탈퇴</Button>
      <Button disabled>처리 중</Button>
    </div>
  );
}

// 뱃지 실습
function BadgeDemo() {
  return (
    <div className="examples">
      <Badge type="success" size="small">
        정상
      </Badge>
      <Badge>확인 필요</Badge>
      <Badge type="danger" size="large">
        오류 발생
      </Badge>
    </div>
  );
}

// 아코디언 실습
function AccordionDemo() {
  return (
    <div className="faq-list">
      <Accordion question="배송 기간은 얼마나 걸리나요?">
        주문 후 영업일 기준 7~14일 정도 소요됩니다.
      </Accordion>

      <Accordion question="교환 및 반품이 가능한가요?">
        상품 수령 후 7일 이내에 신청할 수 있습니다.
      </Accordion>

      <Accordion question="배송비는 얼마인가요?">상품별 배송비가 다릅니다.</Accordion>
    </div>
  );
}

// 모달 실습
function ModalDemo() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setIsOpen(true)}>모달 열기</Button>

      <Modal isOpen={isOpen} title="삭제 확인" onClose={() => setIsOpen(false)}>
        정말 삭제하시겠습니까?
      </Modal>
    </>
  );
}

// 실습 메뉴 데이터
const groups = [
  {
    title: "01. Props",
    items: [
      { id: "button", label: "공통 버튼", component: ButtonDemo },
      { id: "badge", label: "뱃지", component: BadgeDemo },
    ],
  },
  {
    title: "02. State",
    items: [
      { id: "toggle", label: "토글 버튼", component: Toggle },
      { id: "accordion", label: "아코디언", component: AccordionDemo },
      { id: "tabs", label: "탭 메뉴", component: Tabs },
      { id: "modal", label: "모달 팝업", component: ModalDemo },
    ],
  },
  {
    title: "03. List",
    items: [
      { id: "fruit-list", label: "배열과 map()", component: FruitList },
      { id: "dynamic-tabs", label: "데이터 기반 탭", component: DynamicTabs },
      { id: "product-list", label: "상품 카드 리스트", component: ProductList },
      { id: "filtered-products", label: "카테고리 필터", component: FilteredProducts },
      { id: "task-list", label: "업무 상태 필터", component: TaskList },
      { id: "search-products", label: "상품 검색", component: SearchProducts },
      { id: "product-manager", label: "상품 관리", component: ProductManager },
    ],
  },
  {
    title: "04. Form",
    items: [
      { id: "basic-form", label: "기본 입력 폼", component: BasicForm },
      { id: "validation-form", label: "유효성 검사", component: ValidationForm },
      { id: "choice-form", label: "체크박스와 라디오", component: ChoiceForm },
      { id: "select-form", label: "셀렉트와 텍스트 영역", component: SelectForm },
    ],
  },
  {
    title: "05. Effect",
    items: [
      {
        id: "basic-effect",
        label: "useEffect 기초",
        component: BasicEffect,
      },
      {
        id: "timer-effect",
        label: "타이머와 Cleanup",
        component: TimerEffect,
      },
      {
        id: "local-storage-effect",
        label: "localStorage",
        component: LocalStorageEffect,
      },
      {
        id: "fetch-effect",
        label: "API 데이터 불러오기",
        component: FetchEffect,
      },
    ],
  },
  {
    title: "06. Ref",
    items: [
      {
        id: "basic-ref",
        label: "useRef 기초",
        component: BasicRef,
      },
      {
        id: "scroll-ref",
        label: "스크롤 이동 제어",
        component: ScrollRef,
      },
      {
        id: "measure-ref",
        label: "DOM 크기 측정",
        component: MeasureRef,
      },
      {
        id: "previous-ref",
        label: "이전 값 저장",
        component: PreviousRef,
      },
    ],
  },
  {
    title: "07. Context",
    items: [
      {
        id: "basic-context",
        label: "useContext 기초",
        component: BasicContext,
      },
      {
        id: "theme-context",
        label: "다크모드 전환",
        component: ThemeContextLesson,
      },
      {
        id: "persistent-theme",
        label: "테마 설정 유지",
        component: PersistentTheme,
      },
    ],
  },
];

export default function App() {
  const [active, setActive] = useState(groups.at(-1).items.at(-1).id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const currentGroup =
    groups.find((group) => group.items.some((item) => item.id === active)) || groups[0];

  const currentLesson =
    currentGroup.items.find((item) => item.id === active) || currentGroup.items[0];

  const ActiveComponent = currentLesson.component;

  return (
    <div className="playground">
      <header className="playground-header">
        <button
          type="button"
          className="sidebar-toggle"
          onClick={() => setIsSidebarOpen((prev) => !prev)}
          aria-expanded={isSidebarOpen}
          aria-label={isSidebarOpen ? "메뉴 접기" : "메뉴 펼치기"}
        >
          ☰
        </button>
        <h1>React Playground</h1>
        <span>Coolming · React Study</span>
      </header>

      <div className={`playground-layout ${isSidebarOpen ? "" : "is-collapsed"}`}>
        <Sidebar groups={groups} active={active} onSelect={setActive} />

        <main className="playground-main">
          <div className="lesson-heading">
            <span>{currentGroup.title}</span>
            <h2>{currentLesson.label}</h2>
          </div>

          <div className="lesson-content">
            <ActiveComponent key={active} />
          </div>
        </main>
      </div>
    </div>
  );
}
