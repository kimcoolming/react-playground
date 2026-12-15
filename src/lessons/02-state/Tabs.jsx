import { useState } from "react";

function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="tabs">
      <div className="tab-list">
        <button
          type="button"
          className={activeTab === 0 ? "tab active" : "tab"}
          onClick={() => setActiveTab(0)}
        >
          상품정보
        </button>

        <button
          type="button"
          className={activeTab === 1 ? "tab active" : "tab"}
          onClick={() => setActiveTab(1)}
        >
          리뷰
        </button>

        <button
          type="button"
          className={activeTab === 2 ? "tab active" : "tab"}
          onClick={() => setActiveTab(2)}
        >
          배송안내
        </button>
        <button
          type="button"
          className={activeTab === 3 ? "tab active" : "tab"}
          onClick={() => setActiveTab(3)}
        >
          상품문의
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 0 && <p>상품의 상세 정보입니다.</p>}
        {activeTab === 1 && <p>고객 구매 후기입니다.</p>}
        {activeTab === 2 && <p>배송 및 교환 안내입니다.</p>}
        {activeTab === 3 && <p>상품에 대해 궁금한 점을 문의해 주세요.</p>}
      </div>
    </div>
  );
}

export default Tabs;
