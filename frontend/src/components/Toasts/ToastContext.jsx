import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now() + Math.random().toString(36).substring(2, 9);
    const toast = { id, message, type };
    
    setToasts((prev) => [...prev, toast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }
  }, [removeToast]);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {/* Toast container */}
      <div className="fixed bottom-9 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-center gap-3 px-3.5 py-2.5 rounded-lg bg-[#101d27]/95 border border-[#27515a] shadow-dialog backdrop-blur-md animate-toast-enter text-hub-text text-xs"
          >
            <div className="w-6 h-6 rounded-full flex items-center justify-center shrink-0">
              {toast.type === 'error' ? (
                <div className="w-6 h-6 rounded-full bg-hub-danger/20 flex items-center justify-center text-hub-danger">
                  <AlertCircle size={14} />
                </div>
              ) : toast.type === 'info' ? (
                <div className="w-6 h-6 rounded-full bg-hub-cyan/20 flex items-center justify-center text-hub-cyan">
                  <Info size={14} />
                </div>
              ) : (
                <div className="w-6 h-6 rounded-full bg-hub-cyan flex items-center justify-center text-[#061718]">
                  <CheckCircle2 size={14} />
                </div>
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="font-semibold text-xs text-white">
                {toast.type === 'error' ? 'Error' : toast.type === 'info' ? 'Info' : 'Success'}
              </div>
              <div className="text-[11px] text-hub-muted truncate">{toast.message}</div>
            </div>

            <button
              onClick={() => removeToast(toast.id)}
              className="p-1 text-hub-subtle hover:text-white rounded transition-colors"
              aria-label="Dismiss toast"
            >
              <X size={13} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
