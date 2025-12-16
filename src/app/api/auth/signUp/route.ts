import { NextResponse, NextRequest } from "next/server";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";
import { generateVerificationCode } from "@/helpers/generateCode";
import { sendVerificationEmail } from "@/lib/mailer";

const VALID_ROLES = ["COMPANY_ADMIN", "TEAM_HEAD", "DEVELOPER"];

export async function POST(request: NextRequest) {
  try {
    await dbConnect();

    const { name, email, password, role } = await request.json();

  
    const normalizedEmail = email.trim().toLowerCase();

    const normalizedRole = role?.toUpperCase() || "DEVELOPER";

    if (!VALID_ROLES.includes(normalizedRole)) {
      return NextResponse.json(
        { error: "Invalid role provided" },
        { status: 400 }
      );
    }

    
    const existingUser = await User.findOne({ email: normalizedEmail });
    if (existingUser) {
      return NextResponse.json(
        { error: "User already exists" },
        { status: 400 }
      );
    }

    const verifyCode = generateVerificationCode();
    const verifyCodeExpiry = new Date(Date.now() + 15 * 60 * 1000);

    const newUser = new User({
      name,
      email: normalizedEmail,
      password,
      role: normalizedRole,
      verifyCode,
      verifyCodeExpiry,
      isVerified: false,
    });

    await newUser.save();

    await sendVerificationEmail(
      normalizedEmail,
      name,
      verifyCode
    );

    return NextResponse.json(
      {
        message: "User registered successfully. Please verify your email.",
        userId: newUser._id,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Signup error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
