"use client";

import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      if (isLogin) {
        const { data, error } = await authClient.signIn.email({
          email,
          password,
        });
        if (error) throw error;
        router.push("/");
      } else {
        const { data, error } = await authClient.signUp.email({
          email,
          password,
          name,
        });
        if (error) throw error;
        router.push("/");
      }
    } catch (err: any) {
      setError(err.message || "An error occurred during authentication.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-56px)] flex items-center justify-center bg-notion-warm-white dark:bg-[#191919]">
      <div className="w-full max-w-[420px] p-8 bg-notion-white dark:bg-[#202020] rounded-xl border border-black/10 dark:border-white/10 shadow-[var(--shadow-notion-card)]">
        <div className="text-center mb-8">
          <h1 className="text-[26px] font-bold text-notion-black dark:text-white/90 mb-2 tracking-[-0.625px]">
            {isLogin ? "Sign in to Ignite" : "Create an Account"}
          </h1>
          <p className="text-[16px] text-notion-gray-500 dark:text-white/60 font-normal">
            Save your blueprints to the cloud.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-500/20 dark:border-red-500/30 rounded-[4px] text-red-600 dark:text-red-400 text-[14px] font-medium">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {!isLogin && (
            <div>
              <label className="block text-[14px] font-semibold text-notion-gray-500 dark:text-white/60 mb-2">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white dark:bg-[#191919] border border-black/10 dark:border-white/10 rounded-[4px] px-3 py-2 text-[15px] text-notion-black dark:text-white/90 shadow-[var(--shadow-notion-input)] focus:outline-none focus:border-notion-blue focus:ring-1 focus:ring-notion-blue transition-colors placeholder:text-notion-gray-300 dark:placeholder:text-white/40"
                placeholder="Developer Name"
              />
            </div>
          )}

          <div>
            <label className="block text-[14px] font-semibold text-notion-gray-500 dark:text-white/60 mb-2">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-white dark:bg-[#191919] border border-black/10 dark:border-white/10 rounded-[4px] px-3 py-2 text-[15px] text-notion-black dark:text-white/90 shadow-[var(--shadow-notion-input)] focus:outline-none focus:border-notion-blue focus:ring-1 focus:ring-notion-blue transition-colors placeholder:text-notion-gray-300 dark:placeholder:text-white/40"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-[14px] font-semibold text-notion-gray-500 dark:text-white/60 mb-2">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-white dark:bg-[#191919] border border-black/10 dark:border-white/10 rounded-[4px] px-3 py-2 text-[15px] text-notion-black dark:text-white/90 shadow-[var(--shadow-notion-input)] focus:outline-none focus:border-notion-blue focus:ring-1 focus:ring-notion-blue transition-colors placeholder:text-notion-gray-300 dark:placeholder:text-white/40"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-notion-blue hover:bg-notion-blue-hover text-white font-semibold py-2 px-4 rounded-[4px] transition-all active:scale-95 shadow-sm mt-8 disabled:opacity-70 disabled:active:scale-100 text-[15px]"
          >
            {loading ? "Processing..." : isLogin ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <div className="mt-8 text-center text-[14px] text-notion-gray-500 dark:text-white/60 font-medium">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-notion-blue hover:underline"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}
