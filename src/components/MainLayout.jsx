"use client";

import React, { useState, useEffect } from "react";
import { ModalProvider } from "../contexts/ModalContext.jsx";
import { ToastProvider } from "../contexts/ToastContext.jsx";
import Modal from "./Modal.jsx";
import { ToastContainer } from "./Toast.jsx";
import LoadingSpinner from "./LoadingSpinner.jsx";

/**
 * MainLayout
 *
 * Wraps your app with ModalProvider, ToastProvider, Modal, and ToastContainer.
 * In Next.js, place this in your root layout (app/layout.js or _app.js).
 *
 * @param {{ children: React.ReactNode, showLoadingOn?: boolean }} props
 *
 * @example
 * // Next.js App Router (app/layout.js)
 * import { MainLayout } from '@rifatxtra/feature-kit/components';
 *
 * export default function RootLayout({ children }) {
 *   return (
 *     <html>
 *       <body>
 *         <MainLayout>{children}</MainLayout>
 *       </body>
 *     </html>
 *   );
 * }
 *
 * // Next.js Pages Router (_app.js)
 * import { MainLayout } from '@rifatxtra/feature-kit/components';
 *
 * export default function App({ Component, pageProps }) {
 *   return (
 *     <MainLayout>
 *       <Component {...pageProps} />
 *     </MainLayout>
 *   );
 * }
 */
export default function MainLayout({ children, toastPosition = "top-right" }) {
    return (
        <ModalProvider>
            <ToastProvider>
                {children}
                <Modal />
                <ToastContainer position={toastPosition} />
            </ToastProvider>
        </ModalProvider>
    );
}
