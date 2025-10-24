"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ForgotPasswordPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Navbar />

      {/* Forget Password Section */}
      <section className="flex-grow flex items-center justify-center px-4 py-26">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-md p-8">
          
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-black text-white p-3 rounded-full w-12 h-12 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 11c0-.88.36-1.68.94-2.26a3.18 3.18 0 014.5 0A3.18 3.18 0 0118 11c0 .88-.36 1.68-.94 2.26a3.18 3.18 0 01-4.5 0A3.18 3.18 0 0112 11zm0 0V7m0 4v10"
                />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">
            Forgot Password
          </h2>
          <p className="text-center text-gray-600 text-sm mb-6">
            Enter your mobile number to receive an OTP.
          </p>

          <form className="space-y-5">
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

            {/* Send OTP Button */}
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-2 rounded-xl font-medium transition"
            >
              Send OTP
            </button>
          </form>

          {/* Back to Login */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Remember your password?{" "}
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
