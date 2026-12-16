import { useState } from "react";

function TaskList() {
  const [status, setStatus] = useState("전체");

  const statuses = ["전체", "대기", "진행중", "완료"];

  const tasks = [
    { id: 1, title: "메인 페이지 퍼블리싱", status: "완료" },
    { id: 2, title: "공통 버튼 컴포넌트 제작", status: "진행중" },
    { id: 3, title: "모바일 레이아웃 수정", status: "대기" },
    { id: 4, title: "모달 팝업 구현", status: "완료" },
    { id: 5, title: "접근성 검토", status: "진행중" },
  ];

  // ① 업무 필터링
  const filteredTasks =
    status === "전체"
      ? tasks
      : tasks.filter((task) =>task.status === status);

  return (
    <div className="task-section">

      {/* ② 상태 버튼 생성 */}
      <div className="category-list">
        {statuses.map((item) => (
          <button
            key={item}
            type="button"
            className={status ===item ? "category active" : "category"}
            onClick={() => setStatus(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* ③ 업무 개수 표시 */}
      <p className="product-count">
        총 {filteredTasks.length}개의 업무
      </p>

      {/* ④ 업무 리스트 생성 */}
      <div className="task-list">
        {filteredTasks.map((task) => (
          <div className="task-card" key={task.id}>
            <strong>{task.title}</strong>
            <span>{task.status}</span>
          </div>
        ))}
      </div>

    </div>
  );
}

export default TaskList;