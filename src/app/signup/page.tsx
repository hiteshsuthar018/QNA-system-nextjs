"use client";
import Link from "next/link";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {axios} from "axios";
const signupPage = () => {
    const [user,setUser] = useState({
        email:"",
        password:"",
        username:""
    })

    const onSingup =() =>{}
  return (
    <div className="flex items-center justify-center h-screen">
        <div className="flex flex-col items-center justify-center gap-2">
            <h1 className="text-3xl">Sign up</h1>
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
<button className="p-2 border rounded-2xl cursor-pointer" onClick={onSingup}>Submit</button>
<Link href={"/login"}>already have'n account</Link>
        </div>

    </div>
  )
}

export default signupPage