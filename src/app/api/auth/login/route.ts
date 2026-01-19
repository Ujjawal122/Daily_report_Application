import { NextRequest, NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";
import { cookies } from "next/headers";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const user = await User.findOne({
      email: email.toLowerCase()
    });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (!user.isVerified) {
      return NextResponse.json(
        { error: "Please verify your email first" },
        { status: 403 }
      );
    }

    if (user.approvalStatus !== "APPROVED") {
      return NextResponse.json(
        { error: "Waiting for organization approval" },
        { status: 403 }
      );
    }

    // 🔑 JWT PAYLOAD (MATCHES getAuthUser)
    const tokenPayload = {
      userId: user._id,
      role: user.role,
      organizationId: user.organizationId,
      teamId: user.teamId || null
    };

    const token = jwt.sign(tokenPayload, process.env.JWT_KEY!, {
      expiresIn: "7d"
    });

    // ✅ SET HTTP-ONLY COOKIE
    (await cookies()).set("token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/"
    });

    return NextResponse.json(
      {
        message: "Login successful",
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          role: user.role
        }
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("LOGIN ERROR ❌", error);

    return NextResponse.json(
      { error: "Login failed" },
      { status: 500 }
    );
  }
}
