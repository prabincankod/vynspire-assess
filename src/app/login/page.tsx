"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useMutate from "@/hooks/useMutate";
import { useAuth } from "@/stores/useAuth";

export default function LoginPage() {
  const [uname, setUname] = useState("");
  const [password, setPassword] = useState("");

  const loginFunction = useMutate<{
    success: boolean;
    message: string;
    token: string;
    user: {
      id: number;
      name: string;
      uname: string;
    };
  }>("/api/auth/login", "POST");
  const auth = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (auth.isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [auth.isAuthenticated, router]);

  if (auth.isAuthenticated) {
    return null;
  }

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-white">
      <div className="reading-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-tight text-neutral-900 mb-4">
            Welcome back
          </h2>
          <p className="text-neutral-600">
            Enter your credentials to continue writing.
          </p>
        </div>

        <div className="max-w-sm mx-auto">
          <form className="space-y-8">
            {loginFunction.error && (
              <div className="border border-neutral-300 p-4 text-sm text-neutral-700">
                {loginFunction.error}
              </div>
            )}

            <div>
              <label
                htmlFor="uname"
                className="block text-sm font-light text-neutral-900 mb-3 metadata"
              >
                Username
              </label>
              <input
                id="uname"
                required
                value={uname}
                onChange={(e) => {
                  setUname(e.target.value);
                }}
                className="minimal-input"
                placeholder="Enter your username"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-light text-neutral-900 mb-3 metadata"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                autoComplete="current-password"
                className="minimal-input"
                placeholder="Enter your password"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={loginFunction.loading}
                className="minimal-button w-full"
                onClick={async (e) => {
                  e.preventDefault();
                  loginFunction.mutate({ uname, password }).then((data) => {
                    if (!data?.success) return;
                    auth.login({ details: data.user, token: data.token });
                    router.push("/dashboard");
                  });
                }}
              >
                {loginFunction.loading ? "Signing in..." : "Continue"}
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-600">
            New to Journal?{" "}
            <a href="/register" className="minimal-link">
              Create an account
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
