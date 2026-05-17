/**
 * @rifatxtra/feature-kit — Contexts barrel
 *
 * @example
 * import { ModalProvider, useModal } from '@rifatxtra/feature-kit/contexts';
 */

export { ModalProvider, useModal, useModalState } from "./ModalContext";
export { ToastProvider, useToast, useToastsState } from "./ToastContext";
export { RouterProvider, useRouterAdapter } from "./RouterContext";
export type { RouterAdapter } from "./RouterContext";

