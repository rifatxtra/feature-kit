# @rifatxtra/feature-kit

A collection of reusable React **utilities**, **hooks**, and **components** — ready to drop into any **Next.js** (App Router or Pages Router) or React project.

[![npm version](https://img.shields.io/npm/v/@rifatxtra/feature-kit)](https://www.npmjs.com/package/@rifatxtra/feature-kit)
[![license](https://img.shields.io/npm/l/@rifatxtra/feature-kit)](LICENSE)

---

## Install

```bash
npm install @rifatxtra/feature-kit
```

---

## Next.js App Router Setup

### 1. Create `app/providers.jsx`

Create this file yourself inside your `app/` folder. This is the recommended pattern — you control the layout, the package just supplies the building blocks.

```jsx
// app/providers.jsx
"use client";

import { ModalProvider, ToastProvider } from "@rifatxtra/feature-kit/contexts";
import { Modal, ToastContainer } from "@rifatxtra/feature-kit/components";

export default function Providers({ children }) {
  return (
    <ModalProvider>
      <ToastProvider>
        {children}
        <Modal />
        <ToastContainer position="top-right" />
      </ToastProvider>
    </ModalProvider>
  );
}
```

### 2. Use it in `app/layout.js`

```jsx
// app/layout.js
import Providers from "./providers";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
```

### 3. Use hooks in any Client Component

```jsx
"use client";

import { useToast } from "@rifatxtra/feature-kit/contexts";
import { useModal } from "@rifatxtra/feature-kit/contexts";

export default function MyComponent() {
  const toast = useToast();
  const { openModal } = useModal();

  return (
    <>
      <button onClick={() => toast.success("Saved!")}>Save</button>
      <button onClick={() => openModal(<MyForm />, { size: "lg" })}>Open Modal</button>
    </>
  );
}
```

> **Note:** Utility functions (`formatDate`, `slugify`, etc.) can be used in Server Components without `"use client"`.

---

## Next.js Pages Router Setup

```jsx
// pages/_app.js
import { ModalProvider, ToastProvider } from "@rifatxtra/feature-kit/contexts";
import { Modal, ToastContainer } from "@rifatxtra/feature-kit/components";

export default function App({ Component, pageProps }) {
  return (
    <ModalProvider>
      <ToastProvider>
        <Component {...pageProps} />
        <Modal />
        <ToastContainer position="top-right" />
      </ToastProvider>
    </ModalProvider>
  );
}
```

---

## API Reference

### Contexts (`@rifatxtra/feature-kit/contexts`)

#### `ModalProvider` + `useModal`

```jsx
import { ModalProvider, useModal } from "@rifatxtra/feature-kit/contexts";

// In your providers file — wrap once at the root
<ModalProvider>
  {children}
  <Modal />
</ModalProvider>

// In any client component
const { openModal, closeModal, isOpen } = useModal();

openModal(<MyContent />, {
  size: "lg",            // "sm" | "md" | "lg" | "xl" | "full"
  closeOnOverlay: true,
  showCloseButton: true,
});
```

#### `ToastProvider` + `useToast`

```jsx
import { ToastProvider, useToast } from "@rifatxtra/feature-kit/contexts";

// In your providers file — wrap once at the root
<ToastProvider>
  {children}
  <ToastContainer position="top-right" />
</ToastProvider>

// In any client component
const toast = useToast();
toast.success("Saved!");
toast.error("Something went wrong");
toast.warning("Please check your input");
toast.info("Update available");
toast.addToast("Custom message", "success", 3000); // custom duration in ms
```

---

### Components (`@rifatxtra/feature-kit/components`)

> All components are Client Components and must be used inside a `"use client"` boundary.

| Component | Description |
|-----------|-------------|
| `<Modal />` | Popup window driven by `ModalContext` |
| `<ToastContainer position? />` | Toast notification stack |
| `<LoadingSpinner color? />` | Fullscreen loading overlay |
| `<Pagination links onPageChange? />` | Laravel paginator compatible |
| `<BasicEditor value onChange />` | Tiptap rich text editor |
| `<ApexChart options series type height />` | ApexCharts wrapper |
| `<SeoHead title description keywords image appName />` | Pages Router only — see note below |

#### `<ToastContainer>` positions

`"top-right"` · `"top-left"` · `"bottom-right"` · `"bottom-left"` · `"top-center"`

#### Promo Templates

```jsx
import {
  ImagePromo,
  BannerPromo,
  CountdownPromo,
  EmailCapturePromo,
  GalleryPromo,
} from "@rifatxtra/feature-kit/components";
```

#### `<SeoHead>` — Pages Router Only

> ⚠️ `SeoHead` does **not** work with App Router. In App Router, use Next.js's built-in [Metadata API](https://nextjs.org/docs/app/api-reference/functions/generate-metadata) instead:

```js
// app/page.js — no component needed
export const metadata = {
  title: "My Page | My App",
  description: "Page description",
  openGraph: {
    title: "My Page",
    description: "Page description",
  },
};
```

For Pages Router:

```jsx
import { SeoHead } from "@rifatxtra/feature-kit/components";

export default function MyPage() {
  return (
    <>
      <SeoHead title="My Page" description="Description" appName="My App" />
      <main>Content</main>
    </>
  );
}
```

---

### Utilities (`@rifatxtra/feature-kit/utils`)

Utility functions are **SSR-safe** and can be used in both Server and Client Components.

#### Date

```js
import { formatDate, formatDateTime, timeAgo } from "@rifatxtra/feature-kit/utils";

formatDate("2024-01-15");           // "January 15, 2024"
formatDateTime("2024-01-15");       // "January 15, 2024, 12:00 AM"
timeAgo("2024-01-01");             // "3 months ago"
```

| Function | Description |
|----------|-------------|
| `formatDate(date, locale?)` | Format date to readable string |
| `formatDateTime(date, locale?)` | Format date + time |
| `timeAgo(date)` | Relative time: "2 hours ago" |

#### String

```js
import { slugify, truncate, capitalize, randomString } from "@rifatxtra/feature-kit/utils";

slugify("Hello World!");     // "hello-world"
truncate("Long text...", 50);
capitalize("hello world");   // "Hello World"
randomString(12);            // "aB3xZ9mKqL7p"
```

#### Number

```js
import { formatCurrency, formatNumber, compactNumber, formatBytes } from "@rifatxtra/feature-kit/utils";

formatCurrency(1234.56, "taka");   // "৳1,234.56"
formatCurrency(1234.56, "usd");    // "$1,234.56"
formatNumber(1234567);             // "1,234,567"
compactNumber(1500);               // "1.5K"
formatBytes(1572864);              // "1.5 MB"
formatPercent(0.1567);            // "15.67%"
```

#### Storage (localStorage wrapper)

```js
import { storage } from "@rifatxtra/feature-kit/utils";

storage.set("user", { name: "John", role: "admin" });
storage.get("user", {});
storage.setWithExpiry("token", "abc123", 3600); // expires in 1 hour
storage.getWithExpiry("token");
storage.remove("key");
storage.has("key");
storage.keys();
```

> **Note:** `storage` methods are no-ops on the server (SSR-safe — they return `null`/`false`/`[]` instead of throwing).

#### Clipboard

```js
import { copyToClipboard, readFromClipboard } from "@rifatxtra/feature-kit/utils";

await copyToClipboard("Hello!");
const text = await readFromClipboard();
```

#### Validation

```js
import { validateEmail, validatePassword, validatePhone } from "@rifatxtra/feature-kit/utils";

validateEmail("test@example.com");   // true
validatePassword("Secret@123");     // true
validatePhone("01712345678");        // true (BD format)
```

#### Performance

```js
import { debounce, throttle } from "@rifatxtra/feature-kit/utils";

const debouncedSearch = debounce((query) => fetch(`/api?q=${query}`), 300);
const throttledScroll = throttle(handleScroll, 100);
```

#### Image Compression

```js
import { compressImage, compressImages, generateResponsiveImages } from "@rifatxtra/feature-kit/utils";

const compressed = await compressImage(file, { maxWidth: 1200, quality: 0.8 });
const { small, medium, large } = await generateResponsiveImages(file);
```

#### Web Vitals (requires `web-vitals`)

```js
import { initWebVitals } from "@rifatxtra/feature-kit/utils";

// Call once in your app entry (client-side only)
initWebVitals({
  sendToServer: true,
  endpoint: "/api/vitals",
  logToConsole: process.env.NODE_ENV === "development",
});
```

---

## Optional Peer Dependencies

Some features require additional packages. Install only what you use:

```bash
# BasicEditor (rich text)
npm install @tiptap/react @tiptap/starter-kit \
  @tiptap/extension-text-align \
  @tiptap/extension-bullet-list \
  @tiptap/extension-ordered-list \
  @tiptap/extension-heading \
  @tiptap/extension-paragraph

# ApexChart
npm install apexcharts

# Web Vitals
npm install web-vitals
```

---

## Tree Shaking

Import from sub-paths for the best bundle size:

```js
// ✅ Only loads utils
import { formatDate, slugify } from "@rifatxtra/feature-kit/utils";

// ✅ Only loads components
import { Modal, ToastContainer } from "@rifatxtra/feature-kit/components";

// ✅ Only loads contexts
import { useToast, ModalProvider } from "@rifatxtra/feature-kit/contexts";

// ⚠️ Loads full barrel (still tree-shakeable in modern bundlers)
import { formatDate, Modal } from "@rifatxtra/feature-kit";
```

---

## License

MIT © [rifatxtra](https://github.com/rifatxtra)
