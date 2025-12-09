import type { ChangeEvent } from "react";

export type InputVariant = "filled" | "outlined";
export type InputType = "text" | "password" | "email" | "number";

export interface InputProps {
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  type?: InputType;
  variant?: InputVariant;
  className?: string;
}
