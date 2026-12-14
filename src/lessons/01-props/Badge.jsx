function Badge({ type = "warning", size = "medium", children }) {
  return (
    <span className={`badge badge--${type} badge--${size}`}>
      {children}
    </span>
  );
}

export default Badge;
