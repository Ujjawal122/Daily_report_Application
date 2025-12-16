import { NextResponse, NextRequest } from "next/server";
import Task from "@/models/Task";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { userId } = await req.json();

  
    if (!userId) {
      return NextResponse.json(
        { success: false, message: "userId is required" },
        { status: 400 }
      );
    }

  
    const tasks = await Task.find({ assignedToId: userId })
      .populate("assignedById", "name email role") 
      .sort({ createdAt: -1 }); 

    return NextResponse.json(
      {
        success: true,
        count: tasks.length,
        tasks,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Error fetching tasks:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error", error: error.message },
      { status: 500 }
    );
  }
}
