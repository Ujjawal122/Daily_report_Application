import { NextResponse,NextRequest } from "next/server";
import User from "@/models/UserModel";
import Organization from "@/models/Organization";
import { dbConnect } from "@/lib/dbConnect";
import { generateVerificationCode } from "@/helpers/generateCode";
import { sendVerificationEmail } from "@/lib/mailer";

export async function POST(req:NextRequest) {
    try {
        await dbConnect();
        const {name,email,password,organizationName}=await req.json()
        const org=await Organization.findOne({name:organizationName})
        if(!org){
            return NextResponse.json({
                error:"Organization not found"
            },{status:404})
        }
        const verifyCode=generateVerificationCode()
        await User.create({
            name,
            email:email.toLowerCase(),
            password,
            role:"DEVELOPER",
            organizationId:org._id,
            approvalStatus:"PENDING",
            isVerified:false,
            verifyCode,
            verifyCodeExpiry:new Date(Date.now()+15*60*1000)
        })

        await sendVerificationEmail(email,name,verifyCode)
        return NextResponse.json({
            message:"Signup request Submitted.await admin approval"
        },{status:200})
        
    } catch (error:any) {
        return NextResponse.json({
            error:"Failed signup",
            details:error.message
        },{status:500})
    }
}