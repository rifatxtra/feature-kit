"use client";

import { createContext, useContext, useState } from "react";

const ModalContext = createContext();

/**
 * Modal Provider
 *
 * Global modal brain — open any popup from any component without prop drilling.
 *
 * @example
 * // Wrap your app
 * import { ModalProvider } from '@rifatxtra/feature-kit/contexts';
 *
 * export default function App({ children }) {
 *   return <ModalProvider>{children}</ModalProvider>;
 * }
 */
export function ModalProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const [content, setContent] = useState(null);
    const [options, setOptions] = useState({
        size: "md",
        closeOnOverlay: true,
        showCloseButton: true,
    });

    const openModal = (modalContent, modalOptions = {}) => {
        setContent(modalContent);
        setOptions((prev) => ({ ...prev, ...modalOptions }));
        setIsOpen(true);
    };

    const closeModal = () => {
        setIsOpen(false);
        setTimeout(() => setContent(null), 200);
    };

    return (
        <ModalContext.Provider
            value={{ isOpen, content, options, openModal, closeModal }}
        >
            {children}
        </ModalContext.Provider>
    );
}

/**
 * Hook to access modal controls
 *
 * @example
 * const { openModal, closeModal } = useModal();
 *
 * openModal(
 *   <div>My content</div>,
 *   { size: 'lg', closeOnOverlay: false }
 * );
 */
export function useModal() {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error("useModal must be used within a ModalProvider");
    }
    return context;
}
