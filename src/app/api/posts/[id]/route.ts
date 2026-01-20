import { db } from "@/db";
import { requireAuth } from "@/app/api/_utils/auth";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const post = await db
    .selectFrom("posts")
    .selectAll()
    .where("id", "=", Number(id))
    .executeTakeFirst();

  if (!post) {
    return Response.json(
      {
        success: false,
        message: "Post not found",
      },
      { status: 404 },
    );
  }

  return Response.json({
    success: true,
    data: post,
  });
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = requireAuth(request);
    const { id } = await params;
    const body = await request.json();

    if (body.user_id || body.id) {
      return Response.json(
        {
          success: false,
          message: "id and user_id cannot be edited",
        },
        { status: 400 },
      );
    }

    // Check if post exists
    const post = await db
      .selectFrom("posts")
      .select(["id", "user_id"])
      .where("id", "=", Number(id))
      .executeTakeFirst();

    if (!post) {
      return Response.json(
        {
          success: false,
          message: "Post not found",
        },
        { status: 404 },
      );
    }

    if (post.user_id !== user.id) {
      return Response.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    // Update post
    await db
      .updateTable("posts")
      .set(body)
      .where("id", "=", Number(id))
      .executeTakeFirst();

    // Return updated post
    const updatedPost = await db
      .selectFrom("posts")
      .selectAll()
      .where("id", "=", Number(id))
      .executeTakeFirst();

    return Response.json({
      success: true,
      message: "Post updated successfully",
      data: updatedPost,
    });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const user = requireAuth(request);
    const { id } = await params;

    // Check if post exists
    const post = await db
      .selectFrom("posts")
      .select(["id", "user_id"])
      .where("id", "=", Number(id))
      .executeTakeFirst();

    if (!post) {
      return Response.json(
        {
          success: false,
          message: "Post not found",
        },
        { status: 404 },
      );
    }

    if (post.user_id !== user.id) {
      return Response.json(
        { success: false, message: "Forbidden" },
        { status: 403 },
      );
    }

    // Delete post
    await db
      .deleteFrom("posts")
      .where("id", "=", Number(id))
      .executeTakeFirst();

    return Response.json({
      success: true,
      message: "Post deleted successfully",
    });
  } catch (error) {
    if (error instanceof Response) return error;
    return Response.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    );
  }
}
