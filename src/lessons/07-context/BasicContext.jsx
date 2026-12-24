import { createContext, useContext } from "react";

const UserContext = createContext(null);

function Header() {
  const user = useContext(UserContext);

  return (
    <div className="context-header">
      <span>{user.name}님 환영합니다.</span>
      <span className="context-role">{user.role}</span>
    </div>
  );
}

function Profile() {
  const user = useContext(UserContext);

  return (
    <div className="context-profile">
      <h3>사용자 프로필</h3>
      <p>이름: {user.name}</p>
      <p>직업: {user.job}</p>
      <p>소속: {user.department}</p>
      <p>권한: {user.role}</p>
    </div>
  );
}

function Footer() {
  const user = useContext(UserContext);

  return <div className="context-footer">Footer · {user.name}</div>;
}

export default function BasicContext() {
  const user = {
    name: "쿨밍",
    job: "웹퍼블리셔",
    department: "개발팀",
    role: "관리자",
  };

  return (
    <UserContext.Provider value={user}>
      <div>
        <h2>사용자 정보 공유</h2>

        <Header />
        <Profile />
        <Footer />
      </div>
    </UserContext.Provider>
  );
}
