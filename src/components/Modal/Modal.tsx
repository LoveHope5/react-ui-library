import { createPortal } from "react-dom";
import type { ModalProps, ModalSize } from "./types";

const sizeClasses: Record<ModalSize, string> = {
  small: "max-w-sm",
  medium: "max-w-md",
  large: "max-w-2xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "medium",
  className = "",
}: ModalProps) {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 z-50">
      <div
        className={`relative bg-white rounded-lg p-6 w-full mx-4 ${sizeClasses[size]} ${className}`}
      >
        {/* Close button */}
        <button
          className="absolute top-2 right-2 text-gray-600 hover:text-gray-800"
          onClick={onClose}
        >
          &times;
        </button>

        {/* Title */}
        {title && <h2 className="text-lg font-semibold mb-4">{title}</h2>}

        {/* Content */}
        {children}
      </div>
    </div>,
    document.body
  );
}
