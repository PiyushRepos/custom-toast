import { createContext } from "react";

export interface ShowToastParams {
  title: string;
  message?: string;
  type?: "default" | "success" | "error" | "info";
  duration?: number;
}

interface ToastContextType {
  showToast: (params: ShowToastParams) => void;
}

export const ToastContext = createContext<ToastContextType | null>(null);
