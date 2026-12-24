import { createContext, useContext, useState } from "react";

const ThemeContext = createContext(null);

function Header() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="theme-header">
      <strong>Theme Header</strong>

      <button className="btn" onClick={toggleTheme}>
        {theme === "light" ? "다크 모드" : "라이트 모드"}
      </button>
    </div>
  );
}

function Content() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="theme-content">
      <h3>Theme Content</h3>
      <p>현재 테마: {theme}</p>
      <p>Context를 활용한 테마 변경 실습입니다.</p>
      <button className="btn" onClick={toggleTheme}>
        {theme === "light" ? "다크 모드" : "라이트 모드"}
      </button>
    </div>
  );
}

function Footer() {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="theme-footer">Footer · {theme === "light" ? "Light Mode" : "Dark Mode"}</div>
  );
}

export default function ThemeContextLesson() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      <div>
        <h2>다크모드 전환</h2>

        <div className={`theme-layout ${theme}`}>
          <Header />
          <Content />
          <Footer />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
