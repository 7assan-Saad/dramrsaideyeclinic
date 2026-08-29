export default function Container({ children, className = '' }) {
  return (
    <div className={`container-section ${className}`}>
      {children}
    </div>
  );
}