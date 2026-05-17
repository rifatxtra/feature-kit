export const getApiBaseUrl = () => {
  if (typeof window !== "undefined") {
    if ((window as any).__FEATURE_KIT_API_URL__) {
      return (window as any).__FEATURE_KIT_API_URL__;
    }
  }
  
  // Safely check for next.js / node env
  try {
    if (typeof process !== "undefined" && process.env) {
      if (process.env.NEXT_PUBLIC_API_URL) {
        return process.env.NEXT_PUBLIC_API_URL;
      }
      if (process.env.NEXT_PUBLIC_APP_URL) {
        return process.env.NEXT_PUBLIC_APP_URL;
      }
    }
  } catch (e) {}

  // Safely check for vite env
  try {
    // @ts-ignore
    if (typeof import.meta !== "undefined" && import.meta.env) {
      // @ts-ignore
      if (import.meta.env.VITE_API_URL) {
        // @ts-ignore
        return import.meta.env.VITE_API_URL;
      }
      // @ts-ignore
      if (import.meta.env.VITE_APP_URL) {
        // @ts-ignore
        return import.meta.env.VITE_APP_URL;
      }
    }
  } catch (e) {}

  return "";
};

export async function api(endpoint: string, options: RequestInit = {}) {
  const baseUrl = getApiBaseUrl();
  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  
  // Format the full URL: if baseUrl already ends with /api or endpoint contains it
  let url = "";
  if (baseUrl) {
    const baseClean = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    // Check if baseUrl already has /api or if we should append it
    if (baseClean.endsWith("/api")) {
      url = `${baseClean}${cleanEndpoint}`;
    } else {
      url = `${baseClean}/api${cleanEndpoint}`;
    }
  } else {
    url = `/api${cleanEndpoint}`;
  }

  const token = typeof window !== "undefined" ? localStorage.getItem("rifatxtra_token") : null;

  const headers = new Headers(options.headers);
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || data.error || "Something went wrong");
  }
  return data;
}
