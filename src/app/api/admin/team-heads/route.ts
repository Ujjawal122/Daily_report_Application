import { getAuthUser } from "@/lib/auth";
import { dbConnect } from "@/lib/dbConnect";
import { NextRequest,NextResponse } from "next/server";
import User from "@/models/UserModel";

export async function GET() {
  await dbConnect();
  const admin = await getAuthUser();

  if (!admin || admin.role !== "COMPANY_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const teamHeads = await User.find({
    organizationId: admin.organizationId,
    role: "TEAM_HEAD",
    approvalStatus: "APPROVED",
    teamId: { $exists: false }
  }).select("name email");

  return NextResponse.json({ teamHeads });
}
