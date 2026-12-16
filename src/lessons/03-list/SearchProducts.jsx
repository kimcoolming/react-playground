import { useState } from "react";

function SearchProducts() {
  const [keyword, setKeyword] = useState("");

  const products = [
    { id: 1, name: "천연 소가죽 지갑", price: 32000 },
    { id: 2, name: "아이폰 케이스", price: 28000 },
    { id: 3, name: "3단 접이식 우산", price: 25000 },
    { id: 4, name: "겨울 실내화", price: 19000 },
    { id: 5, name: "소가죽 카드지갑", price: 22000 },
  ];

  // ① 상품 검색
  const filteredProducts = products.filter((product) => product.name.includes(keyword));

  return (
    <div className="product-section">
      {/* ② 검색창 */}
      <div className="search-box">
        <input
          type="text"
          placeholder="상품명을 입력하세요"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <button type="button" onClick={() => setKeyword("")}>
          초기화
        </button>
      </div>

      {/* ③ 검색 결과 개수 */}
      <p className="product-count">총 {filteredProducts.length}개의 상품</p>

      {/* ④ 검색 결과 없음 */}
      {filteredProducts.length === 0 && <p className="empty-message">검색 결과가 없습니다.</p>}

      {/* ⑤ 상품 리스트 */}
      <div className="product-list">
        {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <h3>{product.name}</h3>
            <strong>{product.price.toLocaleString("ko-KR")}원</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SearchProducts;
