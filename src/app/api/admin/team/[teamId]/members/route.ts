import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import { getAuthUser } from "@/lib/auth";

export async function GET(
  req: Request,
  { params }: { params: { teamId: string } }
) {
  try {
    await dbConnect();

    const admin = await getAuthUser();

    if (!admin || admin.role !== "COMPANY_ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const developers = await User.find({
      teamId: params.teamId,
      role: "DEVELOPER",
      organizationId: admin.organizationId
    }).select("name email");

    return NextResponse.json({ developers });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch team members" },
      { status: 500 }
    );
  }
}
