import { NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import Team from "@/models/Team";

export async function GET() {
    try {
        await dbConnect()
        const team=await Team.find().populate("headId","name email role")

        return NextResponse.json({success:true,team},{status:200})
    } catch (error:any) {
        return NextResponse.json({ error }, { status: 500 });
    }
}