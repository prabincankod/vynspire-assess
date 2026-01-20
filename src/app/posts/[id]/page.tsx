import { marked } from "marked";
import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/db";

type Post = {
  id: number;
  title: string;
  description: string;
  content: string;
  user_id: number;
};

interface PostPageProps {
  params: Promise<{ id: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  if (!id) {
    notFound();
  }

  const post = await db
    .selectFrom("posts")
    .selectAll()
    .where("id", "=", Number(id))
    .executeTakeFirst();

  if (!post) {
    notFound();
  }

  return (
    <div className="reading-container py-16">
      <div className="mb-12">
        <Link href="/" className="minimal-link text-sm flex items-center gap-1">
          ← Essays
        </Link>
      </div>

      <article>
        <header className="mb-12">
          <h1 className="text-4xl font-light tracking-tight text-neutral-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <p className="text-lg text-neutral-600 leading-relaxed max-w-2xl">
            {post.description}
          </p>
        </header>

        <div className="prose">
          <div
            dangerouslySetInnerHTML={{ __html: marked(post.content || "") }}
          />
        </div>
      </article>
    </div>
  );
}
