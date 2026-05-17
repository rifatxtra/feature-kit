"use client";

import React, { useEffect } from "react";
import { useModal, useModalState } from "../contexts/ModalContext";

/**
 * Modal Component
 *
 * The physical popup window driven by ModalContext.
 * Must be rendered inside a <ModalProvider>.
 *
 * @example
 * import { ModalProvider, useModal } from '@rifatxtra/feature-kit/contexts';
 * import { Modal } from '@rifatxtra/feature-kit/components';
 *
 * // In layout:
 * <ModalProvider>
 *   {children}
 *   <Modal />
 * </ModalProvider>
 *
 * // In any component:
 * const { openModal } = useModal();
 * openModal(<MyForm />, { size: 'lg' });
 */
export default function Modal() {
    const { isOpen, content, options } = useModalState();
    const { closeModal } = useModal();

    // Close on ESC key
    useEffect(() => {
        const handleEsc = (e) => {
            if (e.key === "Escape" && isOpen) {
                closeModal();
            }
        };
        window.addEventListener("keydown", handleEsc);
        return () => window.removeEventListener("keydown", handleEsc);
    }, [isOpen, closeModal]);

    // Prevent body scroll when modal is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const sizeMap = {
        sm: "480px",
        md: "560px",
        lg: "768px",
        xl: "1024px",
        full: "calc(100vw - 32px)",
    };

    const handleOverlayClick = (e) => {
        if (options.closeOnOverlay && e.target === e.currentTarget) {
            closeModal();
        }
    };

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                zIndex: 9999,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(0,0,0,0.5)",
                backdropFilter: "blur(4px)",
                padding: "16px",
            }}
            onClick={handleOverlayClick}
        >
            <div
                style={{
                    position: "relative",
                    backgroundColor: "#fff",
                    borderRadius: "12px",
                    boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
                    width: "100%",
                    maxWidth: sizeMap[options.size] || sizeMap.md,
                    maxHeight: "90vh",
                    overflowY: "auto",
                    animation: "fkSlideUp 0.2s ease",
                }}
            >
                {options.showCloseButton && (
                    <button
                        onClick={closeModal}
                        aria-label="Close modal"
                        style={{
                            position: "absolute",
                            top: "16px",
                            right: "16px",
                            border: "none",
                            background: "transparent",
                            cursor: "pointer",
                            color: "#9ca3af",
                            zIndex: 10,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            borderRadius: "6px",
                            padding: "4px",
                        }}
                    >
                        <svg
                            width="20"
                            height="20"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                            />
                        </svg>
                    </button>
                )}

                <div style={{ padding: "24px" }}>{content}</div>
            </div>

            <style>{`
                @keyframes fkSlideUp {
                    from { opacity: 0; transform: translateY(20px) scale(0.97); }
                    to   { opacity: 1; transform: translateY(0) scale(1); }
                }
            `}</style>
        </div>
    );
}
