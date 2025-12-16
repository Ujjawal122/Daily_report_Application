import { NextResponse, NextRequest } from "next/server";
import Team from "@/models/Team";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { teamId, headId } = await req.json();

    if (!teamId || !headId) {
      return NextResponse.json(
        {
          success: false,
          message: "teamId and headId are required",
        },
        { status: 400 }
      );
    }

    const teamExists = await Team.findById(teamId);
    if (!teamExists) {
      return NextResponse.json(
        {
          success: false,
          message: "Team not found",
        },
        { status: 404 }
      );
    }


    const headUser = await User.findById(headId);
    if (!headUser) {
      return NextResponse.json(
        {
          success: false,
          message: "Head user not found",
        },
        { status: 404 }
      );
    }

    if (headUser.role !== "TEAM_HEAD") {
      return NextResponse.json(
        {
          success: false,
          message: "User is not a Team Head",
        },
        { status: 400 }
      );
    }

    const updatedTeam = await Team.findByIdAndUpdate(
      teamId,
      { headId },
      { new: true }
    );

    return NextResponse.json(
      {
        success: true,
        message: "Team head assigned successfully",
        team: updatedTeam,
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Assign head error:", error);

    return NextResponse.json(
      { success: false, error: error.message || "Server error" },
      { status: 500 }
    );
  }
}
