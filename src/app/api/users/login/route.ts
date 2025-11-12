import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModal";
import { NextRequest,NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import jwt from "jsonwebtoken";
connect()

export async function POST(request:NextRequest){
     try{
        const reqBody = await request.json();
                console.log(reqBody);

      const {email,password} = reqBody;

      const user = await User.findOne({email});
      console.log(user);
      if(!user){
        return NextResponse.json({
            message:"user not avaible with these email"
        },{status:500});
      }
      // if(!user?.isVerified){
      //    return NextResponse.json({
      //       message:"User not verified"
      //   },{status:401});
      // }
      const comparePassword = await bcryptjs.compare(password,user.password);
      console.log(comparePassword);
      
      if(!comparePassword){
        return NextResponse.json({
            message:"password is wrong"
        },{status:402});
      }
      const response = NextResponse.json({
        message:"user logged in successfully"
      },{status:200});
      const tokenData = {
        id:user._id,
        username:user.name,
        email:user.email
      }
      const token = await jwt.sign(tokenData,process.env.TOKEN_SECRET as string,{expiresIn:"1h"});
      response.cookies.set('token',token);
      return response;
     }
     catch (error:any) {
        console.log(error);
        return NextResponse.json({
            error:error.message,
        },
    {status:500})
    }

}