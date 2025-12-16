import Team from "@/models/Team";
import { NextResponse, NextRequest } from "next/server";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    const { name } = await req.json();


    const existingTeam = await Team.findOne({ name });

    if (existingTeam) {
      return NextResponse.json(
        { success: false, message: "Team already exists", team: existingTeam },
        { status: 409 }
      );
    }

 
    const team = await Team.create({ name });

    return NextResponse.json(
      {
        success: true,
        message: "Team created successfully",
        teamId: team._id,
        team,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Create team error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
