"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ResetSuccessPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <Navbar />

      {/* Success Section */}
      <section className="flex-grow flex items-center justify-center px-4 py-26">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 w-full max-w-md p-8 text-center">
          
          {/* Success Icon */}
          <div className="flex justify-center mb-4">
            <div className="bg-green-500 text-white p-3 rounded-full w-12 h-12 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.5 12.75l6 6 9-13.5"
                />
              </svg>
            </div>
          </div>

          {/* Heading */}
          <h2 className="text-2xl font-semibold text-gray-800 mb-2">
            Password Reset Successful
          </h2>
          <p className="text-gray-600 text-sm mb-6">
            Your password has been updated successfully. You can now log in with your new password.
          </p>

          {/* Button */}
          <Link
            href="/login"
            className="inline-block bg-black text-white px-6 py-2 rounded-xl font-medium hover:bg-gray-800 transition"
          >
            Go to Login
          </Link>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
