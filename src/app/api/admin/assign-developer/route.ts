import { NextResponse,NextRequest } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import User from "@/models/UserModel";
import Team from "@/models/Team";
import { getAuthUser } from "@/lib/auth";


export async function POST(req:NextRequest) {
    try {
        await dbConnect()
        const admin=await getAuthUser()

        if(!admin||admin.role!=='COMPANY_ADMIN'){
            return NextResponse.json({
                error:"Forbidden"
            },{status:403})

        }

        const {developerId,teamId}=await req.json()

        if(!developerId||!teamId){
            return NextResponse.json({
                error:"Developer and Team are requrired"
            },{status:400})
        }

        const team=await Team.findOne({
            _id:teamId,
            organizationId:admin.organizationId
        })

        if(!team){
            return NextResponse.json({
                error:"Invalid team"
            },{status:404})
        }
        
        const developer=await User.findOne({
            _id:developerId,
            role:"DEVELOPER",
            approvalStatus:"APPROVED",
            organizationId:admin.organizationId
        })
        
        if(!developer){
            return NextResponse.json({
                error:"Invalid develoepr"
            },{status:404})
        }
         developer.teamId = team._id;
    await developer.save();

    return NextResponse.json(
      { message: "Developer assigned to team successfully" },
      { status: 200 }
    );


    } catch (error:any) {
        console.error("ASSIGN DEVELOPER ERROR:", error);
    return NextResponse.json(
      { error: "Failed to assign developer" },
      { status: 500 }
    );
    }
}