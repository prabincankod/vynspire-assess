import bcrypt from "bcrypt";
import { db } from "@/db";

export async function POST(request: Request) {
  try {
    const data = await request.json();

    if (!data.password || !data.uname || !data.name) {
      return Response.json(
        {
          success: false,
          message: "Username and password are required",
        },
        { status: 400 },
      );
    }

    data.password = await bcrypt.hash(data.password, 10);

    await db.insertInto("users").values(data).executeTakeFirst();

    return Response.json({
      success: true,
      message: "User Registered Successfully",
    });
  } catch (error) {
    return Response.json({
      success: false,
      message: "server error",
    });
  }
}
