"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/stores/useAuth";
import PrivateRoute from "./PrivateRoute";

export default function ProtectedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const logout = useAuth((state) => state.logout);
  const whoami = useAuth((state) => state.whoami);

  const handleLogout = () => {
    logout();
    router.replace("/login");
  };

  return (
    <PrivateRoute>
      <div className="reading-container py-8">
        <header className="mb-12 border-b border-neutral-100 pb-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-light tracking-tight text-neutral-900">
                Studio
              </h1>
              <p className="text-sm text-neutral-600 mt-1">
                Your writing space
              </p>
              <div className="mt-3 metadata">
                Signed in as {whoami?.details?.uname}
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-3">
              <Link
                href="/dashboard"
                className="minimal-button-secondary text-sm"
              >
                Essays
              </Link>
              <Link
                href="/dashboard/posts/new"
                className="minimal-button text-sm"
              >
                Write
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="minimal-link text-sm"
              >
                Leave
              </button>
            </nav>
          </div>
        </header>

        <main>{children}</main>
      </div>
    </PrivateRoute>
  );
}
