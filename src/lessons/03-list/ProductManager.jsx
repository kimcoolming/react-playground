import { useState } from "react";

function ProductManager() {
  const [category, setCategory] = useState("전체");
  const [keyword, setKeyword] = useState("지갑");

  const categories = ["전체", "패션잡화", "디지털", "생활용품"];

  const products = [
    { id: 1, name: "천연 소가죽 지갑", price: 32000, category: "패션잡화" },
    { id: 2, name: "아이폰 케이스", price: 28000, category: "디지털" },
    { id: 3, name: "3단 접이식 우산", price: 25000, category: "생활용품" },
    { id: 4, name: "겨울 실내화", price: 19000, category: "패션잡화" },
    { id: 5, name: "소가죽 카드지갑", price: 22000, category: "패션잡화" },
  ];

  // 카테고리와 검색어 필터링
  const filteredProducts = products.filter((product) => {
    const matchCategory = category === "전체" || product.category === category;

    const matchKeyword = product.name.includes(keyword);

    return matchCategory && matchKeyword;
  });

  // 검색 조건 초기화
  function handleReset() {
    setCategory("전체");
    setKeyword("");
  }

  return (
    <div className="product-section">
      {/* 검색창 */}
      <div className="search-box">
        <div className="input-wrap">
          <input
            type="text"
            placeholder="상품명을 검색하세요"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
          />

          {keyword && (
            <button
              type="button"
              className="btn-clear"
              aria-label="검색어 지우기"
              onClick={() => setKeyword("")}
            >
              ×
            </button>
          )}
        </div>

        <button type="button" onClick={handleReset}>
          초기화
        </button>
      </div>

      {/* 카테고리 */}
      <div className="category-list">
        {categories.map((item) => (
          <button
            key={item}
            type="button"
            className={category === item ? "category active" : "category"}
            onClick={() => setCategory(item)}
          >
            {item}
          </button>
        ))}
      </div>

      {/* 상품 개수 */}
      <p className="product-count">총 {filteredProducts.length}개의 상품</p>

      {/* 검색 결과 없음 */}
      {filteredProducts.length === 0 && <p className="empty-message">검색 결과가 없습니다.</p>}

      {/* 상품 리스트 */}
      <div className="product-list">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <span className="product-category">{product.category}</span>
            <h3>{product.name}</h3>
            <strong>{product.price.toLocaleString("ko-KR")}원</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductManager;
