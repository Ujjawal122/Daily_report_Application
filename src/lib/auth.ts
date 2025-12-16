import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_KEY!);

export async function getAuthUser(req?: NextRequest) {
  let token: string | undefined;

  /* ------------------------------------------------
     1️⃣ Try Authorization Header (Bearer Token)
  ------------------------------------------------ */
  if (req) {
    const authHeader = req.headers.get("authorization");
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.split(" ")[1];
    }
  }

  /* ------------------------------------------------
     2️⃣ Fallback to Cookie
  ------------------------------------------------ */
  if (!token) {
    token = (await cookies()).get("token")?.value;
  }

  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return {
      id: payload.id as string,
      role: payload.role as string,
    };
  } catch {
    return null;
  }
}
