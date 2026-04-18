/**
 * Web Vitals Monitoring
 *
 * Track Core Web Vitals (LCP, FID, CLS, FCP, TTFB) for performance monitoring.
 * These metrics are crucial for SEO and user experience.
 *
 * Requires: npm install web-vitals
 */

import { onLCP, onFID, onCLS, onFCP, onTTFB } from "web-vitals";

/**
 * Detect development mode — works in both Next.js (process.env) and Vite (import.meta.env)
 */
const isDev =
    (typeof process !== "undefined" && process.env?.NODE_ENV === "development") ||
    (typeof import.meta !== "undefined" && import.meta.env?.DEV);

/**
 * Send vitals to analytics endpoint
 *
 * @param {Object} metric - Web vital metric
 * @param {string} endpoint - Your analytics endpoint
 */
function sendToAnalytics(metric, endpoint = "/api/analytics/vitals") {
    const body = JSON.stringify({
        name: metric.name,
        value: metric.value,
        rating: metric.rating,
        delta: metric.delta,
        id: metric.id,
        url: typeof window !== "undefined" ? window.location.href : "",
        user_agent: typeof navigator !== "undefined" ? navigator.userAgent : "",
    });

    if (typeof navigator !== "undefined" && navigator.sendBeacon) {
        navigator.sendBeacon(endpoint, body);
    } else {
        fetch(endpoint, {
            body,
            method: "POST",
            headers: { "Content-Type": "application/json" },
            keepalive: true,
        });
    }
}

/**
 * Log vitals to console (development only)
 *
 * @param {Object} metric - Web vital metric
 */
function logVitals(metric) {
    const emoji = {
        good: "✅",
        "needs-improvement": "⚠️",
        poor: "❌",
    };

    console.log(
        `${emoji[metric.rating] || "📊"} ${metric.name}:`,
        metric.value,
        `(${metric.rating})`,
        metric,
    );
}

/**
 * Initialize Web Vitals monitoring
 *
 * @param {Object} options - Configuration options
 * @param {boolean} options.sendToServer - Send metrics to analytics endpoint
 * @param {string} options.endpoint - Custom analytics endpoint URL
 * @param {boolean} options.logToConsole - Log metrics to console
 * @param {Function} options.onMetric - Custom callback for each metric
 *
 * @example
 * // In Next.js _app.js or layout.js
 * import { initWebVitals } from '@rifatxtra/feature-kit/utils';
 *
 * if (process.env.NODE_ENV === 'production') {
 *     initWebVitals({ sendToServer: true, endpoint: '/api/vitals' });
 * } else {
 *     initWebVitals({ logToConsole: true });
 * }
 */
export function initWebVitals(options = {}) {
    const {
        sendToServer = false,
        endpoint = "/api/analytics/vitals",
        logToConsole = isDev,
        onMetric = null,
    } = options;

    const handleMetric = (metric) => {
        if (logToConsole) logVitals(metric);
        if (sendToServer) sendToAnalytics(metric, endpoint);
        if (onMetric) onMetric(metric);
    };

    onLCP(handleMetric);
    onFID(handleMetric);
    onCLS(handleMetric);
    onFCP(handleMetric);
    onTTFB(handleMetric);
}

/**
 * Get current Web Vitals snapshot
 *
 * @returns {Promise<Object>} Object with all current vitals
 */
export function getWebVitals() {
    return new Promise((resolve) => {
        const vitals = {};
        let count = 0;
        const total = 5;

        const checkComplete = () => {
            count++;
            if (count === total) resolve(vitals);
        };

        onLCP((metric) => { vitals.lcp = metric; checkComplete(); });
        onFID((metric) => { vitals.fid = metric; checkComplete(); });
        onCLS((metric) => { vitals.cls = metric; checkComplete(); });
        onFCP((metric) => { vitals.fcp = metric; checkComplete(); });
        onTTFB((metric) => { vitals.ttfb = metric; checkComplete(); });

        // Timeout after 3 seconds
        setTimeout(() => resolve(vitals), 3000);
    });
}
