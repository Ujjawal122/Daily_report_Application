import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Task from "@/models/Task";
import { getAuthUser } from "@/lib/auth";

export async function PATCH(req: Request) {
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

    const { taskId, status } = await req.json();

    if (!["PENDING", "IN_PROGRESS", "COMPLETED"].includes(status)) {
      return NextResponse.json(
        { error: "Invalid status" },
        { status: 400 }
      );
    }

    const task = await Task.findOneAndUpdate(
      {
        _id: taskId,
        organizationId: authUser.organizationId,
        teamId: authUser.teamId
      },
      { status },
      { new: true }
    );

    if (!task) {
      return NextResponse.json(
        { error: "Task not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        message: "Task status updated",
        task
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Status update failed" },
      { status: 500 }
    );
  }
}
