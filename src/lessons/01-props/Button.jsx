export default function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
}) {
  return (
    <button
      type="button"
      className={"btn btn--" + variant}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
