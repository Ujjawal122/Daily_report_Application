import { NextResponse,NextRequest } from "next/server";
import DailyReport from "@/models/Dailyreport";
import Task from "@/models/Task";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { taskId } = await req.json();

 
    if (!taskId) {
      return NextResponse.json(
        {
          success: false,
          message: "taskId is required",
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

   
    const reports = await DailyReport.find({ taskId })
      .populate("userId", "name email role") 
      .sort({ createdAt: -1 }); 

    return NextResponse.json(
      {
        success: true,
        taskId,
        count: reports.length,
        reports,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Get Daily Reports Error:", error);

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
