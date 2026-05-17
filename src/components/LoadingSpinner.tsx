import React from "react";

/**
 * Loading Spinner Component
 *
 * Displays a centered full-screen loading overlay.
 * Used for global page transitions and async operations.
 *
 * @param {{ color?: string }} props
 */
export default function LoadingSpinner({ color = "#6366f1" }) {
    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "rgba(255,255,255,0.8)",
                zIndex: 50,
            }}
        >
            <div
                style={{
                    width: "64px",
                    height: "64px",
                    border: `4px solid ${color}`,
                    borderTopColor: "transparent",
                    borderRadius: "50%",
                    animation: "fkSpin 0.8s linear infinite",
                }}
            />
            <style>{`
                @keyframes fkSpin {
                    to { transform: rotate(360deg); }
                }
            `}</style>
        </div>
    );
}
