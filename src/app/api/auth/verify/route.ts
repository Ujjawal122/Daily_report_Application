import { NextResponse,NextRequest } from "next/server";
import User from "@/models/UserModel";
import { dbConnect } from "@/lib/dbConnect";

export async function POST(req:NextRequest) {
    try {
        await dbConnect();
        const {email,code}=await req.json()
        const user=await User.findOne({email:email.toLowerCase().trim()})
        if(!user){
            return NextResponse.json({error:"User is not exists"},{status:404})
        }
        if(user.isVerified){
            return NextResponse.json({error:"User is already Verified"},{status:200})

        }
        if(user.verifyCode!==code){
            return NextResponse.json({message:"Invalid verification Code"},{status:400})

        }
        if(user.verifyCodeExpiry && user.verifyCodeExpiry < new Date()){
            return NextResponse.json({error:"Verification code expired"},{status:400})
        }
        user.isVerified=true;
        user.verifyCode=undefined;
        user.verifyCodeExpiry=undefined;
        await user.save()

        return NextResponse.json({message:"User verified successfully"},{status:200})

    } catch (error:any) {
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
        
    }
    
}