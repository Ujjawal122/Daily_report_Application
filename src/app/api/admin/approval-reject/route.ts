import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import { getAuthUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const authUser = await getAuthUser();

    // 🔐 Auth check
    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 🔐 Role check
    if (authUser.role !== "COMPANY_ADMIN") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const { userId, action } = await req.json();

    if (!["APPROVED", "REJECTED"].includes(action)) {
      return NextResponse.json(
        { error: "Invalid action" },
        { status: 400 }
      );
    }

    const user = await User.findOne({
      _id: userId,
      organizationId: authUser.organizationId,
      approvalStatus: "PENDING"
    });

    if (!user) {
      return NextResponse.json(
        { error: "User not found or already processed" },
        { status: 404 }
      );
    }

    user.approvalStatus = action;

    if (action === "REJECTED") {
      user.teamId = undefined;
    }

    await user.save();

    return NextResponse.json(
      { message: `User ${action.toLowerCase()} successfully` },
      { status: 200 }
    );

  } catch (error) {
    return NextResponse.json(
      { error: "Approval action failed" },
      { status: 500 }
    );
  }
}
