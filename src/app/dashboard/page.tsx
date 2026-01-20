"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/stores/useAuth";

type Post = {
  id: number;
  title: string;
  description: string;
  content: string;
  user_id: number;
};

export default function DashboardHome() {
  const whoami = useAuth((state) => state.whoami);
  const token = whoami?.token;
  const userId = whoami?.details?.id;

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([]);

  const fetchMine = async () => {
    if (!userId) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/posts?user_id=${userId}&page=1&limit=50`);
      if (!res.ok) throw new Error(await res.text());
      const json = (await res.json()) as { success: boolean; data: Post[] };
      setPosts(json.data ?? []);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userId]);

  const deletePost = async (id: number) => {
    if (!token) return;
    const res = await fetch(`/api/posts/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) {
      const text = await res.text();
      setError(text || "Delete failed");
      return;
    }
    await fetchMine();
  };

  return (
    <div>
      <div className="mb-8 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-light tracking-tight text-neutral-900">
            Your Essays
          </h2>
          <p className="text-sm text-neutral-600 mt-1">
            Thoughts you've shared with the world.
          </p>
        </div>
        <button
          type="button"
          className="minimal-button-secondary text-sm"
          onClick={fetchMine}
        >
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="text-sm text-neutral-600">Loading...</div>
        </div>
      ) : error ? (
        <div className="border border-neutral-200 p-4 text-sm text-neutral-700 mb-6">
          {error}
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((p) => (
            <div
              key={p.id}
              className="border-b border-neutral-100 pb-6 last:border-b-0"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg font-light tracking-tight text-neutral-900 mb-2">
                    {p.title}
                  </h3>
                  <p className="text-sm text-neutral-600 line-clamp-2 leading-relaxed">
                    {p.description}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  <Link
                    href={`/posts/${p.id}`}
                    className="minimal-link text-sm"
                  >
                    Read
                  </Link>
                  <Link
                    href={`/dashboard/posts/${p.id}/edit`}
                    className="minimal-link text-sm"
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="minimal-link text-sm text-neutral-500 hover:text-neutral-700"
                    onClick={() => deletePost(p.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
          {posts.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-neutral-600 mb-8 text-base">
                No essays yet.
              </div>
              <Link href="/dashboard/posts/new" className="minimal-button">
                Write your first essay
              </Link>
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
