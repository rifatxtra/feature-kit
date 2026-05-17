"use client";

import React, { ReactNode } from "react";
import { useToastsState, useToast } from "../contexts/ToastContext";
import type { Toast, ToastType } from "../contexts/ToastContext";

const ICONS: Record<ToastType, ReactNode> = {
    success: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
            />
        </svg>
    ),
    error: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
            />
        </svg>
    ),
    warning: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                clipRule="evenodd"
            />
        </svg>
    ),
    info: (
        <svg width="20" height="20" fill="currentColor" viewBox="0 0 20 20">
            <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
            />
        </svg>
    ),
};

interface ToastStyle {
    background: string;
    border: string;
    color: string;
    iconColor: string;
}

const TYPE_STYLES: Record<ToastType, ToastStyle> = {
    success: {
        background: "#f0fdf4",
        border: "1px solid #bbf7d0",
        color: "#166534",
        iconColor: "#16a34a",
    },
    error: {
        background: "#fef2f2",
        border: "1px solid #fecaca",
        color: "#991b1b",
        iconColor: "#dc2626",
    },
    warning: {
        background: "#fffbeb",
        border: "1px solid #fde68a",
        color: "#92400e",
        iconColor: "#d97706",
    },
    info: {
        background: "#eff6ff",
        border: "1px solid #bfdbfe",
        color: "#1e40af",
        iconColor: "#2563eb",
    },
};

interface ToastItemProps {
    toast: Toast;
    onRemove: (id: number) => void;
}

/**
 * Individual Toast item
 */
function ToastItem({ toast, onRemove }: ToastItemProps) {
    const styles = TYPE_STYLES[toast.type] || TYPE_STYLES.info;

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                gap: "12px",
                padding: "12px 16px",
                borderRadius: "10px",
                boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                animation: "fkSlideInRight 0.25s ease",
                minWidth: "280px",
                maxWidth: "400px",
                ...styles,
            } as React.CSSProperties}
        >
            <span style={{ color: styles.iconColor, flexShrink: 0 }}>
                {ICONS[toast.type]}
            </span>
            <p style={{ flex: 1, margin: 0, fontSize: "14px", fontWeight: 500 }}>
                {toast.message}
            </p>
            <button
                onClick={() => onRemove(toast.id)}
                aria-label="Dismiss"
                style={{
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                    color: "#9ca3af",
                    display: "flex",
                    padding: "2px",
                    flexShrink: 0,
                }}
            >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 20 20">
                    <path
                        fillRule="evenodd"
                        d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                        clipRule="evenodd"
                    />
                </svg>
            </button>
        </div>
    );
}

export interface ToastContainerProps {
    position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left' | 'top-center';
}

/**
 * Toast Container — renders all active toasts
 *
 * Place this once in your layout. It reads from ToastContext automatically.
 *
 * @example
 * <ToastProvider>
 *   {children}
 *   <ToastContainer position="top-right" />
 * </ToastProvider>
 */
export function ToastContainer({ position = "top-right" }: ToastContainerProps) {
    const { toasts } = useToastsState();
    const { removeToast } = useToast();

    const positionStyles: Record<string, React.CSSProperties> = {
        "top-right": { top: "16px", right: "16px" },
        "top-left": { top: "16px", left: "16px" },
        "bottom-right": { bottom: "16px", right: "16px" },
        "bottom-left": { bottom: "16px", left: "16px" },
        "top-center": { top: "16px", left: "50%", transform: "translateX(-50%)" },
    };

    if (toasts.length === 0) return null;

    return (
        <>
            <div
                style={{
                    position: "fixed",
                    zIndex: 99999,
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                    ...positionStyles[position],
                } as React.CSSProperties}
            >
                {toasts.map((toast) => (
                    <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
                ))}
            </div>
            <style>{`
                @keyframes fkSlideInRight {
                    from { opacity: 0; transform: translateX(20px); }
                    to   { opacity: 1; transform: translateX(0); }
                }
            `}</style>
        </>
    );
}

export default ToastContainer;
