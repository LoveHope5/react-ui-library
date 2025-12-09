import type { ReactNode } from "react";
export type ModalSize = "small" | "medium" | "large";

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  size?: ModalSize;
  className?: string;
}
