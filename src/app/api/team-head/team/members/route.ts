import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import { getAuthUser } from "@/lib/auth";

export async function GET() {
  try {
    await dbConnect();

    const user = await getAuthUser();

    if (!user || user.role !== "TEAM_HEAD") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const developers = await User.find({
      teamId: user.teamId,
      role: "DEVELOPER",
      organizationId: user.organizationId
    }).select("name email");

    return NextResponse.json({ developers });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch developers" },
      { status: 500 }
    );
  }
}
