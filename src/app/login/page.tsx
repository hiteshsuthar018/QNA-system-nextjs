"use client";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";

const LoginPage = () => {
  const [buttonDisable, setButtonDisable] = useState(false);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  const onLogin = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/login", user);
      console.log(response.data);
      toast.success("User logged in successfully");
      router.push("/profile");
    } catch (error: any) {
      console.log(error);
      toast.error(error.response?.statusText || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user.email.length > 0 && user.password.length > 0) {
      setButtonDisable(false);
    } else {
      setButtonDisable(true);
    }
  }, [user]);

  return (
    <div className="flex items-center justify-center h-screen bg-black text-white">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-zinc-900/80 backdrop-blur-md p-8 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] w-[90%] max-w-md flex flex-col gap-6 items-center">
        <h1 className="text-4xl font-semibold tracking-wide">
          {loading ? "Processing..." : "Log In"}
        </h1>

        {/* Email Input */}
        <div className="w-full">
          <label
            className="block text-sm font-medium text-gray-300 mb-2"
            htmlFor="email"
          >
            Email
          </label>
          <input
            id="email"
            className="w-full bg-zinc-800 text-white border border-zinc-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 p-3 rounded-lg outline-none transition-all"
            type="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="Enter your email"
          />
        </div>

        {/* Password Input */}
        <div className="w-full">
          <label
            className="block text-sm font-medium text-gray-300 mb-2"
            htmlFor="password"
          >
            Password
          </label>
          <input
            id="password"
            className="w-full bg-zinc-800 text-white border border-zinc-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 p-3 rounded-lg outline-none transition-all"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="Enter your password"
          />
        </div>

        {/* Login Button */}
        <button
          disabled={buttonDisable}
          onClick={onLogin}
          className={`w-full py-3 rounded-lg font-semibold text-lg transition-all duration-200 ${
            buttonDisable
              ? "bg-zinc-700 text-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/30"
          }`}
        >
          {buttonDisable ? "Enter credentials" : "Log In"}
        </button>

        {/* Link to Signup */}
        <p className="text-gray-400 text-sm mt-2">
          Don’t have an account?{" "}
          <Link href="/signup" className="text-indigo-400 hover:underline">
            Sign up
          </Link>
        </p>
        <p className="text-gray-400 text-sm mt-2">
          Forgot password?{" "}
          <Link href="/forgotpassword" className="text-indigo-400 hover:underline">
            reset password
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
