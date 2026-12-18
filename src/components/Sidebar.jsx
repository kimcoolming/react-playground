function Sidebar({ groups, active, onSelect }) {
  return (
    <aside className="playground-sidebar">
      <nav aria-label="실습 메뉴">
        {groups.map((group) => (
          <div className="sidebar-group" key={group.title}>
            <h3>{group.title}</h3>

            {group.items.map((item) => (
              <button
                key={item.id}
                type="button"
                className={active === item.id ? "sidebar-menu active" : "sidebar-menu"}
                onClick={() => onSelect(item.id)}
                aria-current={active === item.id ? "page" : undefined}
              >
                {item.label}
              </button>
            ))}
          </div>
        ))}
      </nav>
    </aside>
  );
}

export default Sidebar;
