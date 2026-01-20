import Link from "next/link";
import { db } from "@/db";

type Post = {
  id: number;
  title: string;
  description: string;
  content: string;
  user_id: number;
};

interface PostsResponse {
  posts: Post[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

async function getPosts(
  page: number = 1,
  limit: number = 10,
): Promise<PostsResponse> {
  const offset = (page - 1) * limit;

  const posts = await db
    .selectFrom("posts")
    .selectAll()
    .orderBy("id", "desc")
    .limit(limit)
    .offset(offset)
    .execute();

  const [{ count }] = await db
    .selectFrom("posts")
    .select(db.fn.count<number>("id").as("count"))
    .execute();

  return {
    posts,
    pagination: {
      page,
      limit,
      total: Number(count),
      totalPages: Math.ceil(Number(count) / limit),
    },
  };
}

export default async function Home() {
  const { posts, pagination } = await getPosts(1, 10);

  return (
    <div className="reading-container py-16">
      <header className="mb-16">
        <h1 className="text-4xl font-light tracking-tight text-neutral-900 mb-6">
          Essays
        </h1>
        <p className="text-lg text-neutral-600 max-w-lg">
          Thoughts on design, technology, and the spaces between.
        </p>
      </header>

      <div className="space-y-16">
        {posts.map((post) => (
          <article key={post.id}>
            <Link href={`/posts/${post.id}`}>
              <h2 className="text-2xl font-light tracking-tight text-neutral-900 hover:text-neutral-700 transition-colors mb-3">
                {post.title}
              </h2>
            </Link>
            <p className="text-neutral-600 mb-4 line-clamp-2 leading-relaxed text-base">
              {post.description}
            </p>
            <Link href={`/posts/${post.id}`} className="minimal-link text-sm">
              Continue reading →
            </Link>
          </article>
        ))}

        {posts.length === 0 && (
          <div className="text-center py-24">
            <div className="text-neutral-600 mb-8">No essays yet.</div>
            <Link href="/register" className="minimal-button">
              Begin writing
            </Link>
          </div>
        )}

        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-center pt-12 border-t border-neutral-100">
            <div className="metadata">
              Page {pagination.page} of {pagination.totalPages}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
