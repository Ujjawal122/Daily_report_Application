import { NextResponse,NextRequest } from "next/server";
import Team from "@/models/Team";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";
import { getAuthUser } from "@/lib/auth";

export async function POST(req:NextRequest) {
    try {
        await dbConnect();
        const admin=await getAuthUser();
        if(!admin){
            return NextResponse.json({error:"Unauthorized"},{status:401})
        }
        if(admin.role!=="COMPANY_ADMIN"){
            return NextResponse.json({
                error:"Forbidden"
            },{status:403})
        }
        const {name,teamHeadId}=await req.json()
        const teamHead=await User.findOne({
            _id:teamHeadId,
            role:"TEAM_HEAD",
            approvalStatus:"APPROVED",
            organizationId:admin.organizationId
        })
        if(!teamHead){
            return NextResponse.json(
        { error: "Invalid team head" },
        { status: 400 }
      );
     }

     const team=await Team.create({
        name,
        organizationId:admin.organizationId,
        teamHead:teamHead._id
     })
     teamHead.teamId=team._id
     await teamHead.save()

     return NextResponse.json({
        message:"Team created Successfully",team
     },{status:201})



    } catch (error:any) {
        return NextResponse.json({
            error:"Failed to create team"
        },{status:500})
    }


}


export async function GET() {
  try {
    await dbConnect();

    const admin = await getAuthUser();

    if (!admin || admin.role !== "COMPANY_ADMIN") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const teams = await Team.find({
      organizationId: admin.organizationId
    }).populate("teamHead", "name email");

    return NextResponse.json({ teams });
  } catch {
    return NextResponse.json(
      { error: "Failed to fetch teams" },
      { status: 500 }
    );
  }
}