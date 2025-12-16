import { NextResponse, NextRequest } from "next/server";
import DailyReport from "@/models/Dailyreport";
import Task from "@/models/Task";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { taskId, userId, progress, blockers, nextPlan } = await req.json();


    if (!taskId || !userId || !progress) {
      return NextResponse.json(
        {
          success: false,
          message: "taskId, userId, and progress are required",
        },
        { status: 400 }
      );
    }


    const taskExists = await Task.findById(taskId);
    if (!taskExists) {
      return NextResponse.json(
        {
          success: false,
          message: "Task not found",
        },
        { status: 404 }
      );
    }

    const userExists = await User.findById(userId);
    if (!userExists) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    if (taskExists.assignedToId.toString() !== userId) {
      return NextResponse.json(
        {
          success: false,
          message: "You are not assigned to this task",
        },
        { status: 403 }
      );
    }

    const report = await DailyReport.create({
      taskId,
      userId,
      progress,
      blockers: blockers || "",
      nextPlan: nextPlan || "",
    });

    return NextResponse.json(
      {
        success: true,
        message: "Daily report created successfully",
        report,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Daily Report Create Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
        error: error.message,
      },
      { status: 500 }
    );
  }
}
