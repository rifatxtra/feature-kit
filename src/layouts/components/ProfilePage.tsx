"use client";

import { useState, useEffect } from "react";
import { api } from "../../utils/api";
import { useToast } from "../../contexts/ToastContext";
import { User, Lock, Save, Loader2 } from "lucide-react";
import React from "react";

export default function ProfilePage() {
  const { success, error } = useToast();
  
  const [infoForm, setInfoForm] = useState({ name: "", email: "" });
  const [infoLoading, setInfoLoading] = useState(false);
  const [infoFetching, setInfoFetching] = useState(true);

  const [passwordForm, setPasswordForm] = useState({
    current_password: "",
    password: "",
    password_confirmation: "",
  });
  const [passwordLoading, setPasswordLoading] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await api("/me");
        if (res.status === "success") {
          setInfoForm({
            name: res.data.name,
            email: res.data.email,
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setInfoFetching(false);
      }
    };
    fetchUser();
  }, []);

  const handleInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setInfoLoading(true);
    try {
      const res = await api("/profile/info", {
        method: "PUT",
        body: JSON.stringify(infoForm),
      });
      if (res.status === "success") {
        success("Profile updated successfully");
      }
    } catch (err: any) {
      error(err.message || "Failed to update profile");
    } finally {
      setInfoLoading(false);
    }
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordLoading(true);
    try {
      const res = await api("/profile/password", {
        method: "PUT",
        body: JSON.stringify(passwordForm),
      });
      if (res.status === "success") {
        success("Password updated successfully");
        setPasswordForm({ current_password: "", password: "", password_confirmation: "" });
      }
    } catch (err: any) {
      error(err.message || "Failed to update password");
    } finally {
      setPasswordLoading(false);
    }
  };

  if (infoFetching) {
    return <div className="p-8 flex justify-center"><Loader2 className="animate-spin text-blue-600" /></div>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Account Settings</h1>
        <p className="text-gray-500 mt-1">Manage your profile information and security preferences.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Info Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md hover:border-gray-200">
          <div className="p-6 border-b border-gray-50 flex items-center gap-3 bg-gradient-to-r from-blue-50/50 to-white">
            <div className="w-10 h-10 rounded-2xl bg-blue-100 flex items-center justify-center text-blue-600 shadow-sm">
              <User size={20} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Profile Information</h2>
          </div>
          
          <form onSubmit={handleInfoSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Name</label>
              <input
                type="text"
                required
                value={infoForm.name}
                onChange={(e) => setInfoForm({ ...infoForm, name: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-gray-800 font-medium"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Email Address</label>
              <input
                type="email"
                required
                value={infoForm.email}
                onChange={(e) => setInfoForm({ ...infoForm, email: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none text-gray-800 font-medium"
              />
            </div>

            <button
              disabled={infoLoading}
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-[0_4px_12px_rgba(37,99,235,0.2)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.3)] active:scale-95"
            >
              {infoLoading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Save Changes
            </button>
          </form>
        </div>

        {/* Password Card */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md hover:border-gray-200">
          <div className="p-6 border-b border-gray-50 flex items-center gap-3 bg-gradient-to-r from-purple-50/50 to-white">
            <div className="w-10 h-10 rounded-2xl bg-purple-100 flex items-center justify-center text-purple-600 shadow-sm">
              <Lock size={20} />
            </div>
            <h2 className="text-lg font-bold text-gray-900">Update Password</h2>
          </div>
          
          <form onSubmit={handlePasswordSubmit} className="p-6 space-y-5">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Password</label>
              <input
                type="password"
                required
                value={passwordForm.current_password}
                onChange={(e) => setPasswordForm({ ...passwordForm, current_password: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all outline-none text-gray-800 font-medium"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={passwordForm.password}
                onChange={(e) => setPasswordForm({ ...passwordForm, password: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all outline-none text-gray-800 font-medium"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Confirm New Password</label>
              <input
                type="password"
                required
                minLength={8}
                value={passwordForm.password_confirmation}
                onChange={(e) => setPasswordForm({ ...passwordForm, password_confirmation: e.target.value })}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-500/10 focus:border-purple-500 transition-all outline-none text-gray-800 font-medium"
              />
            </div>

            <button
              disabled={passwordLoading}
              type="submit"
              className="w-full sm:w-auto px-6 py-2.5 bg-gray-900 hover:bg-gray-800 text-white font-semibold rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-70 shadow-[0_4px_12px_rgba(17,24,39,0.2)] hover:shadow-[0_6px_16px_rgba(17,24,39,0.3)] active:scale-95"
            >
              {passwordLoading ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
              Update Password
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
