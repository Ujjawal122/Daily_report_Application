// /api/dashboard/team-head/route.ts
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { getAuthUser } from "@/lib/auth";
import Team from "@/models/Team";
import User from "@/models/UserModel";
import Task from "@/models/Task";

export async function GET() {
  await dbConnect();
  const user = await getAuthUser();

  if (!user || user.role !== "TEAM_HEAD") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const team = await Team.findById(user.teamId);
  const developers = await User.find({
    teamId: user.teamId,
    role: "DEVELOPER"
  }).select("name email");

  const tasks = await Task.find({
    teamId: user.teamId
  }).populate("assignedToId", "name");

  return NextResponse.json({ team, developers, tasks });
}
