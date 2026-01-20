import { db } from "@/db";
import { requireAuth } from "@/app/api/_utils/auth";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const page = Math.max(Number(searchParams.get("page")) || 1, 1);
  const limit = Math.max(Number(searchParams.get("limit")) || 10, 1);
  const offset = (page - 1) * limit;
  const user_id = Number(searchParams.get("user_id")) ?? "*";

  let posts = db.selectFrom("posts").selectAll().limit(limit).offset(offset);

  if (user_id > 0) {
    posts = posts.where("user_id", "=", user_id);
  }

  const [{ count }] = await db
    .selectFrom("posts")
    .select(db.fn.count<number>("id").as("count"))
    .execute();

  return Response.json({
    success: true,
    meta: {
      page,
      limit,
      total: Number(count),
      totalPages: Math.ceil(Number(count) / limit),
    },
    data: await posts.execute(),
  });
}

export async function POST(request: Request) {
  try {
    const user = requireAuth(request);
    const body = await request.json();

    const title = String(body?.title ?? "").trim();
    const description = String(body?.description ?? "").trim();
    const content = String(body?.content ?? "").trim();

    if (!title || !description || !content) {
      return Response.json(
        {
          success: false,
          message: "title, description, and content are required",
        },
        { status: 400 },
      );
    }

    const inserted = await db
      .insertInto("posts")
      .values({
        title,
        description,
        content,
        user_id: user.id,
      })
      .executeTakeFirst();

    const insertedId = Number(
      // mysql2 returns insertId; kysely types are dialect-dependent
      // @ts-ignore
      inserted?.insertId ?? 0,
    );

    const post =
      insertedId > 0
        ? await db
            .selectFrom("posts")
            .selectAll()
            .where("id", "=", insertedId)
            .executeTakeFirst()
        : null;

    return Response.json({
      success: true,
      message: "Post created successfully",
      data: post,
    });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json(
      { success: false, message: "Server error" },
      { status: 500 },
    );
  }
}
