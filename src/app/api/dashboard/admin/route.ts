// /api/dashboard/admin/route.ts
import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { getAuthUser } from "@/lib/auth";
import Team from "@/models/Team";
import User from "@/models/UserModel";

export async function GET() {
  await dbConnect();
  const admin = await getAuthUser();

  if (!admin || admin.role !== "COMPANY_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const teams = await Team.find({
    organizationId: admin.organizationId
  }).populate("teamHead", "name");

  const teamsWithCounts = await Promise.all(
    teams.map(async (team) => ({
      _id: team._id,
      name: team.name,
      teamHead: team.teamHead,
      developerCount: await User.countDocuments({
        teamId: team._id,
        role: "DEVELOPER"
      })
    }))
  );

  return NextResponse.json({
    organizationId: admin.organizationId,
    teams: teamsWithCounts
  });
}
