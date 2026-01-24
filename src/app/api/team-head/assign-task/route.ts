import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import Task from "@/models/Task";
import { getAuthUser } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    await dbConnect();

    const authUser = await getAuthUser();

    // 🔐 Authentication
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // 🔐 Role
    if (authUser.role !== "TEAM_HEAD") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // 🔐 Team guard (IMPORTANT)
    if (!authUser.teamId) {
      return NextResponse.json(
        { error: "You are not assigned to any team" },
        { status: 400 }
      );
    }

    const { title, description, assignedToId, dueDate } = await req.json();

    if (!title || !assignedToId) {
      return NextResponse.json(
        { error: "Title and developer are required" },
        { status: 400 }
      );
    }

    // ✅ Validate developer
    const developer = await User.findOne({
      _id: assignedToId,
      role: "DEVELOPER",
      approvalStatus: "APPROVED",
      organizationId: authUser.organizationId,
      teamId: authUser.teamId
    });

    if (!developer) {
      return NextResponse.json(
        { error: "Developer not eligible for assignment" },
        { status: 400 }
      );
    }

   
    const task = await Task.create({
      title,
      description,
      organizationId: authUser.organizationId,
      teamId: authUser.teamId,
      assignedById: authUser._id,
      assignedToId,
      dueDate: dueDate ? new Date(dueDate) : undefined
    });

    return NextResponse.json(
      { message: "Task assigned successfully", task },
      { status: 200 }
    );
  } catch (error) {
    console.error("ASSIGN TASK ERROR:", error);
    return NextResponse.json(
      { error: "Task assignment failed" },
      { status: 500 }
    );
  }
}
