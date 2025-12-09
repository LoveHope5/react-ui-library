import { motion } from "framer-motion";
import type { ToastType } from "./types";

export const Toast = ({
  id,
  message,
  type,
  onClose,
}: {
  id: number;
  message: string;
  type: ToastType;
  onClose: () => void;
}) => {
  const colorMap: Record<ToastType, string> = {
    success: "bg-green-500",
    error: "bg-red-500",
    warning: "bg-yellow-500",
    info: "bg-blue-500",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.25 }}
      className={`text-white px-4 py-3 rounded-lg shadow-lg flex items-center justify-between ${colorMap[type]}`}
    >
      <span>{message}</span>
      <button onClick={onClose} className="ml-3 text-white font-bold">
        ×
      </button>
    </motion.div>
  );
};
