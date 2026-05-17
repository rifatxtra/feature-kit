import React, { createContext, useContext } from "react";

export interface RouterAdapter {
  pathname: string;
  push: (href: string) => void;
  replace: (href: string) => void;
  Link: React.ComponentType<{
    href: string;
    className?: string;
    onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
    children: React.ReactNode;
  }>;
}

// Fallback HTML Anchor Link component when no RouterProvider is present
const DefaultLink: React.FC<{
  href: string;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  children: React.ReactNode;
}> = ({ href, className, onClick, children }) => {
  return (
    <a href={href} className={className} onClick={onClick}>
      {children}
    </a>
  );
};

const defaultAdapter: RouterAdapter = {
  pathname: typeof window !== "undefined" ? window.location.pathname : "",
  push: (href) => {
    if (typeof window !== "undefined") {
      window.location.href = href;
    }
  },
  replace: (href) => {
    if (typeof window !== "undefined") {
      window.location.replace(href);
    }
  },
  Link: DefaultLink,
};

const RouterContext = createContext<RouterAdapter>(defaultAdapter);

export function RouterProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: RouterAdapter;
}) {
  return (
    <RouterContext.Provider value={value}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouterAdapter() {
  return useContext(RouterContext);
}
