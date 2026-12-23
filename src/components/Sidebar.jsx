import { useState } from "react";

function Sidebar({ groups, active, onSelect }) {
  const [openGroups, setOpenGroups] = useState(() =>
    groups
      .filter((group) => group.items.some((item) => item.id === active))
      .map((group) => group.title)
  );

  const toggleGroup = (title) => {
    setOpenGroups((prev) =>
      prev.includes(title) ? prev.filter((item) => item !== title) : [...prev, title]
    );
  };

  return (
    <aside className="playground-sidebar">
      <nav aria-label="실습 메뉴">
        {groups.map((group, index) => {
          const isOpen = openGroups.includes(group.title);
          const panelId = `sidebar-group-${index}`;

          return (
            <div className="sidebar-group" key={group.title}>
              <button
                type="button"
                className={`sidebar-group-title ${isOpen ? "open" : ""}`}
                onClick={() => toggleGroup(group.title)}
                aria-expanded={isOpen}
                aria-controls={panelId}
              >
                <span>{group.title}</span>
                <span className="sidebar-arrow" />
              </button>

              <div id={panelId} className="sidebar-group-items" hidden={!isOpen}>
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`sidebar-menu ${active === item.id ? "active" : ""}`}
                    onClick={() => onSelect(item.id)}
                    aria-current={active === item.id ? "page" : undefined}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;
