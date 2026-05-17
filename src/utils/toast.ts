/**
 * Toast Utility
 *
 * Pure helper functions for toast/flash message handling.
 * Framework-agnostic — works with any toast library.
 */

/**
 * Flash message types
 */
export const TOAST_TYPES = {
    SUCCESS: "success",
    ERROR: "error",
    WARNING: "warning",
    INFO: "info",
};

/**
 * Format validation errors for display
 *
 * @param {Object} errors - Errors object (field -> message[])
 * @returns {string} Formatted error message
 *
 * @example
 * formatValidationErrors({ email: ['Invalid email'], name: ['Required'] })
 * // "Invalid email, Required"
 */
export function formatValidationErrors(errors) {
    if (!errors || Object.keys(errors).length === 0) return "";

    const errorMessages = Object.values(errors).flat();

    if (errorMessages.length === 1) {
        return errorMessages[0];
    }

    return errorMessages.join(", ");
}

/**
 * Check if there are any validation errors
 *
 * @param {Object} errors - Errors object
 * @param {string} field - Optional specific field to check
 * @returns {boolean}
 */
export function hasErrors(errors, field = null) {
    if (!errors) return false;

    if (field) {
        return Object.prototype.hasOwnProperty.call(errors, field);
    }

    return Object.keys(errors).length > 0;
}

/**
 * Get error message for a specific field
 *
 * @param {Object} errors - Errors object
 * @param {string} field - Field name
 * @returns {string|null}
 */
export function getError(errors, field) {
    if (!errors || !errors[field]) return null;

    return Array.isArray(errors[field]) ? errors[field][0] : errors[field];
}
