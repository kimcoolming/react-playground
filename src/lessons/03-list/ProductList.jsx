function ProductList() {
  const products = [
    { id: 1, name: "천연 소가죽 지갑", price: 32000, category: "패션잡화" },
    { id: 2, name: "아이폰 케이스", price: 28000, category: "디지털" },
    { id: 3, name: "3단 접이식 우산", price: 25000, category: "생활용품" },
    { id: 4, name: "겨울 실내화", price: 19000, category: "패션잡화" },
  ];

  return (
    <div className="product-list">
      {products.map((product) => (
        <div className="product-card" key={product.id}>
          <span className="product-category">{product.category}</span>
          <h3>{product.name}</h3>
          <strong>{product.price.toLocaleString("ko-KR")}원</strong>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
