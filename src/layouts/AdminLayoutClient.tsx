"use client";

import React, { useState, useEffect, useRef, Suspense } from "react";
import {
  LayoutDashboard,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  Bell,
  User,
  LogOut,
  Home,
  Settings,
  Images,
  Briefcase,
  Cog,
  Wrench,
  Package,
  LayoutGrid,
  Mail,
  Server,
  FileText,
} from "lucide-react";
import { useToast } from "../contexts/ToastContext";
import { useRouterAdapter } from "../contexts/RouterContext";
import { api } from "../utils/api";
import NotificationsDropdown from "./components/NotificationsDropdown";

export interface SidebarNavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ size?: number; className?: string }> | React.ReactNode;
}

export default function AdminLayoutClient({
  children,
  sidebarItems,
}: {
  children: React.ReactNode;
  sidebarItems?: SidebarNavItem[];
}) {
  const { pathname, push, Link } = useRouterAdapter();

  const [isSidebarExpanded, setIsSidebarExpanded] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const profileRef = useRef<HTMLDivElement>(null);

  const [loading, setLoading] = useState(true);
  const { error } = useToast();

  const defaultItems: SidebarNavItem[] = [
    { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/admin/settings", label: "Settings", icon: Settings },
    { href: "/admin/gallery", label: "Gallery", icon: Images },
    { href: "/admin/works", label: "Works", icon: Briefcase },
    { href: "/admin/projects", label: "Projects", icon: LayoutGrid },
    { href: "/admin/services", label: "Services", icon: Cog },
    { href: "/admin/maintenance-plans", label: "Maintenance", icon: Wrench },
    { href: "/admin/templates", label: "Templates", icon: Package },
    { href: "/admin/contact-messages", label: "Messages", icon: Mail },
    { href: "/admin/client-services", label: "Client Services", icon: Server },
    { href: "/admin/resumes", label: "Resumes", icon: FileText },
  ];

  const items = sidebarItems || defaultItems;

  const renderIcon = (icon: any) => {
    if (!icon) return null;
    if (React.isValidElement(icon)) {
      return icon;
    }
    const IconComponent = icon;
    return <IconComponent size={25} />;
  };

  useEffect(() => {
    setIsProfileOpen(false);
    setIsMobileSidebarOpen(false);
  }, [pathname]);

  const handleLogout = async () => {
    try {
      await api("/logout", { method: "POST" });
    } catch (err) {
      console.error(err);
    } finally {
      localStorage.removeItem("rifatxtra_token");
      push("/login");
    }
  };

  useEffect(() => {
    const checkRoleAndAuth = async () => {
      try {
        const res = await api("/me");
        if (res.status != "success") {
          error("Unauthorized. Please login again.");
          localStorage.removeItem("rifatxtra_token");
          push("/login");
        }
        if (res.status == "success") {
          const currentRole = res.data.role;
          const currentPath = pathname;
          if (currentRole === "admin" && currentPath.startsWith("/user")) {
            push("/admin/dashboard");
            return;
          }
          if (currentRole === "user" && currentPath.startsWith("/admin")) {
            push("/user/dashboard");
            return;
          }
        }
      } catch (err) {
        error("Unauthorized. Please login again.");
        localStorage.removeItem("rifatxtra_token");
        push("/login");
      } finally {
        setLoading(false);
      }
    };
    checkRoleAndAuth();


    const handleClickOutside = (e: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(e.target as Node))
        setIsProfileOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (loading) return null;

  return (
    <div className="min-h-screen bg-[#F9FAFB] flex text-gray-700">
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={`
        fixed md:static inset-y-0 left-0 z-50
        bg-gradient-to-b from-blue-600 to-blue-900
        transition-all duration-300
        ${isMobileSidebarOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"}
        ${isSidebarExpanded ? "md:w-64" : "md:w-28"}
      `}
      >
        <div className="flex items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <img src="/logo.png" className="w-10 h-10 rounded-xl" />
            {isSidebarExpanded && (
              <span className="text-white font-bold">Admin Panel</span>
            )}
          </div>
          <button
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
            className="hidden md:block text-white/60"
          >
            {isSidebarExpanded ? (
              <PanelLeftClose size={18} />
            ) : (
              <PanelLeftOpen size={18} />
            )}
          </button>
        </div>

        <nav className="px-3 space-y-1">
          {items.map((item, index) => {
            const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
            return (
              <Link
                key={index}
                href={item.href}
                className={`flex items-center px-3 py-3 rounded-xl transition-all ${
                  isActive ? "text-white bg-white/10" : "text-white/70 hover:bg-white/5"
                }`}
              >
                {renderIcon(item.icon)}
                {isSidebarExpanded && <span className="ml-3">{item.label}</span>}
              </Link>
            );
          })}
        </nav>
        <button
          onClick={() => setIsMobileSidebarOpen(false)}
          className="absolute top-4 right-4 md:hidden text-white"
        >
          <X size={20} />
        </button>
      </aside>

      <div className="flex-1 flex flex-col">
        <header className="h-16 md:h-20 flex items-center justify-between px-6 bg-blue-600 text-white">
          <div className="flex items-center">
            <button
              onClick={() => setIsMobileSidebarOpen(true)}
              className="md:hidden mr-3"
            >
              <Menu size={22} />
            </button>
            <Link href="/" className="flex items-center text-sm">
              <Home size={16} className="mr-2" />
              Back to Website
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <NotificationsDropdown />

            <div ref={profileRef} className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="w-9 h-9 rounded-full overflow-hidden"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full text-blue-600 bg-blue-100">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/>
                </svg>
              </button>
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white rounded-xl shadow-lg text-gray-700 z-50">
                  <Link
                    href="/admin/profile"
                    className="block px-4 py-2 hover:bg-gray-50"
                  >
                    <User size={14} className="inline mr-2" />
                    Profile
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="block w-full text-left px-4 py-2 text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={14} className="inline mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        <main className="flex-1 p-6">
          <Suspense fallback={null}>{children}</Suspense>
        </main>
      </div>
    </div>
  );
}
