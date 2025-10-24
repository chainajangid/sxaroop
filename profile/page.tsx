"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import { Settings, Heart, Package, LogOut, Edit, X } from "lucide-react";

export default function ProfilePage() {
  const [user, setUser] = useState({
    name: "Sxaroop User",
    email: "sxaroop@example.com",
    phone: "+91 9876543210",
    address: "New Delhi, India",
    joined: "March 2024",
    avatar: "/user-avatar.png",
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempUser, setTempUser] = useState(user);

  const handleSave = () => {
    setUser(tempUser);
    setIsEditing(false);
  };

  return (
    <main className="min-h-screen flex flex-col bg-gray-50">
      <Navbar />

      <section className="flex-1 max-w-5xl mx-auto px-6 py-26">
        <h1 className="text-3xl font-semibold text-gray-800 mb-8">My Profile</h1>

        {/* Profile Info */}
        <div className="bg-white shadow-md rouanded-2xl p-6 border border-gray-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 mb-10">
          <div className="flex-1 text-center sm:text-left">
            <h2 className="text-2xl font-semibold text-gray-800">
              {user.name}
            </h2>
            <p className="text-gray-500 mt-1">{user.email}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg flex items-center gap-2 mx-auto sm:mx-0"
            >
              <Edit size={18} /> Edit Profile
            </button>
          </div>
        </div>

        {/* Account Info Section */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-sm mb-10">
          <h3 className="text-xl font-semibold text-gray-800 mb-4">
            Account Information
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-4 text-gray-600">
            <p><span className="font-medium text-gray-800">Phone:</span> {user.phone}</p>
            <p><span className="font-medium text-gray-800">Address:</span> {user.address}</p>
            <p><span className="font-medium text-gray-800">Member Since:</span> {user.joined}</p>
            <p><span className="font-medium text-gray-800">Email:</span> {user.email}</p>
          </div>
        </div>

        {/* Dashboard Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <DashboardCard
            href="/my-orders"
            icon={<Package />}
            title="My Orders"
            desc="Track and manage"
            color="text-blue-600"
          />
          <DashboardCard
            href="/wishlist"
            icon={<Heart />}
            title="Wishlist"
            desc="Saved favorites"
            color="text-pink-500"
          />
          <DashboardCard
            href="/settings"
            icon={<Settings />}
            title="Settings"
            desc="Manage account"
            color="text-gray-700"
          />
          <DashboardCard
            href="/logout"
            icon={<LogOut />}
            title="Logout"
            desc="Sign out securely"
            color="text-red-500"
          />
        </div>
      </section>

      <Footer />

      {/* Edit Profile Modal */}
      {isEditing && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-2xl shadow-lg w-80 relative">
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
            >
              <X size={20} />
            </button>
            <h2 className="text-xl text-gray-800 font-semibold mb-4">Edit Profile</h2>
<input
  type="text"
  value={tempUser.name}
  onChange={(e) => setTempUser({ ...tempUser, name: e.target.value })}
  placeholder="Full Name"
  className="w-full border border-gray-300 rounded-lg p-2 mb-3 placeholder-gray-500 text-gray-800"
/>
<input
  type="email"
  value={tempUser.email}
  onChange={(e) => setTempUser({ ...tempUser, email: e.target.value })}
  placeholder="Email"
  className="w-full border border-gray-300 rounded-lg p-2 mb-3 placeholder-gray-500 text-gray-800"
/>
<input
  type="text"
  value={tempUser.phone}
  onChange={(e) => setTempUser({ ...tempUser, phone: e.target.value })}
  placeholder="Phone Number"
  className="w-full border border-gray-300 rounded-lg p-2 mb-3 placeholder-gray-500 text-gray-800"
/>
<input
  type="text"
  value={tempUser.address}
  onChange={(e) => setTempUser({ ...tempUser, address: e.target.value })}
  placeholder="Address"
  className="w-full border border-gray-300 rounded-lg p-2 mb-4 placeholder-gray-500 text-gray-800"
/>


            <button
              onClick={handleSave}
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium"
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function DashboardCard({ icon, title, desc, color, href }: any) {
  return (
    <Link href={href}>
      <div className="bg-white border border-gray-100 rounded-2xl p-6 text-center shadow-sm hover:shadow-md hover:-translate-y-1 transition cursor-pointer">
        <div className={`mx-auto mb-2 ${color}`}>{icon}</div>
        <h3 className="font-semibold text-gray-800">{title}</h3>
        <p className="text-sm text-gray-500 mt-1">{desc}</p>
      </div>
    </Link>
  );
}
