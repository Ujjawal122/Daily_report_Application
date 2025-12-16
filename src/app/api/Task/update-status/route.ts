import { NextResponse, NextRequest } from "next/server";
import Task from "@/models/Task";
import { dbConnect } from "@/lib/dbConnect";

export async function PUT(req: NextRequest) {
  try {
    await dbConnect();

    const { taskId, status } = await req.json();

    // Validate fields
    if (!taskId || !status) {
      return NextResponse.json(
        {
          success: false,
          message: "taskId and status are required",
        },
        { status: 400 }
      );
    }

    // Validate allowed statuses
    const allowedStatus = ["PENDING", "IN_PROGRESS", "COMPLETED"];
    if (!allowedStatus.includes(status)) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid status value",
          allowedStatus,
        },
        { status: 400 }
      );
    }

    const task = await Task.findByIdAndUpdate(
      taskId,
      { status },
      { new: true }
    );

    if (!task) {
      return NextResponse.json(
        {
          success: false,
          message: "Task not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "Task status updated successfully",
        task,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Task status update error:", error);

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
