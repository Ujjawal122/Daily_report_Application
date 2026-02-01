import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";

export async function getAuthUser(req?: NextRequest) {
  let token: string | undefined;

  if (req) {
    const authHeader = req.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  if (!token) {
    token = (await cookies()).get("token")?.value;
  }

  if (!token) return null;

  const jwtKey = process.env.JWT_KEY;
  if (!jwtKey) {
    throw new Error("JWT_KEY is missing");
  }

  const JWT_SECRET = new TextEncoder().encode(jwtKey);

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);

    await dbConnect();

    const user = await User.findById(payload.userId).select("-password");
    return user || null;
  } catch {
    return null;
  }
}
