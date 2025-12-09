import type { ButtonProps, ButtonVariant } from "./types";
import { colors, borderRadius, spacing } from "../../styles/token";

export default function Button({
  children,
  onClick,
  className = "",
  variant = "primary",
}: ButtonProps) {
  const baseClasses = `px-[${spacing.md}] py-[${spacing.sm}] rounded-[${borderRadius.md}] font-medium`;

  const variantClasses =
    variant === "primary"
      ? `bg-[${colors.primary}] text-white`
      : variant === "secondary"
      ? `bg-[${colors.secondary}] text-white`
      : `bg-white border border-[${colors.secondary}] text-[${colors.secondary}]`;

  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
}
