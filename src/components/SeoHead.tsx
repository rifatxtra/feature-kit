"use client";

import React, { useEffect } from "react";

/**
 * SeoHead Component — Framework-Agnostic
 * 
 * Works with:
 * - Next.js Pages Router (automatically utilizes next/head if available)
 * - React + Vite / Create React App / Single Page Apps (uses client-side dynamic head tag injection)
 * - Next.js App Router (Note: built-in metadata API is still recommended for App Router)
 *
 * @example
 * import { SeoHead } from '@rifatxtra/feature-kit/components';
 *
 * <SeoHead
 *   title="My Page"
 *   description="Page description"
 *   appName="My App"
 * />
 */
export default function SeoHead({
    title,
    description,
    keywords,
    image,
    appName = "My App",
    type = "website",
}: {
    title?: string;
    description?: string;
    keywords?: string;
    image?: string;
    appName?: string;
    type?: string;
}) {
    const metaTitle = title ? `${title} | ${appName}` : appName;

    // Safely check for next/head at runtime (if available)
    let Head: any = null;
    try {
        if (typeof require !== "undefined") {
            Head = require("next/head").default;
        }
    } catch {
        // next/head not available
    }

    // Client-side fallback for Vite/React Router/standard SPAs
    useEffect(() => {
        if (Head || typeof window === "undefined") return;

        // 1. Update document title
        document.title = metaTitle;

        // Helper to upsert meta tags
        const setMetaTag = (propertyOrName: string, content: string | undefined, isProperty = false) => {
            if (!content) return;
            const attributeName = isProperty ? "property" : "name";
            let element = document.querySelector(`meta[${attributeName}="${propertyOrName}"]`);
            if (!element) {
                element = document.createElement("meta");
                element.setAttribute(attributeName, propertyOrName);
                document.head.appendChild(element);
            }
            element.setAttribute("content", content);
        };

        setMetaTag("description", description);
        setMetaTag("keywords", keywords);
        setMetaTag("og:title", title || appName, true);
        setMetaTag("og:description", description, true);
        setMetaTag("og:image", image, true);
        setMetaTag("og:type", type, true);
        setMetaTag("twitter:card", "summary_large_image");
        setMetaTag("twitter:title", title || appName);
        setMetaTag("twitter:description", description);
        setMetaTag("twitter:image", image);
    }, [title, description, keywords, image, appName, type, Head, metaTitle]);

    if (Head) {
        return (
            <Head>
                <title>{metaTitle}</title>
                {description && <meta name="description" content={description} />}
                {keywords && <meta name="keywords" content={keywords} />}

                {/* Open Graph */}
                {title && <meta property="og:title" content={title} />}
                {description && <meta property="og:description" content={description} />}
                {image && <meta property="og:image" content={image} />}
                <meta property="og:type" content={type} />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                {title && <meta name="twitter:title" content={title} />}
                {description && <meta name="twitter:description" content={description} />}
                {image && <meta name="twitter:image" content={image} />}
            </Head>
        );
    }

    return null;
}

