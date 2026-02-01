import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import DailyReport from "@/models/Dailyreport";
import Task from "@/models/Task";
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
    if (authUser.role !== "DEVELOPER") {
      return NextResponse.json(
        { error: "Forbidden" },
        { status: 403 }
      );
    }

    const { taskId, progress, blockers, nextPlan } = await req.json();

    // ensure task belongs to developer
    const task = await Task.findOne({
      _id: taskId,
      assignedToId: authUser._id,
      organizationId: authUser.organizationId
    });

    if (!task) {
      return NextResponse.json(
        { error: "Invalid task" },
        { status: 400 }
      );
    }

    const report = await DailyReport.create({
      organizationId: authUser.organizationId,
      teamId: task.teamId,
      taskId,
      userId: authUser._id,
      progress,
      blockers,
      nextPlan
    });

    return NextResponse.json(
      {
        message: "Daily report submitted",
        report
      },
      { status: 200 }
    );
  } catch (error: any) {
    // unique index protection
    if (error.code === 11000) {
      return NextResponse.json(
        { error: "Daily report already submitted for today" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to submit daily report" },
      { status: 500 }
    );
  }
}
