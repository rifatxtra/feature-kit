"use client";

import { useState, useEffect } from "react";
import { api } from "../../utils/api";
import { useRouterAdapter } from "../../contexts/RouterContext";
import { Bell, Check, ChevronLeft, ChevronRight } from "lucide-react";

type Notification = {
  id: number;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
};

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const { pathname, Link } = useRouterAdapter();
  
  const basePath = pathname.startsWith('/admin') ? '/admin/notifications' : '/user/notifications';

  useEffect(() => {
    fetchNotifications(page);
  }, [page]);

  const fetchNotifications = async (p: number) => {
    setLoading(true);
    try {
      const res = await api(`/notifications?page=${p}`);
      if (res.status === "success") {
        setNotifications(res.data.data);
        setTotalPages(res.data.last_page || 1);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (e: React.MouseEvent, id: number) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await api(`/notifications/${id}/read`, { method: "POST" });
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, is_read: true } : n))
      );
    } catch (err) {
      console.error(err);
    }
  };

  const markAllAsRead = async () => {
    try {
      await api("/notifications/read-all", { method: "POST" });
      setNotifications((prev) => prev.map((n) => ({ ...n, is_read: true })));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Bell className="text-blue-600" /> Notifications
        </h1>
        <button
          onClick={markAllAsRead}
          className="px-4 py-2 bg-white border border-gray-200 text-sm font-medium rounded-xl hover:bg-gray-50 transition-colors"
        >
          Mark all as read
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-gray-500">Loading...</div>
        ) : notifications.length === 0 ? (
          <div className="p-12 text-center text-gray-500 flex flex-col items-center">
            <Bell size={48} className="text-gray-300 mb-4" />
            <p>You have no notifications.</p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {notifications.map((notif) => (
              <Link
                key={notif.id}
                href={`${basePath}/${notif.id}`}
                className={`flex p-4 hover:bg-gray-50 transition-colors ${
                  !notif.is_read ? "bg-blue-50/20" : ""
                }`}
              >
                <div className="flex-1">
                  <h3 className={`text-sm mb-1 ${!notif.is_read ? "font-semibold text-gray-900" : "font-medium text-gray-700"}`}>
                    {notif.title}
                  </h3>
                  <div 
                    className="text-sm text-gray-500 mb-2 line-clamp-2 prose prose-sm max-w-none"
                    dangerouslySetInnerHTML={{ __html: notif.message }}
                  />
                  <span className="text-xs text-gray-400">
                    {new Date(notif.created_at).toLocaleString()}
                  </span>
                </div>
                {!notif.is_read && (
                  <div className="ml-4 flex items-center">
                    <button
                      onClick={(e) => markAsRead(e, notif.id)}
                      className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                      title="Mark as read"
                    >
                      <Check size={18} />
                    </button>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex justify-center mt-6 gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="p-2 border rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
          >
            <ChevronLeft size={20} />
          </button>
          <span className="px-4 py-2 text-sm font-medium text-gray-700 flex items-center">
            Page {page} of {totalPages}
          </span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="p-2 border rounded-xl hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed bg-white"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
