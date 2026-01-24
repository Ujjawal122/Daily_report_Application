import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextRequest } from "next/server";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_KEY!);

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

  try {
   
    const { payload } = await jwtVerify(token, JWT_SECRET);

 
    await dbConnect();

    const user = await User.findById(payload.userId).select("-password");

    return user || null; 
  } catch {
    return null;
  }
}
