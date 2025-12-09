export type ToastType = "success" | "error" | "warning" | "info";

export interface ToastOptions {
  message: string;
  type?: ToastType;
  duration?: number;
}

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  duration: number;
}

export interface ToastContextValue {
  showToast: (options: ToastOptions) => void;
  hideToast: (id: number) => void;
}

export interface ToastItemProps {
  type: ToastType;
  message: string;
  onClose: (id: string) => void;
}

export interface ToastContainerProps {
  toasts: ToastOptions[];
  onClose: (id: string) => void;
}
