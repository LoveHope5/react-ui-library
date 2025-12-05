import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
}
export default function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`p-4 shadow rounded bg-white ${className}`}>{children}</div>
  );
}
