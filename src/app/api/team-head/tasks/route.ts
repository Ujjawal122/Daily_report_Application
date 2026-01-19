import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Task from "@/models/Task";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();

    const authUser = await getAuthUser();

    // 🔐 Authentication check
    if (!authUser) {
      return NextResponse.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    // 🔐 Role check
    if (authUser.role !== "TEAM_HEAD") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const tasks = await Task.find({
      organizationId: authUser.organizationId,
      teamId: authUser.teamId
    })
      .populate("assignedToId", "name email")
      .sort({ createdAt: -1 });

    return NextResponse.json(
      { tasks },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch tasks" },
      { status: 500 }
    );
  }
}
