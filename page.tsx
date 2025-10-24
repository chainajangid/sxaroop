"use client";

import Navbar from "./components/Navbar";
import ProductGrid from "./components/ProductGrid";
import Footer from "./components/Footer";
import Link from "next/link";

export default function Home() {
  const userName = "Sxaroop User"; // later replace dynamically after login

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col pt-6">
      <Navbar />

      <section className="pt-24 px-4 sm:px-6 max-w-6xl mx-auto flex-grow">
        {/* Header + Search Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 space-y-4 md:space-y-0">
          {/* Left side: Welcome + User */}
          <div className="text-left w-full md:w-auto">
            <h1 className="text-2xl sm:text-3xl font-semibold text-gray-800">
              Welcome to <span className="text-blue-600">Sxaroop 🌿</span>
            </h1>
            <p className="text-gray-600 mt-1 text-base sm:text-lg">
              Hello, {userName} 👋
            </p>

            {/* 🌟 Promo Banner */}
            <div className="mt-6 bg-gradient-to-r from-blue-50 to-green-50 p-5 rounded-xl shadow-sm border border-blue-100">
              <p className="text-gray-800 font-medium text-center sm:text-left">
                🎉 Biggest Festive Sale {" "}
                <span className="text-blue-600 font-semibold">25% OFF</span> on
                top products.
              </p>
            </div>

            {/* Mobile: Find Your Product Box */}
            <div className="block md:hidden mt-4 bg-white border border-gray-200 rounded-lg shadow-sm px-4 py-2 w-fit">
              <p className="text-gray-700 font-medium text-sm">
                🛍️ Find Your Product
              </p>
            </div>
          </div>

          {/* Right side: Product Code Search */}
          <div className="w-full md:w-auto flex flex-col sm:flex-row items-stretch sm:items-center sm:space-x-2">
            <input
              type="text"
              placeholder="Enter Your Product Code"
              className="w-full sm:w-64 px-4 py-2 border border-gray-300 rounded-md text-gray-700 placeholder-gray-700 focus:outline-none focus:ring-1 focus:ring-blue-500 mb-2 sm:mb-0"
            />
            <button className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
              Search
            </button>
          </div>
        </div>

        {/* Products Section */}
        <div className="mt-16"> {/* increased margin for better separation */}
          <ProductGrid />
        </div>
      </section>

      <Footer />
    </main>
  );
}
