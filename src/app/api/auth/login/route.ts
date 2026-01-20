import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { db } from "@/db";

const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_key";

export async function POST(request: Request) {
  try {
    const { uname, password } = await request.json();

    if (!uname || !password) {
      return Response.json(
        {
          success: false,
          message: "Username and password are required",
        },
        { status: 400 },
      );
    }

    const user = await db
      .selectFrom("users")
      .selectAll()
      .where("uname", "=", uname)
      .executeTakeFirst();

    if (!user) {
      return Response.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 },
      );
    }

    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return Response.json(
        {
          success: false,
          message: "Invalid credentials",
        },
        { status: 401 },
      );
    }

    const token = jwt.sign(
      {
        id: user.id,
        uname: user.uname,
      },
      JWT_SECRET,
      {
        expiresIn: "7d",
      },
    );

    // @ts-ignore
    delete user.password;

    return Response.json({
      success: true,
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    return Response.json(
      {
        success: false,
        message: "Server error",
      },
      { status: 500 },
    );
  }
}
