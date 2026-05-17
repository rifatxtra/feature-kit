"use client";

import { useState, useEffect } from "react";
import { api } from "../../utils/api";
import { useRouterAdapter } from "../../contexts/RouterContext";
import { ArrowLeft, Bell } from "lucide-react";
import React from "react";

type Notification = {
  id: number;
  title: string;
  message: string;
  is_read: boolean;
  created_at: string;
  action_url: string | null;
};

export default function NotificationDetailPage({ id }: { id: string }) {
  const [notification, setNotification] = useState<Notification | null>(null);
  const [loading, setLoading] = useState(true);
  const { pathname, push, Link } = useRouterAdapter();
  
  const basePath = pathname.startsWith('/admin') ? '/admin/notifications' : '/user/notifications';

  useEffect(() => {
    const fetchNotification = async () => {
      try {
        const res = await api(`/notifications/${id}`);
        if (res.status === "success") {
          setNotification(res.data);
        } else {
          push(basePath);
        }
      } catch (err) {
        console.error(err);
        push(basePath);
      } finally {
        setLoading(false);
      }
    };
    fetchNotification();
  }, [id, basePath, push]);

  if (loading) {
    return <div className="p-8 text-center text-gray-500">Loading...</div>;
  }

  if (!notification) return null;

  return (
    <div className="max-w-3xl mx-auto">
      <Link
        href={basePath}
        className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 mb-6"
      >
        <ArrowLeft size={16} className="mr-2" />
        Back to Notifications
      </Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
            <Bell size={20} />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{notification.title}</h1>
            <p className="text-sm text-gray-500">
              {new Date(notification.created_at).toLocaleString()}
            </p>
          </div>
        </div>

        <div className="prose prose-blue max-w-none text-gray-700">
          <div dangerouslySetInnerHTML={{ __html: notification.message }} />
        </div>

        {notification.action_url && (
          <div className="mt-8 pt-6 border-t border-gray-100">
            <a 
              href={notification.action_url}
              className="inline-flex items-center justify-center px-6 py-2.5 border border-transparent text-sm font-medium rounded-xl text-white bg-blue-600 hover:bg-blue-700 shadow-sm transition-all"
            >
              Take Action
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
