"use client";
import axios from "axios";
import React, { useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const sendMail = async () => {
    try {
      setLoading(true);
      const response = await axios.post("/api/users/reset-password", { email });
      toast.success(response.data.message || "Reset link sent successfully!");
      console.log(response);
    } catch (error: any) {
      toast.error(error.message || "Failed to send email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-black text-white">
      <Toaster position="top-right" reverseOrder={false} />

      <div className="bg-zinc-900/80 backdrop-blur-md p-8 rounded-2xl shadow-[0_0_20px_rgba(255,255,255,0.1)] w-[90%] max-w-md flex flex-col gap-6 items-center">
        <h1 className="text-4xl font-semibold tracking-wide">
          {loading ? "Sending..." : "Forgot Password"}
        </h1>

        <p className="text-gray-400 text-sm text-center">
          Enter your registered email address and we’ll send you a link to
          reset your password.
        </p>

        <div className="w-full">
          <label
            className="block text-sm font-medium text-gray-300 mb-2"
            htmlFor="email"
          >
            Email Address
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className="w-full bg-zinc-800 text-white border border-zinc-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 p-3 rounded-lg outline-none transition-all"
          />
        </div>

        <button
          onClick={sendMail}
          disabled={!email || loading}
          className={`w-full py-3 rounded-lg font-semibold text-lg transition-all duration-200 ${
            !email || loading
              ? "bg-zinc-700 text-gray-400 cursor-not-allowed"
              : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg hover:shadow-indigo-500/30"
          }`}
        >
          {loading ? "Sending..." : "Send Reset Link"}
        </button>

        <p className="text-gray-400 text-sm mt-2 text-center">
          Remember your password?{" "}
          <a href="/login" className="text-indigo-400 hover:underline">
            Go back to Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
