import { 
    createContext, 
    useContext, 
    useMemo, 
    useSyncExternalStore, 
    ReactNode 
} from "react";

export type ToastType = "success" | "error" | "warning" | "info";

export interface Toast {
    id: number;
    message: string;
    type: ToastType;
}

export interface ToastStore {
    subscribe: (listener: () => void) => () => void;
    getSnapshot: () => Toast[];
    addToast: (message: string, type?: ToastType, duration?: number) => number | undefined;
    removeToast: (id: number) => void;
}

export interface ToastActions {
    addToast: (message: string, type?: ToastType, duration?: number) => number | undefined;
    removeToast: (id: number) => void;
    success: (message: string, duration?: number) => number | undefined;
    error: (message: string, duration?: number) => number | undefined;
    warning: (message: string, duration?: number) => number | undefined;
    info: (message: string, duration?: number) => number | undefined;
}

/**
 * Factory to create an isolated Toast Store.
 */
function createToastStore(): ToastStore {
    let toasts: Toast[] = [];
    const listeners = new Set<() => void>();

    return {
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        getSnapshot() {
            return toasts;
        },
        addToast(message, type = "info", duration = 5000) {
            if (typeof window === "undefined") return;
            const id = Date.now() + Math.random();
            toasts = [...toasts, { id, message, type }];
            listeners.forEach((l) => l());

            if (duration > 0) {
                setTimeout(() => this.removeToast(id), duration);
            }
            return id;
        },
        removeToast(id) {
            toasts = toasts.filter((t) => t.id !== id);
            listeners.forEach((l) => l());
        }
    };
}

// --- Contexts ---
const ToastStoreContext = createContext<ToastStore | null>(null);
const ToastActionsContext = createContext<ToastActions | null>(null);

/**
 * Toast Provider (Next.js Optimized)
 */
export function ToastProvider({ children }: { children: ReactNode }) {
    const store = useMemo(() => createToastStore(), []);
    
    const actions = useMemo(() => ({
        addToast: (msg: string, type?: ToastType, dur?: number) => store.addToast(msg, type, dur),
        removeToast: (id: number) => store.removeToast(id),
        success: (msg: string, dur?: number) => store.addToast(msg, "success", dur),
        error: (msg: string, dur?: number) => store.addToast(msg, "error", dur),
        warning: (msg: string, dur?: number) => store.addToast(msg, "warning", dur),
        info: (msg: string, dur?: number) => store.addToast(msg, "info", dur),
    }), [store]);

    return (
        <ToastStoreContext.Provider value={store}>
            <ToastActionsContext.Provider value={actions}>
                {children}
            </ToastActionsContext.Provider>
        </ToastStoreContext.Provider>
    );
}

const INITIAL_TOASTS: Toast[] = [];

/**
 * Hook to access the toast list state surgically.
 */
export function useToastsState(): { toasts: Toast[] } {
    const store = useContext(ToastStoreContext);
    if (!store) {
        throw new Error("useToastsState must be used within a ToastProvider");
    }
    const toasts = useSyncExternalStore(
        store.subscribe, 
        store.getSnapshot,
        () => INITIAL_TOASTS
    );
    return { toasts };
}

/**
 * Hook to trigger toasts. Stable across re-renders.
 */
export function useToast(): ToastActions {
    const context = useContext(ToastActionsContext);
    if (!context) {
        throw new Error("useToast must be used within a ToastProvider");
    }
    return context;
}
