"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";
import { Home, Search } from "lucide-react"; // added Search icon
import { useState } from "react";

export default function ProductsPage() {
  const [search, setSearch] = useState("");

  const categories = [
    { id: "all", name: "All Category Products", image: "https://via.placeholder.com/200?text=All+Categories" },
    { id: "pants", name: "Pants", image: "https://via.placeholder.com/200?text=Pants" },
    { id: "shirts", name: "Shirts", image: "https://via.placeholder.com/200?text=Shirts" },
    { id: "furniture", name: "Furniture", image: "https://via.placeholder.com/200?text=Furniture" },
    { id: "laptops", name: "Laptops", image: "https://via.placeholder.com/200?text=Laptops" },
  ];

  // Filtered results
  const filtered = categories.filter(cat =>
    cat.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-gray-100 flex flex-col">
      {/* ✅ Header/Navbar */}
      <Navbar />

      {/* ✅ Category Section */}
      <section className="flex-grow px-6 pt-28 pb-16">
        <div className="max-w-6xl mx-auto flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold text-gray-800 text-center mt-10 mb-6 relative inline-block">
            Categories
            <span className="block w-24 h-1 bg-blue-500 mx-auto mt-2 rounded-full"></span>
          </h1>

          {/* 🏠 Back to Home Icon Button */}
          <Link
            href="/"
            className="bg-blue-500 hover:bg-indigo-700 text-white p-3 rounded-full transition shadow-md hover:shadow-lg"
            title="Back to Home"
          >
            <Home className="w-5 h-5" />
          </Link>
        </div>

        {/* 🔍 Search Bar */}
{/* 🔍 Search Bar */}
<div className="max-w-md mx-auto mb-10 flex items-center rounded-full overflow-hidden border-2 border-blue-500 shadow-sm">
  <input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    placeholder="Search categories..."
    className="flex-grow px-4 py-2 text-sm outline-none text-gray-700 bg-white rounded-l-full"
  />
  <button className="bg-blue-500 text-white px-4 py-2 rounded-r-full hover:bg-blue-600 transition flex items-center gap-1">
    <Search className="w-4 h-4" />
    <span className="hidden sm:inline">Search</span>
  </button>
</div>


        {/* ✅ Category Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
          {filtered.map((cat) => (
            <Link
              key={cat.id}
              href={`/products/${cat.id}`}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col items-center text-center hover:scale-105"
            >
              <img
                src={cat.image}
                alt={cat.name}
                className="w-28 h-28 object-cover rounded-lg mb-3"
              />
              <h2 className="font-semibold text-gray-800 text-sm sm:text-base">
                {cat.name}
              </h2>
            </Link>
          ))}
        </div>
      </section>

      {/* ✅ Footer */}
      <Footer />
    </main>
  );
}
