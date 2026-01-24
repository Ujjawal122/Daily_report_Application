import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Team from "@/models/Team";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();

    const user = await getAuthUser();

    if (!user || user.role !== "TEAM_HEAD") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const team = await Team.findOne({
      _id: user.teamId,
      organizationId: user.organizationId
    }).populate("teamHead", "name email");

    return NextResponse.json({ team });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch team" },
      { status: 500 }
    );
  }
}
