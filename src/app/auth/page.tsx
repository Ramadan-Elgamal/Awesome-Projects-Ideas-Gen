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
    <div className="min-h-screen flex items-center justify-center bg-[#0D0D12] text-[#EDEDED] font-inter">
      <div className="w-full max-w-md p-8 bg-[#1A1A24] rounded-[4px] border border-white/10 shadow-xl">
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">
            {isLogin ? "Sign in to Ignite" : "Create an Account"}
          </h1>
          <p className="text-sm text-[#A1A1AA]">
            Save your blueprints to the cloud.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-500/10 border border-red-500/50 rounded text-red-500 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-sm mb-1.5 text-[#A1A1AA]">
                Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] focus:outline-none focus:border-[#00F0FF] transition-colors"
                placeholder="Developer Name"
              />
            </div>
          )}

          <div>
            <label className="block text-sm mb-1.5 text-[#A1A1AA]">
              Email Address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] focus:outline-none focus:border-[#00F0FF] transition-colors"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-1.5 text-[#A1A1AA]">
              Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0D0D12] border border-white/10 rounded-[4px] px-4 py-2.5 text-[#EDEDED] focus:outline-none focus:border-[#00F0FF] transition-colors"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00F0FF] hover:bg-[#00D0DD] text-[#0D0D12] font-semibold py-2.5 px-4 rounded-[4px] transition-colors mt-6 disabled:opacity-50"
          >
            {loading ? "Processing..." : isLogin ? "Sign In" : "Sign Up"}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-[#A1A1AA]">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-[#00F0FF] hover:underline"
          >
            {isLogin ? "Sign up" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}
