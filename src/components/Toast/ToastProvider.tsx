import { createContext, useContext, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ToastContainer } from "./ToastContainer";
import type { ToastContextValue, ToastItem, ToastOptions } from "./types";

export const ToastContext = createContext<ToastContextValue | null>(null);

export const ToastProvider = ({ children }: { children: ReactNode }) => {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = (options: ToastOptions) => {
    const id = Date.now();

    const toast: ToastItem = {
      id,
      message: options.message,
      type: options.type ?? "info",
      duration: options.duration ?? 3000,
    };

    setToasts((prev) => [...prev, toast]);

    // Auto-remove
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, toast.duration);
  };

  const hideToast = (id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast, hideToast }}>
      {children}

      {createPortal(
        <ToastContainer toasts={toasts} hideToast={hideToast} />,
        document.body
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside ToastProvider");
  return ctx;
};
