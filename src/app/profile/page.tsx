"use client"
import React, { useState } from 'react'
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import Link from 'next/link';
const profilePage = () => {
  const router = useRouter();
  const [data,setData] = useState('');
  const getData = async()=>{
    try {
      const res = await axios.get('/api/users/me');
      setData(res.data.data._id);
    } catch (error:any) {
      toast.error(error.message)
    }
  }
  const logout = async() =>{
     try {
      const response = await axios.get('/api/users/logout');
      toast.success(response.data.message);
      router.push('/login');
      
     } catch (error:any) {
       console.log(error.message);
       toast.error(error.message)
     }
  }
  return (
    <div className='h-screen w-screen flex justify-center items-center flex-col'>
      <h1>PROFILE PAGE</h1>
      {data===''?"NOTHING":<Link className='bg-red-400 p-3' href={`/profile/${data}`}>{data}</Link>}
      <button className='bg-amber-600 text-white p-2 rounded-xl hover:bg-amber-700 cursor-pointer'
      onClick={logout}
      >LOG OUT</button>
      <button className='bg-green-600 text-white p-2 rounded-xl hover:bg-green-700 cursor-pointer'
      onClick={getData}
      >GET DATA</button>
    </div>
  )
}

export default profilePage