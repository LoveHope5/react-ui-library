import { type InputProps, type InputVariant, type InputType } from "./types";
import { borderRadius, spacing, colors } from "../../styles/token";

export default function Input({
  value,
  onChange,
  placeholder = "",
  type = "text",
  className = "",
  variant = "outlined",
}: InputProps) {
  // Determine classes based on variant
  const variantClasses =
    variant === "filled"
      ? `bg-[${colors.secondary}] border border-[${colors.secondary}] text-[${colors.white}]`
      : `bg-[${colors.white}] border border-[${colors.secondary}] text-[${colors.black}]`;

  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      className={`px-[${spacing.md}] py-[${spacing.sm}] rounded-[${borderRadius.sm}] ${variantClasses} ${className}`}
    />
  );
}
