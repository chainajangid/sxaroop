"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { LayoutDashboard, Package, Folder, Home, LogOut } from "lucide-react";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminDashboard() {
  const router = useRouter();

  // basic protection check
  useEffect(() => {
    const isLoggedIn =
      typeof window !== "undefined" &&
      localStorage.getItem("admin") === "true";
    if (!isLoggedIn) router.push("/admin/login");
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("admin");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Header */}
      <AdminNavbar />

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-gray-800 shadow-lg p-6 hidden md:flex flex-col">
          <h2 className="text-xl font-bold mb-8 text-white">Admin Panel</h2>
          <nav className="flex flex-col space-y-4">
            <button
              onClick={() => router.push("/admin/dashboard")}
              className="flex items-center space-x-2 hover:text-blue-400"
            >
              <LayoutDashboard size={18} />
              <span>Dashboard</span>
            </button>
            <button
              onClick={() => router.push("/admin/products")}
              className="flex items-center space-x-2 hover:text-blue-400"
            >
              <Package size={18} />
              <span>Products</span>
            </button>
            <button
              onClick={() => router.push("/admin/categories")}
              className="flex items-center space-x-2 hover:text-blue-400"
            >
              <Folder size={18} />
              <span>Categories</span>
            </button>
            <button
              onClick={() => router.push("/admin/home")}
              className="flex items-center space-x-2 hover:text-blue-400"
            >
              <Home size={18} />
              <span>Home Settings</span>
            </button>
          </nav>
          <button
            onClick={handleLogout}
            className="flex items-center space-x-2 mt-auto pt-6 text-red-400 hover:text-red-500"
          >
            <LogOut size={18} />
            <span>Logout</span>
          </button>
        </aside>

        {/* Main content */}
        <main className="flex-1 p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-semibold text-white">Dashboard</h1>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-gray-800 p-6 rounded-xl shadow-md text-center">
              <h3 className="font-semibold mb-2 text-gray-200">Total Products</h3>
              <p className="text-3xl font-bold text-blue-400">24</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl shadow-md text-center">
              <h3 className="font-semibold mb-2 text-gray-200">Total Categories</h3>
              <p className="text-3xl font-bold text-blue-400">6</p>
            </div>
            <div className="bg-gray-800 p-6 rounded-xl shadow-md text-center">
              <h3 className="font-semibold mb-2 text-gray-200">
                Top Homepage Products
              </h3>
              <p className="text-3xl font-bold text-blue-400">5</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
