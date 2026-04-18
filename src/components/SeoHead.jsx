"use client";

import React from "react";

/**
 * SeoHead Component — Next.js Pages Router ONLY
 *
 * ⚠️  This component does NOT work with the Next.js App Router.
 *     In App Router, use the built-in metadata API instead:
 *     @see https://nextjs.org/docs/app/api-reference/functions/generate-metadata
 *
 * For Next.js Pages Router (_app.js / pages/**):
 *
 * @example
 * import { SeoHead } from '@rifatxtra/feature-kit/components';
 *
 * export default function MyPage() {
 *   return (
 *     <>
 *       <SeoHead
 *         title="My Page"
 *         description="Page description"
 *         appName="My App"
 *       />
 *       <main>Content</main>
 *     </>
 *   );
 * }
 *
 * // App Router equivalent (no component needed):
 * export const metadata = {
 *   title: 'My Page | My App',
 *   description: 'Page description',
 *   openGraph: { title: 'My Page', description: 'Page description' },
 * };
 */
export default function SeoHead({
    title,
    description,
    keywords,
    image,
    appName = "My App",
    type = "website",
}) {
    const metaTitle = title ? `${title} | ${appName}` : appName;

    // Dynamic import of next/head — only works in Pages Router
    let Head;
    try {
        Head = require("next/head").default;
    } catch {
        // next/head not available (App Router or non-Next.js env)
        // Use the metadata export API in App Router instead
        return null;
    }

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
