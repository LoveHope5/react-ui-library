// src/components/Button/types.ts
import type { ReactNode } from "react";
export type ButtonVariant = "primary" | "secondary" | "outline";

export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: ButtonVariant;
  className?: string;
}
