import React from "react";
import { useModal } from "../contexts/ModalContext.jsx";

/**
 * Pre-built promotional modal templates
 * Ready to use for common marketing scenarios.
 *
 * All templates use useModal() internally — must be wrapped in <ModalProvider>.
 */

/**
 * ImagePromo — Full width promotional image with CTA
 *
 * @example
 * const { openModal } = useModal();
 * openModal(
 *   <ImagePromo
 *     imageUrl="/promo.jpg"
 *     title="Summer Sale!"
 *     description="Up to 50% off"
 *     ctaText="Shop Now"
 *     ctaLink="/shop"
 *   />,
 *   { size: 'md' }
 * );
 */
export function ImagePromo({ imageUrl, title, description, ctaText, ctaLink, onClose }) {
    const { closeModal } = useModal();

    const handleCTA = () => {
        if (ctaLink) window.location.href = ctaLink;
        if (onClose) onClose();
        closeModal();
    };

    return (
        <div style={{ textAlign: "center" }}>
            <img
                src={imageUrl}
                alt={title}
                style={{ width: "100%", borderRadius: "8px", marginBottom: "16px" }}
            />
            {title && (
                <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "12px" }}>
                    {title}
                </h2>
            )}
            {description && (
                <p style={{ color: "#6b7280", marginBottom: "24px" }}>{description}</p>
            )}
            {ctaText && (
                <button
                    onClick={handleCTA}
                    style={{
                        padding: "12px 32px",
                        background: "#6366f1",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: "15px",
                    }}
                >
                    {ctaText}
                </button>
            )}
        </div>
    );
}

/**
 * BannerPromo — Marketing banner with image and text side by side
 */
export function BannerPromo({ imageUrl, title, subtitle, features, ctaText, ctaLink }) {
    const { closeModal } = useModal();

    const handleCTA = () => {
        if (ctaLink) window.location.href = ctaLink;
        closeModal();
    };

    return (
        <div
            style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "24px",
                alignItems: "center",
            }}
        >
            <div>
                <img
                    src={imageUrl}
                    alt={title}
                    style={{ width: "100%", borderRadius: "8px" }}
                />
            </div>
            <div>
                <h2 style={{ fontSize: "28px", fontWeight: 700, marginBottom: "8px" }}>
                    {title}
                </h2>
                {subtitle && (
                    <p style={{ fontSize: "18px", color: "#6b7280", marginBottom: "16px" }}>
                        {subtitle}
                    </p>
                )}
                {features && features.length > 0 && (
                    <ul style={{ listStyle: "none", padding: 0, marginBottom: "24px" }}>
                        {features.map((feature, index) => (
                            <li
                                key={index}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    marginBottom: "8px",
                                }}
                            >
                                <svg
                                    width="20"
                                    height="20"
                                    fill="#22c55e"
                                    viewBox="0 0 20 20"
                                >
                                    <path
                                        fillRule="evenodd"
                                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                        clipRule="evenodd"
                                    />
                                </svg>
                                <span>{feature}</span>
                            </li>
                        ))}
                    </ul>
                )}
                {ctaText && (
                    <button
                        onClick={handleCTA}
                        style={{
                            width: "100%",
                            padding: "12px 24px",
                            background: "#6366f1",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontSize: "15px",
                        }}
                    >
                        {ctaText}
                    </button>
                )}
            </div>
        </div>
    );
}

/**
 * CountdownPromo — Time-limited offer with live countdown timer
 */
export function CountdownPromo({ imageUrl, title, endTime, ctaText, ctaLink }) {
    const { closeModal } = useModal();
    const [timeLeft, setTimeLeft] = React.useState("");

    React.useEffect(() => {
        const calculate = () => {
            const diff = new Date(endTime) - new Date();
            if (diff > 0) {
                const h = Math.floor(diff / 3600000);
                const m = Math.floor((diff % 3600000) / 60000);
                const s = Math.floor((diff % 60000) / 1000);
                setTimeLeft(`${h}h ${m}m ${s}s`);
            } else {
                setTimeLeft("Expired");
            }
        };
        calculate();
        const t = setInterval(calculate, 1000);
        return () => clearInterval(t);
    }, [endTime]);

    return (
        <div style={{ textAlign: "center" }}>
            <img
                src={imageUrl}
                alt={title}
                style={{ width: "100%", borderRadius: "8px", marginBottom: "16px" }}
            />
            <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "12px" }}>
                {title}
            </h2>
            <div
                style={{
                    display: "inline-block",
                    background: "#fef2f2",
                    color: "#dc2626",
                    padding: "8px 16px",
                    borderRadius: "8px",
                    marginBottom: "16px",
                }}
            >
                <span style={{ fontFamily: "monospace", fontSize: "20px", fontWeight: 700 }}>
                    ⏰ {timeLeft}
                </span>
            </div>
            {timeLeft !== "Expired" && ctaText && (
                <div>
                    <button
                        onClick={() => {
                            if (ctaLink) window.location.href = ctaLink;
                            closeModal();
                        }}
                        style={{
                            padding: "12px 32px",
                            background: "#6366f1",
                            color: "#fff",
                            border: "none",
                            borderRadius: "8px",
                            fontWeight: 600,
                            cursor: "pointer",
                            fontSize: "15px",
                        }}
                    >
                        {ctaText}
                    </button>
                </div>
            )}
        </div>
    );
}

