import { 
    createContext, 
    useContext, 
    useMemo, 
    useSyncExternalStore, 
    ReactNode 
} from "react";

export interface ModalOptions {
    size?: "sm" | "md" | "lg" | "xl" | "full";
    closeOnOverlay?: boolean;
    showCloseButton?: boolean;
}

export interface ModalState {
    isOpen: boolean;
    content: ReactNode | null;
    options: Required<ModalOptions>;
}

export interface ModalStore {
    subscribe: (listener: () => void) => () => void;
    getSnapshot: () => ModalState;
    openModal: (content: ReactNode, options?: ModalOptions) => void;
    closeModal: () => void;
}

export interface ModalActions {
    openModal: (content: ReactNode, options?: ModalOptions) => void;
    closeModal: () => void;
}

// --- Factory for Isolated Store ---
function createModalStore(): ModalStore {
    let state: ModalState = {
        isOpen: false,
        content: null,
        options: {
            size: "md",
            closeOnOverlay: true,
            showCloseButton: true,
        }
    };
    const listeners = new Set<() => void>();

    return {
        subscribe(listener) {
            listeners.add(listener);
            return () => listeners.delete(listener);
        },
        getSnapshot() {
            return state;
        },
        openModal(content, options = {}) {
            state = {
                isOpen: true,
                content,
                options: {
                    size: "md",
                    closeOnOverlay: true,
                    showCloseButton: true,
                    ...options
                }
            };
            listeners.forEach((l) => l());
        },
        closeModal() {
            state = { ...state, isOpen: false };
            listeners.forEach((l) => l());
            
            // Clear content after animation
            setTimeout(() => {
                state = { ...state, content: null };
                listeners.forEach((l) => l());
            }, 200);
        }
    };
}

// --- Contexts ---
const ModalStoreContext = createContext<ModalStore | null>(null);
const ModalActionsContext = createContext<ModalActions | null>(null);

/**
 * Modal Provider (Next.js Optimized)
 *
 * Provides an isolated store for every instance.
 */
export function ModalProvider({ children }: { children: ReactNode }) {
    const store = useMemo(() => createModalStore(), []);

    const actions = useMemo(() => ({
        openModal: (content: ReactNode, options?: ModalOptions) => store.openModal(content, options),
        closeModal: () => store.closeModal(),
    }), [store]);

    return (
        <ModalStoreContext.Provider value={store}>
            <ModalActionsContext.Provider value={actions}>
                {children}
            </ModalActionsContext.Provider>
        </ModalStoreContext.Provider>
    );
}

const INITIAL_MODAL_STATE: ModalState = {
    isOpen: false,
    content: null,
    options: { size: "md", closeOnOverlay: true, showCloseButton: true }
};

/**
 * Hook for surgical state updates.
 */
export function useModalState(): ModalState {
    const store = useContext(ModalStoreContext);
    if (!store) {
        throw new Error("useModalState must be used within a ModalProvider");
    }
    return useSyncExternalStore(
        store.subscribe, 
        store.getSnapshot,
        () => INITIAL_MODAL_STATE
    );
}

/**
 * Hook for modal actions.
 */
export function useModal(): ModalActions {
    const context = useContext(ModalActionsContext);
    if (!context) {
        throw new Error("useModal must be used within a ModalProvider");
    }
    return context;
}
