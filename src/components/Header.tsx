"use client";

import Link from "next/link";
import { useAuth } from "@/stores/useAuth";

export default function Header() {
  const whoami = useAuth((s) => s.whoami);
  const isAuthenticated = useAuth((s) => s.isAuthenticated);

  return (
    <header className="border-b border-neutral-100 bg-white">
      <div className="reading-container py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-lg font-light tracking-tight text-neutral-900 hover:text-neutral-600 transition-colors"
            >
              Journal
            </Link>
            <nav className="flex items-center gap-6">
              <Link href="/" className="minimal-link text-sm">
                Essays
              </Link>
              {isAuthenticated && (
                <Link href="/dashboard" className="minimal-link text-sm">
                  Studio
                </Link>
              )}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <div className="flex items-center gap-4">
                <span className="metadata">{whoami?.details?.uname}</span>
                <Link href="/dashboard" className="minimal-link text-sm">
                  Write
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link href="/login" className="minimal-link text-sm">
                  Sign in
                </Link>
                <Link
                  href="/register"
                  className="minimal-button text-sm px-4 py-1.5"
                >
                  Begin
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
