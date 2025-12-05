export default function Card({ children, className = "" }) {
  return (
    <div className={`p-4 shadow rounded bg-white ${className}`}>{children}</div>
  );
}
