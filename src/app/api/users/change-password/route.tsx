import {connect} from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModal";
import bcryptjs from "bcryptjs";
connect();


export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json();
        console.log(reqBody);
        const {token,password} = reqBody;
        if(!token){
            return NextResponse.json({
                message:"Not a valid token"
            },{status:400})
        }
        const user = await User.findOne({forgotPasswordToken:token,forgotPasswordTokenExpiry:{$gt:Date.now()}});
        console.log(user);
         const salt = await bcryptjs.genSalt(10);
         console.log(salt)
        const hashedPassword = await bcryptjs.hash(password,salt);
        console.log("hashed password",hashedPassword)
        user.password = hashedPassword;
        user.forgotPasswordToken=undefined;
        user.forgotPasswordTokenExpiry = undefined;
        // $2b$10$.pL3q7wNyLwGEK76z7v14OY3RwEXkbQiMq8FBZGWuDh5pGveGJWze
        await user.save();
       return NextResponse.json({
          message:"password updated successfully"
       })

    } catch (error:any) {
        return NextResponse.json({
           message:error.message
        },{status:500})
    }
}