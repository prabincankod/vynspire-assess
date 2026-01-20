"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import useMutate from "@/hooks/useMutate";
import { useAuth } from "@/stores/useAuth";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [uname, setUname] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const auth = useAuth();

  const registerFunction = useMutate("/api/auth/register", "POST");

  useEffect(() => {
    if (auth.isAuthenticated) {
      router.replace("/dashboard");
    }
  }, [auth.isAuthenticated, router]);

  if (auth.isAuthenticated) {
    return null;
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = await registerFunction.mutate({ uname, name, password });
    if (result && (result as any).success) {
      router.push("/login");
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center px-6 py-12 lg:px-8 bg-white">
      <div className="reading-container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-light tracking-tight text-neutral-900 mb-4">
            Begin writing
          </h2>
          <p className="text-neutral-600">
            Create your account to start sharing your thoughts.
          </p>
        </div>

        <div className="max-w-sm mx-auto">
          <form className="space-y-8" onSubmit={handleSubmit}>
            {registerFunction.error && (
              <div className="border border-neutral-300 p-4 text-sm text-neutral-700">
                {registerFunction.error}
              </div>
            )}

            <div>
              <label
                htmlFor="name"
                className="block text-sm font-light text-neutral-900 mb-3 metadata"
              >
                Name
              </label>
              <input
                id="name"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                }}
                className="minimal-input"
                placeholder="Enter your name"
              />
            </div>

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
                placeholder="Choose a username"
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
                name="password"
                required
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                autoComplete="new-password"
                className="minimal-input"
                placeholder="Create a password"
              />
            </div>

            <div>
              <button
                type="submit"
                disabled={registerFunction.loading}
                className="minimal-button w-full"
              >
                {registerFunction.loading ? "Creating..." : "Create account"}
              </button>
            </div>
          </form>

          <p className="mt-8 text-center text-sm text-neutral-600">
            Already have an account?{" "}
            <a href="/login" className="minimal-link">
              Sign in
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
