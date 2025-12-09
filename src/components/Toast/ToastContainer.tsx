import { AnimatePresence } from "framer-motion";
import { Toast } from "./Toast";
import type { ToastItem } from "./types";

export const ToastContainer = ({
  toasts,
  hideToast,
}: {
  toasts: ToastItem[];
  hideToast: (id: number) => void;
}) => {
  return (
    <div className="fixed bottom-4 right-4 space-y-3 z-50">
      <AnimatePresence>
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            id={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => hideToast(toast.id)}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};
