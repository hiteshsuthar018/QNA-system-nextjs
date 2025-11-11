import { NextRequest } from "next/server";
import jwt from"jsonwebtoken";

export const getDataFromToken = async(request:NextRequest)=>{
    try {
        const token = request.cookies.get('token')?.value || '';
        console.log(token);
        console.log(token)
        const user:any = jwt.verify(token,process.env.TOKEN_SECRET!);
        console.log("user----",user)
        return user.id;
    } catch (error:any) {
        throw new Error(error.message)
    }
}
