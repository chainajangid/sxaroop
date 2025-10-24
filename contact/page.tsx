"use client";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  MessageCircle,
} from "lucide-react";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  return (
    <main className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      <Navbar />

{/* Change padding after if needed */}
      {/* Header */}
       <section className="text-center pt-25 pb-8 border-b border-gray-200">
        <h1 className="text-2xl font-semibold mb-1">Contact Us</h1>
        <p className="text-gray-500 text-xs sm:text-sm max-w-md mx-auto">
          We'd love to hear from you — for support, feedback, or business inquiries.
        </p>
      </section>

      {/* Contact Info + Form */}
      <section className="flex-grow px-4 py-10 sm:px-8 md:px-16">
        <div className="max-w-4xl mx-auto bg-white border border-gray-200 shadow-sm rounded-xl p-5 sm:p-8">
          {/* Info Section */}
          <div className="grid sm:grid-cols-3 gap-5 mb-8">
            {[
              {
                icon: <Mail className="w-5 h-5 text-blue-600" />,
                title: "Email",
                value: "support@abc.com",
              },
              {
                icon: <Phone className="w-5 h-5 text-green-600" />,
                title: "Phone",
                value: "+91 98765 43210",
              },
              {
                icon: <MapPin className="w-5 h-5 text-red-600" />,
                title: "Address",
                value: "123 Business Park, Mumbai, India",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center bg-gray-50 p-4 rounded-lg hover:shadow transition"
              >
                {item.icon}
                <p className="font-medium text-sm mt-1">{item.title}</p>
                <p className="text-gray-500 text-xs">{item.value}</p>
              </div>
            ))}
          </div>

          {/* Form */}
          <form className="space-y-3">
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="p-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-gray-600 outline-none text-sm"
              />
              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="p-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-gray-600 outline-none text-sm"
              />
            </div>
            <textarea
              rows={4}
              placeholder="Your Message"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full p-2.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-gray-600 outline-none text-sm"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-md text-sm font-medium hover:bg-gray-800 transition"
            >
              Send Message
            </button>
          </form>

          {/* Social Media */}
          <div className="flex justify-center gap-5 mt-8 text-gray-600">
            <a href="#" className="hover:scale-110 transition">
              <Facebook size={18} className="text-blue-600" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Instagram size={18} className="text-pink-500" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Twitter size={18} className="text-sky-500" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <MessageCircle size={18} className="text-green-500" />
            </a>
            <a href="#" className="hover:scale-110 transition">
              <Linkedin size={18} className="text-blue-700" />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
