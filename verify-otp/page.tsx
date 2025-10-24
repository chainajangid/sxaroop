"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function VerifyOtpPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Navbar />

      {/* OTP Section */}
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
                  d="M12 11.25v.008h.008V11.25H12zm0 0v3.75m9-3.75A9 9 0 113 11.25a9 9 0 0118 0z"
                />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-center text-gray-800 mb-2">
            Verify OTP
          </h2>
          <p className="text-center text-gray-600 text-sm mb-6">
            Enter the 6-digit OTP sent to your mobile number.
          </p>

          {/* OTP Input */}
          <form className="space-y-5">
            <div className="flex justify-between gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <input
                  key={i}
                  type="text"
                  maxLength={1}
                  className="w-10 h-10 text-center border border-gray-300 rounded-lg text-gray-800 focus:ring-2 focus:ring-black focus:outline-none"
                />
              ))}
            </div>

            {/* Verify Button */}
            <button
              type="submit"
              className="w-full bg-black hover:bg-gray-800 text-white py-2 rounded-xl font-medium transition mt-4"
            >
              Verify OTP
            </button>
          </form>

          {/* Resend OTP */}
          <p className="text-center text-gray-600 text-sm mt-6">
            Didn’t receive the code?{" "}
            <button className="text-black font-medium hover:underline">
              Resend OTP
            </button>
          </p>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
