import { getDataFromToken } from "@/helpers/getDataFromToken";
import User from "@/models/userModal";
import { NextRequest, NextResponse } from "next/server";
import {connect} from "@/dbConfig/dbConfig";

connect()
export async function GET(request:NextRequest){
    try {
        console.log("------------------------hello")
        const userId = await getDataFromToken(request);
        console.log(userId);
        const user = await User.findOne({_id:userId}).select('-password');
        console.log('fhhfhfh--------',user)
        return NextResponse.json({data:user},{status:200})
    } catch (error:any) {
        return NextResponse.json({
            message:error.message
        },{status:400})
    }
}