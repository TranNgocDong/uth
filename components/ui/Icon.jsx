export function Icon({ children }) {
  return (
    <span aria-hidden="true" className="material-symbols-outlined">
      {children}
    </span>
  );
}