/**
 * EmailCapturePromo — Lead generation form
 */
export function EmailCapturePromo({
    imageUrl,
    title,
    subtitle,
    placeholder,
    buttonText,
    onSubmit,
}) {
    const { closeModal } = useModal();
    const [email, setEmail] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        if (onSubmit) await onSubmit(email);
        setLoading(false);
        closeModal();
    };

    return (
        <div style={{ textAlign: "center" }}>
            {imageUrl && (
                <img
                    src={imageUrl}
                    alt={title}
                    style={{ width: "100%", borderRadius: "8px", marginBottom: "16px" }}
                />
            )}
            <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "8px" }}>
                {title}
            </h2>
            {subtitle && (
                <p style={{ color: "#6b7280", marginBottom: "24px" }}>{subtitle}</p>
            )}
            <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={placeholder || "Enter your email"}
                    required
                    style={{
                        padding: "12px 16px",
                        border: "1px solid #d1d5db",
                        borderRadius: "8px",
                        fontSize: "15px",
                        outline: "none",
                        width: "100%",
                        boxSizing: "border-box",
                    }}
                />
                <button
                    type="submit"
                    disabled={loading}
                    style={{
                        padding: "12px 24px",
                        background: "#6366f1",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        fontWeight: 600,
                        cursor: loading ? "not-allowed" : "pointer",
                        opacity: loading ? 0.6 : 1,
                        fontSize: "15px",
                    }}
                >
                    {loading ? "Submitting..." : buttonText || "Subscribe"}
                </button>
            </form>
        </div>
    );
}

/**
 * GalleryPromo — Image carousel promotional popup
 */
export function GalleryPromo({ images, title, ctaText, ctaLink }) {
    const { closeModal } = useModal();
    const [idx, setIdx] = React.useState(0);

    const next = () => setIdx((p) => (p + 1) % images.length);
    const prev = () => setIdx((p) => (p - 1 + images.length) % images.length);

    return (
        <div style={{ textAlign: "center" }}>
            <h2 style={{ fontSize: "24px", fontWeight: 700, marginBottom: "16px" }}>
                {title}
            </h2>
            <div style={{ position: "relative", marginBottom: "16px" }}>
                <img
                    src={images[idx]}
                    alt={`Gallery ${idx + 1}`}
                    style={{ width: "100%", borderRadius: "8px" }}
                />
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            style={{
                                position: "absolute",
                                left: "8px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.5)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "50%",
                                width: "36px",
                                height: "36px",
                                cursor: "pointer",
                                fontSize: "18px",
                            }}
                        >
                            ←
                        </button>
                        <button
                            onClick={next}
                            style={{
                                position: "absolute",
                                right: "8px",
                                top: "50%",
                                transform: "translateY(-50%)",
                                background: "rgba(0,0,0,0.5)",
                                color: "#fff",
                                border: "none",
                                borderRadius: "50%",
                                width: "36px",
                                height: "36px",
                                cursor: "pointer",
                                fontSize: "18px",
                            }}
                        >
                            →
                        </button>
                        <div
                            style={{
                                position: "absolute",
                                bottom: "8px",
                                left: "50%",
                                transform: "translateX(-50%)",
                                background: "rgba(0,0,0,0.5)",
                                color: "#fff",
                                padding: "2px 12px",
                                borderRadius: "999px",
                                fontSize: "13px",
                            }}
                        >
                            {idx + 1} / {images.length}
                        </div>
                    </>
                )}
            </div>
            {ctaText && (
                <button
                    onClick={() => {
                        if (ctaLink) window.location.href = ctaLink;
                        closeModal();
                    }}
                    style={{
                        padding: "12px 32px",
                        background: "#6366f1",
                        color: "#fff",
                        border: "none",
                        borderRadius: "8px",
                        fontWeight: 600,
                        cursor: "pointer",
                        fontSize: "15px",
                    }}
                >
                    {ctaText}
                </button>
            )}
        </div>
    );
}
