import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import DailyReport from "@/models/Dailyreport";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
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
    if (authUser.role !== "DEVELOPER") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const reports = await DailyReport.find({
      userId: authUser._id,
      organizationId: authUser.organizationId
    })
      .populate("taskId", "title")
      .sort({ date: -1 });

    return NextResponse.json(
      { reports },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch reports" },
      { status: 500 }
    );
  }
}
