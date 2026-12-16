import { useState } from "react";

function FilteredProducts() {
  const [category, setCategory] = useState("전체");

  const categories = ["전체", "패션잡화", "디지털", "생활용품"];

  const products = [
    { id: 1, name: "천연 소가죽 지갑", price: 32000, category: "패션잡화" },
    { id: 2, name: "아이폰 케이스", price: 28000, category: "디지털" },
    { id: 3, name: "3단 접이식 우산", price: 25000, category: "생활용품" },
    { id: 4, name: "겨울 실내화", price: 19000, category: "패션잡화" },
  ];

  const filteredProducts =
    category === "전체" ? products : products.filter((product) => product.category === category);

  return (
    <div className="product-section">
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

      <p className="product-count">총 {filteredProducts.length}개의 상품</p>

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

export default FilteredProducts;
