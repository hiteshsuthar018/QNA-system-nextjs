"use client";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import Link from "next/link";

const ProfilePage = () => {
  const router = useRouter();
  const [data, setData] = useState("");

  const getData = async () => {
    try {
      const res = await axios.get("/api/users/me");
      setData(res.data.data._id);
      toast.success("User data fetched");
    } catch (error: any) {
      toast.error(error.message || "Failed to fetch data");
    }
  };

  const logout = async () => {
    try {
      const response = await axios.get("/api/users/logout");
      toast.success(response.data.message || "Logged out successfully");
      router.push("/login");
    } catch (error: any) {
      console.log(error.message);
      toast.error(error.message || "Logout failed");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen w-screen bg-black text-white">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-zinc-900/80 backdrop-blur-md p-10 rounded-2xl shadow-[0_0_25px_rgba(255,255,255,0.1)] flex flex-col items-center gap-6 w-[90%] max-w-md">
        <h1 className="text-4xl font-semibold tracking-wide">Profile</h1>

        {/* Profile Data */}
        <div className="text-gray-300 text-center">
          {data === "" ? (
            <p className="text-gray-500 italic">No data fetched yet</p>
          ) : (
            <Link
              href={`/profile/${data}`}
              className="text-indigo-400 hover:text-indigo-300 underline break-all"
            >
              {data}
            </Link>
          )}
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-4 w-full">
          <button
            onClick={getData}
            className="w-full py-3 rounded-lg bg-indigo-600 hover:bg-indigo-500 shadow-lg hover:shadow-indigo-500/30 transition-all font-semibold"
          >
            Get Data
          </button>

          <button
            onClick={logout}
            className="w-full py-3 rounded-lg bg-red-600 hover:bg-red-500 shadow-lg hover:shadow-red-500/30 transition-all font-semibold"
          >
            Log Out
          </button>
        </div>

        <Link
          href="/"
          className="text-gray-400 text-sm hover:text-indigo-400 transition-all mt-2"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
};

export default ProfilePage;
