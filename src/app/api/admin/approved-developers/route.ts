import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();

    const admin = await getAuthUser();

    if (!admin || admin.role !== "COMPANY_ADMIN") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    // 🔑 ONLY approved developers WITHOUT team
    const developers = await User.find({
      role: "DEVELOPER",
      approvalStatus: "APPROVED",
      organizationId: admin.organizationId,
      teamId: { $exists: false }
    }).select("name email");

    return NextResponse.json(
      { developers },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch developers" },
      { status: 500 }
    );
  }
}
