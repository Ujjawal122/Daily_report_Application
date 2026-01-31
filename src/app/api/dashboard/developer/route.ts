// /api/dashboard/developer/route.ts
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { getAuthUser } from "@/lib/auth";
import Task from "@/models/Task";
import DailyReport from "@/models/Dailyreport";

export async function GET() {
  await dbConnect();
  const user = await getAuthUser();

  if (!user || user.role !== "DEVELOPER") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const tasks = await Task.find({
    assignedToId: user._id
  });

  const reports = await DailyReport.find({
    userId: user._id
  }).sort({ createdAt: -1 });

  return NextResponse.json({ tasks, reports });
}
