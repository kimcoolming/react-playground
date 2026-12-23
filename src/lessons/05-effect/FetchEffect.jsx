import { useState, useEffect } from "react";

export default function FetchEffect() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://dummyjson.com/products?limit=50")
      .then((res) => {
        if (!res.ok) throw new Error("상품 조회 실패");
        return res.json();
      })
      .then((data) => {
        setProducts(data.products);
      })
      .catch(() => {
        setError("상품을 불러오지 못했습니다.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <h2>상품 목록</h2>
      {!loading && !error && <p>총 {products.length}개 상품</p>}
      {loading && <p>상품을 불러오는 중입니다...</p>}
      {error && <p>{error}</p>}
      {!loading && !error && (
        <ul className="fetch-product-list">
          {products.map((product) => (
            <li key={product.id}>
              <img src={product.thumbnail} alt={product.title} crossOrigin="anonymous" />

              <div>
                <strong>{product.title}</strong>
                {product.price < 10 && <span className="sale-badge">SALE</span>}
                {/* <span className={product.price < 10 ? "sale-badge" : ""}>SALE</span> */}
                <p>{product.category}</p>
                <p className={product.price < 10 ? "price--low" : ""}>${product.price}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
