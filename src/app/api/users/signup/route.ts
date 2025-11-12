import {connect} from "@/dbConfig/dbConfig";
import User from "@/models/userModal";
import { NextRequest,NextResponse } from "next/server";
import bcryptjs from "bcryptjs";
import { sendMail } from "@/helpers/mailer";

connect()


export async function POST(request:NextRequest){
    try {
        const reqBody = await request.json();
        const {username,email,password} = reqBody;
        const user = await User.findOne({email});
        if(user){
            return NextResponse.json({
                error:"user already exist with these Email"
            })
        }
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(password,salt);
        const newUser = new User({
          username,
          email,
          password:hashedPassword
        })
         const savedUser = await newUser.save()
        console.log(savedUser);

        //send verification email

        await sendMail({email, emailType: "VERIFY", userId: savedUser._id})

        return NextResponse.json({
            message:"user created successfully",
            newUser
        },{status:200})
    } catch (error:any) {
        console.log(error);
        return NextResponse.json({
            error:error.message,
        },
    {status:500})
    }
}