"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Eye, EyeOff, UserPlus2 } from "lucide-react";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Navbar />

      {/* Signup Form Section */}
      <section className="flex-grow flex items-center justify-center px-4 py-26">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-md p-8 text-center">
          {/* Signup Icon */}
          <div className="mx-auto mb-4 w-12 h-12 flex items-center justify-center rounded-full bg-black text-white">
            <UserPlus2 size={26} />
          </div>

          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Create Account
          </h2>

          <form className="space-y-5 text-left">
            {/* Full Name */}
            <div>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Mobile Number */}
            <div className="flex">
              <span className="px-3 py-2 bg-gray-100 border border-r-0 border-gray-300 rounded-l-xl text-gray-700">
                +91
              </span>
              <input
                type="tel"
                placeholder="Mobile Number"
                pattern="[0-9]{10}"
                maxLength={10}
                className="w-full px-4 py-2 border border-gray-300 rounded-r-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Email */}
            <div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black"
              />
            </div>

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="w-full px-4 py-2 border border-gray-300 rounded-xl text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-black pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-2.5 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-2 rounded-xl font-medium transition"
            >
              Sign Up
            </button>
          </form>

          {/* Footer Link */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Already have an account?{" "}
            <Link href="/login" className="text-black font-medium hover:underline">
              Login
            </Link>
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
