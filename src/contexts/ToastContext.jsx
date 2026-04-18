"use client";

import { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

/**
 * Toast Provider
 *
 * Global toast/notification system. Wrap your app with this provider,
 * then use the useToast() hook anywhere to trigger toasts.
 *
 * @example
 * // In your layout (Next.js app/layout.js or _app.js)
 * import { ToastProvider, ToastContainer } from '@rifatxtra/feature-kit/contexts';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <ToastProvider>
 *       {children}
 *       <ToastContainer />
 *     </ToastProvider>
 *   );
 * }
 */
export function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    const addToast = useCallback((message, type = "info", duration = 5000) => {
        const id = Date.now() + Math.random();
        setToasts((prev) => [...prev, { id, message, type }]);

        if (duration > 0) {
            setTimeout(() => {
                setToasts((prev) => prev.filter((t) => t.id !== id));
            }, duration);
        }

        return id;
    }, []);

    const removeToast = useCallback((id) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const success = useCallback(
        (message, duration) => addToast(message, "success", duration),
        [addToast],
    );
    const error = useCallback(
        (message, duration) => addToast(message, "error", duration),
        [addToast],
    );
    const warning = useCallback(
        (message, duration) => addToast(message, "warning", duration),
        [addToast],
    );
    const info = useCallback(
        (message, duration) => addToast(message, "info", duration),
        [addToast],
    );

    return (
        <ToastContext.Provider
            value={{ toasts, addToast, removeToast, success, error, warning, info }}
        >
            {children}
        </ToastContext.Provider>
    );
}

/**
 * Hook to trigger toasts from any component
 *
 * @returns {{ success, error, warning, info, addToast, removeToast }}
 *
 * @example
 * const toast = useToast();
 *
 * toast.success('Saved successfully!');
 * toast.error('Something went wrong');
 * toast.warning('Check your input');
 * toast.info('New update available');
 */
export function useToast() {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
