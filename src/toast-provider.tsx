import { BadgeInfo, Check, MessageCircleMore, X } from "lucide-react";
import { useRef, useState } from "react";
import { ToastContext, type ShowToastParams } from "./toast-context";
import { getUniqueId } from "./utils";

interface Toast {
  id: string;
  title: string;
  message?: string;
  type?: "default" | "success" | "error" | "info";
}

export const ToastProvider = ({ children }: { children?: React.ReactNode }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const timeoutsRef = useRef<Map<string, ReturnType<typeof setTimeout>>>(
    new Map()
  );

  const showToast = ({
    title,
    message,
    type = "default",
    duration = 3,
  }: ShowToastParams) => {
    const toastId = getUniqueId();
    console.log("Showing toast with id:", toastId);
    setToasts((prevToasts) => {
      return [{ id: toastId, title, message, type }, ...prevToasts];
    });

    const timeoutId = setTimeout(() => {
      hideToast(toastId);
    }, duration * 1000);

    timeoutsRef.current.set(toastId, timeoutId);
  };

  const hideToast = (id?: string) => {
    if (id !== undefined && timeoutsRef.current.has(id)) {
      clearTimeout(timeoutsRef.current.get(id));
      timeoutsRef.current.delete(id);
    }

    setToasts((prevToasts) =>
      prevToasts.filter((toast: Toast) => toast.id !== id)
    );
  };

  const handleOnMouseHover = (id: string) => {
    console.log("Mouse hover for toast id:", id);
    if (timeoutsRef.current.has(id)) {
      console.log("Clearing timeout for toast id:", id);
      clearTimeout(timeoutsRef.current.get(id));
      timeoutsRef.current.delete(id);
    }
  };

  const handleOnMouseOut = (id: string) => {
    console.log("Mouse out for toast id:", id);
    const toast = toasts.find((toast) => toast.id === id);
    if (toast && !timeoutsRef.current.has(id)) {
      const timeoutId = setTimeout(() => {
        hideToast(id);
      }, 3000);
      timeoutsRef.current.set(id, timeoutId);
    }
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed w-full sm:max-w-sm top-4 px-4 sm:right-4 space-y-3 z-9999">
        {toasts.map((toast) => (
          <div
            onMouseOver={() => handleOnMouseHover(toast.id)}
            onMouseLeave={() => handleOnMouseOut(toast.id)}
            key={toast.id}
            className={`relative w-full text-wrap p-3 rounded-xl shadow-lg animate-toast text-base [corner-shape: squircle] text-shadow flex justify-between items-start  border-2 ${
              toast.type === "success"
                ? "bg-green-50 border-green-500/30 text-green-700 dark:bg-green-900 dark:border-green-400/30 dark:text-green-300"
                : toast.type === "error"
                ? "bg-red-50 border-red-500/30 text-red-700 dark:bg-red-900 dark:border-red-400/30 dark:text-red-300"
                : toast.type === "info"
                ? "bg-sky-50 border-sky-500/30 text-sky-700 dark:bg-sky-900 dark:border-sky-400/30 dark:text-sky-300"
                : "bg-zinc-50 border-zinc-500/30 text-zinc-700 dark:bg-zinc-900 dark:border-zinc-400/30 dark:text-zinc-300"
            }`}
          >
            <div className="flex items-start gap-3 text-sm max-w-[90%]">
              {toast.type === "default" && (
                <span className="bg-zinc-500/50 rounded-full flex items-center justify-center">
                  <MessageCircleMore className="text-white size-6 p-0.5 font-bold" />
                </span>
              )}
              {toast.type === "success" && (
                <span className="bg-green-500/50 rounded-full flex items-center justify-center">
                  <Check className="text-white size-6 p-0.5 font-bold" />
                </span>
              )}
              {toast.type === "error" && (
                <span className="bg-red-500/50 rounded-full flex items-center justify-center">
                  <X className="text-white size-6 p-0.5 font-bold" />
                </span>
              )}
              {toast.type === "info" && (
                <span className="bg-sky-500/50 rounded-full flex items-center justify-center">
                  <BadgeInfo className="text-white size-6 p-0.5 font-bold" />
                </span>
              )}
              <div>
                <h3 className="font-semibold text-shadow-xs">{toast.title}</h3>
                <p className="mt-1 text-shadow-xs">{toast.message}</p>
              </div>
            </div>
            <button className="absolute -top-2 -right-1.5 -mt-1 p-1 rounded-full bg-white/80 border border-zinc-200 hover:bg-white transition-colors dark:bg-black/80 dark:border-zinc-700 dark:hover:bg-black">
              <span
                className="font-bold cursor-pointer text-base select-none"
                onClick={() => hideToast(toast.id)}
              >
                <span>
                  <X className="size-4 h-full" />
                </span>
              </span>
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};
