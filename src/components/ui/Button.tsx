import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  className?: string;
  variant?: string;
}

export default function Button({
  children,
  onClick,
  className = "",
  variant = "bg-blue-500 text-white",
}: ButtonProps) {
  return (
    <button
      className={`px-4 py-2 rounded ${variant} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
