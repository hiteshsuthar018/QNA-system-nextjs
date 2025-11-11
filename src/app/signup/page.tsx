"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast from "react-hot-toast";
const signupPage = () => {
    const [buttonDisable,setButtonDisable]= useState(false);
    const [loading,setLoading] = useState(false);
    const [user,setUser] = useState({
        email:"",
        password:"",
        username:""
    })
const route = useRouter();


    useEffect(()=>{
        if(user.email.length>0 && user.username.length>0 && user.password.length>0){
            setButtonDisable(false);
        }
        else{
setButtonDisable(true);
        }
    },[user])

    const onSingup =async() =>{
        try {
            setLoading(true);
            const response = await axios.post("/api/users/signup",user);
            toast.success("user created successfully");
            console.log(response.data);
            route.push('/login');
        } catch (error:any) {
            console.log("error",error.message)
            toast.error(error.message);
        }finally{
            setLoading(false);
        }
    }
  return (
    <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center justify-center gap-2">
            <h1 className="text-3xl">{loading?"processing":"Sign Up"}</h1>
            <div className="flex gap-2 justify-center items-center">
            <label className="text-xl" htmlFor="username">Username</label>
            <input id="username" 
            className="outline-1 p-1 rounded-xs"
            type="text" 
            value={user.username} 
            onChange={(e)=>setUser({...user , username:e.target.value})}
            placeholder="username"
            />
</div>
            <div className="flex gap-2 justify-center items-center">
            <label className="text-xl" htmlFor="email">Email</label>
            <input id="email" 
            className="outline-1 p-1 rounded-xs"
            type="text" 
            value={user.email} 
            onChange={(e)=>setUser({...user , email:e.target.value})}
            placeholder="email"
            />
</div>
            <div className="flex gap-2 justify-center items-center">
            <label className="text-xl" htmlFor="password">Password</label>
            <input id="password" 
            className="outline-1 p-1 rounded-xs"
            type="text" 
            value={user.password} 
            onChange={(e)=>setUser({...user , password:e.target.value})}
            placeholder="password"
            />
</div>
<button disabled={buttonDisable} className="p-2 bg-white text-black border rounded-2xl cursor-pointer" onClick={onSingup}>{buttonDisable?"No sign Up":"Sign up"}</button>
<Link href={"/login"}>already have'n account</Link>
        </div>

    </div>
  )
}

export default signupPage