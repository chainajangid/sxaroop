"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Lock, User } from "lucide-react";

export default function AdminLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === "admin@sxaroop.com" && password === "admin123") {
      router.push("/admin/dashboard");
    } else {
      alert("Invalid admin credentials!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-gray-100 px-4">
      <div className="bg-gray-900 rounded-2xl shadow-lg p-8 w-full max-w-sm border border-gray-800">
        <h2 className="text-2xl font-semibold text-center mb-6">
          Admin Login
        </h2>
        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="block text-sm mb-2 text-gray-300">Email</label>
            <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
              <User size={18} className="text-gray-400 mr-2" />
              <input
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent outline-none text-sm placeholder-gray-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm mb-2 text-gray-300">Password</label>
            <div className="flex items-center bg-gray-800 border border-gray-700 rounded-lg px-3 py-2">
              <Lock size={18} className="text-gray-400 mr-2" />
              <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent outline-none text-sm placeholder-gray-500"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white rounded-lg py-2 mt-4 hover:bg-blue-700 transition"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
}
