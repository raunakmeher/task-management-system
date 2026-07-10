import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";

const ToastContext = createContext(null);

function ToastItem({ toast, onDismiss }) {
  const isSuccess = toast.type === "success";

  return (
    <div
      className="flex items-start gap-3 rounded-xl px-4 py-3 shadow-lg"
      style={{
        backgroundColor: "#FAF7F2",
        border: "1px solid #BEB5A9",
        color: "#291C0E",
        minWidth: "280px",
        maxWidth: "360px",
      }}
    >
      {isSuccess ? (
        <CheckCircle2 size={18} style={{ color: "#9BA888", marginTop: "2px" }} />
      ) : (
        <XCircle size={18} style={{ color: "#C97A6A", marginTop: "2px" }} />
      )}
      <p className="flex-1 text-sm">{toast.message}</p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="text-xs"
        style={{ color: "#A78D78" }}
      >
        ✕
      </button>
    </div>
  );
}

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismiss = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((message, type = "success") => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => dismiss(id), 4000);
  }, [dismiss]);

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={dismiss} />
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }
  return context;
}
