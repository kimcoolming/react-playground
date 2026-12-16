import { useState } from "react";

function DynamicTabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    { id: 0, label: "상품정보", content: "상품의 상세 정보입니다." },
    { id: 1, label: "리뷰", content: "고객 구매 후기입니다." },
    { id: 2, label: "배송안내", content: "배송 및 교환 안내입니다." },
    { id: 3, label: "상품문의", content: "상품에 대해 궁금한 점을 문의해 주세요." },
    { id: 4, label: "교환·반품", content: "상품 수령 후 7일 이내에 신청할 수 있습니다." },
  ];

  return (
    <div className="tabs">
      <div className="tab-list">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            className={activeTab === tab.id ? "tab active" : "tab"}
            onClick={() => setActiveTab(tab.id)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="tab-content">
        <p>{tabs[activeTab].content}</p>
      </div>
    </div>
  );
}

export default DynamicTabs;
