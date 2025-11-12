import {connect} from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModal";
import { sendMail } from "@/helpers/mailer";

connect();


export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json();
        const {email} = reqBody;
        if(!email){
            return NextResponse.json({
                message:"Not a valid email"
            },{status:400})
        }
        const user = await User.findOne({email});
        if(!user){
             return NextResponse.json({
                message:"Not a registered user"
            },{status:400})
        }
        const userId = user._id
        const emailType = "RESET_PASSWORD";
     await sendMail({email,emailType,userId});
       return NextResponse.json({
          message:"mail send successfully"
       })

    } catch (error:any) {
        return NextResponse.json({
           message:error.message
        },{status:500})
    }
}