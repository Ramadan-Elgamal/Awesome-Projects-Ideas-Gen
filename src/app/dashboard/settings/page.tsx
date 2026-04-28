"use client";

import { useState } from "react";
import { useTheme } from "next-themes";
import { authClient } from "@/lib/auth-client";
import { Sun, Moon, Monitor, Bell, Lock, Trash2, AlertTriangle } from "lucide-react";

function SettingsSection({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="bg-notion-white dark:bg-[#252525] border border-black/10 dark:border-white/10 rounded-xl p-6 shadow-[var(--shadow-notion-card)]">
      <div className="mb-5">
        <h2 className="text-[18px] font-bold text-notion-black dark:text-white/90 tracking-[-0.25px]">{title}</h2>
        {description && <p className="text-[14px] text-notion-gray-500 dark:text-white/50 mt-1">{description}</p>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative w-10 h-5 rounded-full transition-colors shrink-0 ${checked ? "bg-notion-blue" : "bg-black/15 dark:bg-white/20"}`}
    >
      <span
        className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm transition-transform duration-200 ${checked ? "translate-x-5" : "translate-x-0"}`}
      />
    </button>
  );
}

const THEME_OPTIONS = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();

  const [notifications, setNotifications] = useState({
    emailDigest: true,
    newFeatures: true,
    tips: false,
  });

  const [passwordForm, setPasswordForm] = useState({ current: "", next: "", confirm: "" });
  const [pwdError, setPwdError] = useState("");
  const [pwdSuccess, setPwdSuccess] = useState(false);
  const [pwdLoading, setPwdLoading] = useState(false);

  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwdError("");
    setPwdSuccess(false);

    if (passwordForm.next !== passwordForm.confirm) {
      setPwdError("New passwords do not match.");
      return;
    }
    if (passwordForm.next.length < 8) {
      setPwdError("Password must be at least 8 characters.");
      return;
    }

    setPwdLoading(true);
    try {
      await authClient.changePassword({
        currentPassword: passwordForm.current,
        newPassword: passwordForm.next,
        revokeOtherSessions: true,
      });
      setPwdSuccess(true);
      setPasswordForm({ current: "", next: "", confirm: "" });
    } catch (err: any) {
      setPwdError(err.message || "Failed to change password.");
    } finally {
      setPwdLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== "DELETE") return;
    setDeleteLoading(true);
    try {
      await authClient.deleteUser();
      window.location.href = "/";
    } catch (err: any) {
      alert(err.message || "Failed to delete account.");
      setDeleteLoading(false);
    }
  };

  const inputClass =
    "w-full bg-[#f6f5f4] dark:bg-[#191919] border border-black/10 dark:border-white/10 rounded-[4px] px-3 py-2 text-[14px] text-notion-black dark:text-white/90 focus:outline-none focus:border-notion-blue focus:ring-1 focus:ring-notion-blue transition-colors placeholder:text-notion-gray-300 dark:placeholder:text-white/30";

  return (
    <div className="p-6 md:p-8 max-w-2xl mx-auto space-y-5">
      <div className="mb-8">
        <h1 className="text-[32px] font-bold text-notion-black dark:text-white/90 tracking-[-1px] mb-1">
          Settings
        </h1>
        <p className="text-[15px] text-notion-gray-500 dark:text-white/50">
          Manage your account preferences.
        </p>
      </div>

      {/* 1. Appearance */}
      <SettingsSection title="Appearance" description="Choose your preferred color theme.">
        <div className="flex gap-3">
          {THEME_OPTIONS.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => setTheme(value)}
              className={`flex-1 flex flex-col items-center gap-2 py-4 rounded-xl border text-[13px] font-semibold transition-all ${
                theme === value
                  ? "border-notion-blue bg-notion-badge-bg dark:bg-notion-badge-text/20 text-notion-blue"
                  : "border-black/10 dark:border-white/10 text-notion-gray-500 dark:text-white/50 hover:border-black/20 dark:hover:border-white/20"
              }`}
            >
              <Icon className="w-5 h-5" />
              {label}
            </button>
          ))}
        </div>
      </SettingsSection>

      {/* 2. Notifications */}
      <SettingsSection title="Notifications" description="Choose what you hear from us.">
        <div className="space-y-4">
          {[
            { key: "emailDigest" as const, label: "Weekly email digest", sub: "A summary of new features and tips" },
            { key: "newFeatures" as const, label: "New feature announcements", sub: "Be the first to know about new tools" },
            { key: "tips" as const, label: "Developer tips", sub: "Occasional tips for building faster" },
          ].map(({ key, label, sub }) => (
            <div key={key} className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[14px] font-semibold text-notion-black dark:text-white/90">{label}</p>
                <p className="text-[12px] text-notion-gray-300 dark:text-white/30">{sub}</p>
              </div>
              <Toggle
                checked={notifications[key]}
                onChange={(v) => setNotifications((n) => ({ ...n, [key]: v }))}
              />
            </div>
          ))}
        </div>
      </SettingsSection>

      {/* 3. Change Password */}
      <SettingsSection title="Change Password" description="Update your account password.">
        <form onSubmit={handlePasswordChange} className="space-y-4">
          {pwdSuccess && (
            <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-500/20 rounded-[4px] text-green-600 dark:text-green-400 text-[13px] font-medium">
              Password updated successfully.
            </div>
          )}
          {pwdError && (
            <div className="p-3 bg-red-50 dark:bg-red-900/20 border border-red-500/20 rounded-[4px] text-red-600 dark:text-red-400 text-[13px] font-medium">
              {pwdError}
            </div>
          )}
          <div>
            <label className="block text-[12px] font-semibold text-notion-gray-500 dark:text-white/50 mb-1.5">Current Password</label>
            <input type="password" value={passwordForm.current} onChange={(e) => setPasswordForm((f) => ({ ...f, current: e.target.value }))} className={inputClass} placeholder="••••••••" required />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-notion-gray-500 dark:text-white/50 mb-1.5">New Password</label>
            <input type="password" value={passwordForm.next} onChange={(e) => setPasswordForm((f) => ({ ...f, next: e.target.value }))} className={inputClass} placeholder="Min. 8 characters" required />
          </div>
          <div>
            <label className="block text-[12px] font-semibold text-notion-gray-500 dark:text-white/50 mb-1.5">Confirm New Password</label>
            <input type="password" value={passwordForm.confirm} onChange={(e) => setPasswordForm((f) => ({ ...f, confirm: e.target.value }))} className={inputClass} placeholder="••••••••" required />
          </div>
          <button
            type="submit"
            disabled={pwdLoading}
            className="bg-notion-blue text-white font-semibold text-[14px] px-5 py-2 rounded-[4px] hover:bg-notion-blue-hover transition-colors disabled:opacity-60"
          >
            {pwdLoading ? "Updating…" : "Update Password"}
          </button>
        </form>
      </SettingsSection>

      {/* 4. Danger Zone */}
      <div className="bg-notion-white dark:bg-[#252525] border border-red-500/30 rounded-xl p-6">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="w-4 h-4 text-red-500" />
          <h2 className="text-[18px] font-bold text-red-600 dark:text-red-400">Danger Zone</h2>
        </div>
        <p className="text-[14px] text-notion-gray-500 dark:text-white/50 mb-5">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>

        {!showDeleteDialog ? (
          <button
            onClick={() => setShowDeleteDialog(true)}
            className="inline-flex items-center gap-2 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 font-semibold text-[14px] px-4 py-2 rounded-[4px] border border-red-500/20 hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            Delete Account
          </button>
        ) : (
          <div className="space-y-3">
            <p className="text-[13px] text-notion-gray-500 dark:text-white/50">
              Type <strong className="text-notion-black dark:text-white/80">DELETE</strong> to confirm.
            </p>
            <input
              type="text"
              value={deleteConfirm}
              onChange={(e) => setDeleteConfirm(e.target.value)}
              className={inputClass}
              placeholder="DELETE"
            />
            <div className="flex gap-2">
              <button
                onClick={handleDeleteAccount}
                disabled={deleteConfirm !== "DELETE" || deleteLoading}
                className="bg-red-600 text-white font-semibold text-[14px] px-4 py-2 rounded-[4px] hover:bg-red-700 transition-colors disabled:opacity-50"
              >
                {deleteLoading ? "Deleting…" : "Confirm Delete"}
              </button>
              <button
                onClick={() => { setShowDeleteDialog(false); setDeleteConfirm(""); }}
                className="text-notion-gray-500 dark:text-white/50 font-semibold text-[14px] px-4 py-2 rounded-[4px] hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
