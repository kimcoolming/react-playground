import { createContext, useContext, useState, useEffect } from "react";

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
  const { theme, toggleTheme, resetTheme } = useContext(ThemeContext);

  return (
    <div className="theme-content">
      <h3>Theme Content</h3>
      <p>현재 테마: {theme}</p>
      <p>새로고침해도 테마 설정이 유지됩니다.</p>

      <button className="btn" onClick={toggleTheme}>
        {theme === "light" ? "다크 모드" : "라이트 모드"}
      </button>
      <button className="btn" onClick={resetTheme} disabled={theme === "light"}>
        설정초기화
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

export default function PersistentTheme() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") === "dark" ? "dark" : "light";
  });

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };
  const resetTheme = () => {
    setTheme("light");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, resetTheme }}>
      <div>
        <h2>테마 설정 유지</h2>

        <div className={`theme-layout ${theme}`}>
          <Header />
          <Content />
          <Footer />
        </div>
      </div>
    </ThemeContext.Provider>
  );
}
