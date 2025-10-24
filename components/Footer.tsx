"use client";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaXTwitter,
  FaYoutube,
} from "react-icons/fa6";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-b from-white to-gray-50 text-gray-700 border-t border-gray-200 pt-12 pb-6 mt-10">
      {/* Main Footer Layout */}
      <div className="max-w-7xl mx-auto px-10 flex flex-wrap justify-between items-start gap-y-10">
        
        {/* 1️⃣ Brand Info */}
        <div className="w-full sm:w-[30%]">
          <h2 className="text-2xl font-bold text-gray-800 mb-2 tracking-tight">
            Sxaroop
          </h2>
          <p className="text-sm font-medium">
            Precious Contemporary Private Limited
          </p>
          <p className="text-xs text-gray-500 mt-1">
            GSTIN: 08ITNPS7295P1Z3
          </p>

          <div className="mt-3 space-y-2 text-sm text-gray-600">
            <p className="flex justify-center md:justify-start items-center gap-2">
              <Mail className="w-4 h-4 text-blue-600" /> hello@sxaroop.com
            </p>
            <p className="flex justify-center md:justify-start items-center gap-2">
              <Phone className="w-4 h-4 text-green-600" /> +91 98765 43210
            </p>
            <p className="flex justify-center md:justify-start items-start gap-2 leading-relaxed">
              <MapPin className="w-4 h-4 text-red-600 mt-1" />
              Plot No 102, Khasra No 1296,<br />
              Near Maharana Pratap School,<br />
              Daan Ji Ki Hodi, Barmer - (344001), Rajasthan, India
            </p>
          </div>
        </div>

        {/* 2️⃣ Navigation */}
        <div className="w-full sm:w-[20%] text-center md:text-left">
          <h3 className="text-md font-semibold text-gray-800 mb-4 uppercase tracking-wide">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/", label: "Home" },
              { href: "/products", label: "Products" },
              { href: "/about", label: "About" },
              { href: "/contact", label: "Contact" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href}
                  className="hover:text-blue-600 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 3️⃣ Policies */}
        <div className="w-full sm:w-[20%] text-center md:text-left">
          <h3 className="text-md font-semibold text-gray-800 mb-4 uppercase tracking-wide">
            Policies
          </h3>
          <ul className="space-y-2 text-sm">
            {[
              { href: "/privacy", label: "Privacy Policy" },
              { href: "/terms", label: "Terms & Conditions" },
              { href: "/return-policy", label: "Return Policy" },
              { href: "/shipping-policy", label: "Shipping Policy" },
              { href: "/return-refund-policy", label: "Refund Policy" },
            ].map((link, i) => (
              <li key={i}>
                <Link
                  href={link.href}
                  className="hover:text-blue-600 transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* 4️⃣ Social Links */}
        <div className="w-full sm:w-[20%] flex flex-col items-center md:items-end">
          <h3 className="text-md font-semibold text-gray-800 mb-4 uppercase tracking-wide">
            Follow Us
          </h3>
          <div className="flex space-x-4">
            {[
              { icon: <FaFacebookF />, color: "text-blue-600" },
              { icon: <FaInstagram />, color: "text-pink-500" },
              { icon: <FaXTwitter />, color: "text-gray-800" },
              { icon: <FaYoutube />, color: "text-red-600" },
            ].map((s, i) => (
              <a
                key={i}
                href="#"
                className={`${s.color} hover:opacity-80 transition transform hover:scale-110`}
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-xs text-gray-500 mt-10 border-t border-gray-200 pt-4">
        © {new Date().getFullYear()}{" "}
        <span className="font-medium text-blue-600">Sxaroop Store</span>. All rights reserved.
        <br />
        Created By -{" "}
        <a
          href="https://www.instagram.com/sxaroopjangid"
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-medium hover:underline"
        >
          @SxaroopJangid
        </a>
      </div>
    </footer>
  );
}
