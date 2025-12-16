import { NextResponse,NextRequest } from "next/server";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";
import jwt from "jsonwebtoken"

export async function POST(req:NextRequest){
    try {
        await dbConnect()

        const{token,newPassword}=await req.json()
        const decode=jwt.verify(token,process.env.JWT_KEY!) as {userId:string}

        const user=await User.findOne({
            _id:decode.userId,
            resetPasswordToken:token,
            resetPasswordExpiry:{$gt:Date.now()}

        })

        if(!user){
            return NextResponse.json({
                error:"Invalid or expired token"
            },{status:400})
        }
        user.password=newPassword;
        user.resetPasswordToken=null;
        user.resetPasswordExpiry=null

        await user.save()
        return NextResponse.json({
            message:"Password reset successful"
        },{status:200})


    } catch (error:any) {
        console.log("Password reset error",error);
        return NextResponse.json({
            error:"Internal server error"
        },{status:500})
        
    }
}