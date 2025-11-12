"use client";
import axios from "axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const VerifyEmailPage = () => {
  const [token, setToken] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [verified, setVerified] = useState(false);
  const [error, setError] = useState(false);

  const handleUpdatePassword = async () => {
    if (!password || !confirmPassword) {
      toast.error("Please fill both fields");
      return;
    }

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      await axios.post("/api/users/change-password", { token, password });
      setVerified(true);
      toast.success("Password updated successfully");
    } catch (error: any) {
      setError(true);
      toast.error("Invalid or expired token");
      console.log(error.response);
    }
  };

  useEffect(() => {
    const urlToken = window.location.search.split("=")[1];
    setToken(urlToken || "");
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0a0a0a] text-white px-4">
      <Toaster position="top-right" reverseOrder={false} />
      <div className="w-full max-w-md bg-[#111] border border-gray-800 rounded-2xl p-8 shadow-lg">
        <h1 className="text-3xl font-semibold text-center mb-6">Reset Password</h1>

        <div className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300">New Password</label>
            <input
              type="password"
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              className="w-full bg-[#1b1b1b] border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="Enter new password"
            />
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Confirm Password</label>
            <input
              type="password"
              onChange={(e) => setConfirmPassword(e.target.value)}
              value={confirmPassword}
              className="w-full bg-[#1b1b1b] border border-gray-700 rounded-xl px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-purple-600"
              placeholder="Confirm your password"
            />
          </div>

          <button
            onClick={handleUpdatePassword}
            className="w-full bg-purple-600 hover:bg-purple-700 transition-colors rounded-xl py-2 font-medium"
          >
            Update Password
          </button>

          {verified && (
            <p className="text-green-400 text-center mt-3">
              ✅ Password updated successfully.{" "}
              <Link href="/login" className="text-purple-500 hover:underline">
                Go to Login
              </Link>
            </p>
          )}

          {error && (
            <p className="text-red-500 text-center mt-3">
              ❌ Invalid or expired token
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default VerifyEmailPage;
