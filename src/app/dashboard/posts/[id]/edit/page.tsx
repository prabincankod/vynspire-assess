"use client";

import MDEditor from "@uiw/react-md-editor";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "@/stores/useAuth";

type Post = {
  id: number;
  title: string;
  description: string;
  content: string;
  user_id: number;
};

export default function EditPostPage() {
  const router = useRouter();
  const params = useParams<{ id: string }>();
  const id = params?.id;
  const token = useAuth((state) => state.whoami?.token);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setError(null);
    fetch(`/api/posts/${id}`)
      .then(async (res) => {
        if (!res.ok) throw new Error(await res.text());
        const json = (await res.json()) as { success: boolean; data: Post };
        setTitle(json.data.title ?? "");
        setDescription(json.data.description ?? "");
        setContent(json.data.content ?? "");
      })
      .catch((e) => {
        setError(e instanceof Error ? e.message : "Failed to load post");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const submit = async () => {
    if (!id || !token) return;
    setSaving(true);
    setError(null);
    try {
      const res = await fetch(`/api/posts/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ title, description, content }),
      });
      if (!res.ok) throw new Error(await res.text());
      router.push("/dashboard");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to update post");
    } finally {
      setSaving(false);
    }
  };

  if (!id) return null;

  return (
    <div className="border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-xl font-semibold text-black">Edit Post</h2>
        <p className="text-sm text-gray-600 mt-1">
          Update your post content and details
        </p>
      </div>

      {loading ? (
        <div className="text-center py-8">
          <div className="text-sm text-gray-600">Loading post...</div>
        </div>
      ) : (
        <>
          {error ? (
            <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
              {error}
            </div>
          ) : null}

          <div className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="title"
                className="block text-sm font-medium text-gray-900"
              >
                Title
              </label>
              <input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors"
                placeholder="Enter your post title"
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="description"
                className="block text-sm font-medium text-gray-900"
              >
                Description
              </label>
              <input
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="block w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-colors"
                placeholder="Brief description of your post"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-900">
                Content (Markdown)
              </label>
              <div className="rounded-lg border border-gray-300 bg-white overflow-hidden">
                <MDEditor
                  value={content}
                  onChange={(val) => setContent(val || "")}
                  height={400}
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200">
              <button
                type="button"
                className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={() => router.push("/dashboard")}
              >
                Cancel
              </button>
              <button
                type="button"
                className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                disabled={saving}
                onClick={submit}
              >
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
