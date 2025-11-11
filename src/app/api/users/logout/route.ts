import { NextResponse } from "next/server";

export async function GET(){
    try{
      const response = NextResponse.json({message: "Logged out successfully"});
       response.cookies.set('token','',{httpOnly:true});
       return response;
    }
    catch(error:any){
       console.log(error.message)
       NextResponse.json({
        error:error.message
       },{
        status:500
       })
    }
}