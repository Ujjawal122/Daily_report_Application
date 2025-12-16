import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";
import Task from "@/models/Task";
import { dbConnect } from "@/lib/dbConnect";

/* ---------------- JWT Secret ---------------- */
const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_KEY!
);

export async function POST(req: NextRequest) {
  try {
    await dbConnect();

    /* ---------- 1. Read JWT from cookie ---------- */
    const token = req.cookies.get("token")?.value;
    if (!token) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    /* ---------- 2. Verify JWT ---------- */
    const { payload } = await jwtVerify(token, JWT_SECRET);

    const assignedById = payload.id as string;
    const role = payload.role as string;

    /* ---------- 3. Role guard (TEAM_HEAD only) ---------- */
    if (role !== "TEAM_HEAD") {
      return NextResponse.json(
        { success: false, message: "Forbidden" },
        { status: 403 }
      );
    }

    /* ---------- 4. Read request body ---------- */
    const { title, description, assignedToId } = await req.json();

    if (!title || !description || !assignedToId) {
      return NextResponse.json(
        {
          success: false,
          message: "title, description and assignedToId are required",
        },
        { status: 400 }
      );
    }

    /* ---------- 5. Create task ---------- */
    const task = await Task.create({
      title,
      description,
      assignedById,   // ✅ from JWT
      assignedToId,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Task assigned successfully",
        task,
      },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Task creation error:", error);
    return NextResponse.json(
      { success: false, message: "Internal Server Error" },
      { status: 500 }
    );
  }
}
