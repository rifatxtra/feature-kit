"use client";

import { useState, useEffect, useRef } from "react";
import { Bell, Check, Trash2, CheckCircle2 } from "lucide-react";
import { api } from "../../utils/api";
import { useRouterAdapter } from "../../contexts/RouterContext";

type Notification = {
  id: number;
  title: string;
  message: string;
  is_read: boolean;
  type: string | null;
  action_url: string | null;
  created_at: string;
};

export default function NotificationsDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const notifRef = useRef<HTMLDivElement>(null);
  const { pathname, Link } = useRouterAdapter();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  const fetchNotifications = async () => {
    try {
      const res = await api("/notifications?limit=10");
      if (res.status === "success") {
        setNotifications(res.data);
      }
    } catch (err) {
      console.error("Failed to fetch notifications");
    }
  };

  useEffect(() => {
    fetchNotifications();

    const handleClickOutside = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAsRead = async (id: number) => {
    try {
      await api(`/notifications/${id}/read`, { method: "POST" });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error("Failed to mark as read");
    }
  };

  const markAllAsRead = async () => {
    try {
      await api("/notifications/read-all", { method: "POST" });
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (err) {
      console.error("Failed to mark all as read");
    }
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;

  return (
    <div ref={notifRef} className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative p-2.5 rounded-full hover:bg-white/20 active:scale-95 transition-all duration-200 text-white"
      >
        <Bell size={22} className="transition-transform duration-300 hover:rotate-12" />
        {unreadCount > 0 && (
          <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-blue-600 animate-pulse shadow-[0_0_8px_rgba(239,68,68,0.8)]"></span>
        )}
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-80 sm:w-96 bg-white/95 backdrop-blur-xl text-gray-800 rounded-2xl shadow-[0_10px_40px_-10px_rgba(30,58,138,0.15)] z-50 overflow-hidden border border-white/60 origin-top-right animate-in fade-in zoom-in-95 duration-200">
          <div className="flex items-center justify-between p-4 border-b border-gray-100/80 bg-gradient-to-r from-gray-50/50 to-white/80">
            <div className="font-bold tracking-tight flex items-center gap-2">
              Notifications
              {unreadCount > 0 && (
                <span className="bg-blue-100 text-blue-700 text-[10px] uppercase font-bold tracking-wider py-0.5 px-2 rounded-full shadow-sm">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="text-xs text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-1 transition-colors"
              >
                <CheckCircle2 size={14} />
                Mark all read
              </button>
            )}
          </div>

          <div className="max-h-96 overflow-y-auto custom-scrollbar">
            {notifications.length === 0 ? (
              <div className="p-10 text-center text-sm text-gray-400 flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-1">
                  <Bell size={24} className="text-gray-300" />
                </div>
                You're all caught up!
              </div>
            ) : (
              <div className="flex flex-col">
                {notifications.map((notif) => (
                  <Link
                    key={notif.id}
                    href={`${pathname.startsWith('/admin') ? '/admin/notifications' : '/user/notifications'}/${notif.id}`}
                    onClick={() => setIsOpen(false)}
                    className={`group block p-4 border-b border-gray-50/80 last:border-b-0 transition-all duration-300 hover:bg-gradient-to-r hover:from-blue-50/50 hover:to-transparent ${
                      notif.is_read ? "text-gray-500" : "text-gray-900 bg-blue-50/10"
                    }`}
                  >
                    <div className="flex justify-between items-center gap-3 transition-transform duration-300 group-hover:translate-x-1">
                      <div className="flex-1 flex flex-col gap-1.5">
                        <div className={`text-sm tracking-tight ${notif.is_read ? "font-medium" : "font-bold"}`}>
                          {notif.title}
                        </div>
                        <div className="flex items-center gap-2">
                          {notif.type && (
                            <span className={`text-[9px] uppercase tracking-widest px-2 py-0.5 rounded-full border shadow-sm ${notif.is_read ? 'border-gray-200 text-gray-500 bg-gray-50/50' : 'border-blue-200 text-blue-700 bg-blue-50/50'}`}>
                              {notif.type}
                            </span>
                          )}
                          <span className={`text-[11px] font-semibold tracking-wide ${notif.is_read ? 'text-gray-400' : 'text-blue-500'}`}>
                            {notif.is_read ? "Read" : "Unread"}
                          </span>
                        </div>
                      </div>
                      {!notif.is_read && (
                        <div 
                          className="w-2.5 h-2.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)] animate-pulse flex-shrink-0" 
                          title="Unread"
                        />
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
          
          <div className="p-3 border-t border-gray-100 bg-gray-50/50 text-center hover:bg-gray-100/80 transition-colors">
            <Link 
              href={pathname.startsWith('/admin') ? '/admin/notifications' : '/user/notifications'} 
              className="text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors inline-flex items-center gap-1"
              onClick={() => setIsOpen(false)}
            >
              View all notifications
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
