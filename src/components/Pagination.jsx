import React from "react";

/**
 * Pagination Component
 *
 * Framework-agnostic pagination. Works with Laravel paginator responses.
 * Uses plain <a> tags — compatible with Next.js Link or any router.
 *
 * @param {{ links: Object, onPageChange?: Function }} props
 *
 * @example
 * // With Laravel API response (paginator)
 * <Pagination
 *   links={paginatorData}
 *   onPageChange={(url) => router.visit(url)}
 * />
 */
export default function Pagination({ links, onPageChange }) {
    if (!links?.links || links.links.length <= 3) return null;

    const handleClick = (e, url) => {
        if (!url) return;
        if (onPageChange) {
            e.preventDefault();
            onPageChange(url);
        }
    };

    const linkBase = {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "8px 14px",
        border: "1px solid #e5e7eb",
        fontSize: "14px",
        fontWeight: 500,
        textDecoration: "none",
        cursor: "pointer",
        transition: "background 0.15s",
        color: "#374151",
        background: "#fff",
        minWidth: "40px",
    };

    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "12px 16px",
                borderTop: "1px solid #e5e7eb",
                background: "#fff",
                flexWrap: "wrap",
                gap: "8px",
            }}
        >
            <p style={{ fontSize: "14px", color: "#6b7280", margin: 0 }}>
                Showing{" "}
                <strong>{links.from}</strong> to{" "}
                <strong>{links.to}</strong> of{" "}
                <strong>{links.total}</strong> results
            </p>

            <nav style={{ display: "flex", gap: "2px" }} aria-label="Pagination">
                {links.links.map((link, i) => {
                    const isFirst = i === 0;
                    const isLast = i === links.links.length - 1;
                    const isDisabled = !link.url;
                    const isActive = link.active;

                    return (
                        <a
                            key={i}
                            href={link.url || "#"}
                            onClick={(e) => handleClick(e, link.url)}
                            aria-current={isActive ? "page" : undefined}
                            style={{
                                ...linkBase,
                                borderRadius: isFirst
                                    ? "8px 0 0 8px"
                                    : isLast
                                    ? "0 8px 8px 0"
                                    : "0",
                                background: isActive ? "#6366f1" : "#fff",
                                color: isActive ? "#fff" : "#374151",
                                borderColor: isActive ? "#6366f1" : "#e5e7eb",
                                opacity: isDisabled ? 0.4 : 1,
                                pointerEvents: isDisabled ? "none" : "auto",
                            }}
                            dangerouslySetInnerHTML={{ __html: link.label }}
                        />
                    );
                })}
            </nav>
        </div>
    );
}
