function FruitList() {
  const fruits = ["사과", "바나나", "딸기", "포도"];

  return (
    <ul className="fruit-list">
      {fruits.map((fruit) => (
        <li key={fruit}>{fruit}</li>
      ))}
    </ul>
  );
}

export default FruitList;
