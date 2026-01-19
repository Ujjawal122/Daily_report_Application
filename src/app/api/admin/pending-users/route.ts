import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();

    const user = await getAuthUser();

    if (!user) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    if (user.role !== "COMPANY_ADMIN") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const pendingUsers = await User.find({
      organizationId: user.organizationId,
      approvalStatus: "PENDING"
    }).select("-password");

    return NextResponse.json(
      { user: pendingUsers },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch pending users" },
      { status: 500 }
    );
  }
}
