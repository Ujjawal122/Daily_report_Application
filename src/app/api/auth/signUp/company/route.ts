import { NextRequest, NextResponse } from "next/server";
import User from "@/models/UserModel";
import Organization from "@/models/Organization";
import { dbConnect } from "@/lib/dbConnect";
import { generateVerificationCode } from "@/helpers/generateCode";
import { sendVerificationEmail } from "@/lib/mailer";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { name, email, password, organizationName } = await req.json();

    if (!organizationName) {
      return NextResponse.json(
        { error: "Organization name required" },
        { status: 400 }
      );
    }

    const existingOrg = await Organization.findOne({ name: organizationName });
    if (existingOrg) {
      return NextResponse.json(
        { error: "Organization already exists" },
        { status: 400 }
      );
    }

    const verifyCode = generateVerificationCode();

 
    const organization = await Organization.create({
      name: organizationName
    });


    const admin = await User.create({
      name,
      email: email.toLowerCase(),
      password,
      role: "COMPANY_ADMIN",
      organizationId: organization._id,
      approvalStatus: "APPROVED",
      isVerified: false,
      verifyCode,
      verifyCodeExpiry: new Date(Date.now() + 15 * 60 * 1000)
    });

 
    organization.createdBy = admin._id;
    await organization.save();

    await sendVerificationEmail(email, name, verifyCode);

    return NextResponse.json(
      {
        message: "Company admin registered. Verify email.",
        organizationId: organization._id
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("COMPANY ADMIN SIGNUP ERROR ❌", error);

    return NextResponse.json(
      {
        error: "Company admin signup failed",
        details: error.message
      },
      { status: 500 }
    );
  }
}
