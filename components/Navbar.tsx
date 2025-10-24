"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ShoppingCart, User, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [isLoggedIn, setIsLoggedIn] = useState(true); // simulate login
  const userName = "Sxaroop User"; // make dynamic later

  const router = useRouter();
  const desktopProfileRef = useRef<HTMLElement | null>(null);
  const mobileProfileRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const insideDesktop =
        desktopProfileRef.current && desktopProfileRef.current.contains(target);
      const insideMobile =
        mobileProfileRef.current && mobileProfileRef.current.contains(target);

      if (!insideDesktop && !insideMobile) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function toggleMenu() {
    setOpen((s) => {
      const newVal = !s;
      if (newVal) setProfileOpen(false);
      return newVal;
    });
  }

  // ✅ redirect to logout page
  function handleLogout() {
    router.push("/logout");
  }

  return (
    <nav className="w-full bg-white shadow-sm fixed top-0 left-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        {/* Brand */}
        <h1 className="text-xl font-semibold text-gray-800">Sxaroop</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <Link href="/" className="text-gray-700 hover:text-indigo-600">
            Home
          </Link>
          <Link href="/products" className="text-gray-700 hover:text-indigo-600">
            Products
          </Link>
          <Link href="/about" className="text-gray-700 hover:text-indigo-600">
            About
          </Link>
          <Link href="/contact" className="text-gray-700 hover:text-indigo-600">
            Contact
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-4 relative">
          {/* Desktop Profile */}
          <div
            className="hidden md:flex items-center space-x-3 relative"
            ref={desktopProfileRef as any}
          >
            {/* <-- Wired cart icon to /my-cart (desktop) */}
            <button
              onClick={() => router.push("/my-cart")}
              className="relative p-2 rounded-md hover:bg-indigo-50 cursor-pointer"
              title="View cart"
              aria-label="View cart"
            >
              <ShoppingCart className="h-5 w-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <div className="relative">
              <button
                onClick={() => setProfileOpen((s) => !s)}
                className="p-2 rounded-md hover:bg-indigo-50 flex items-center gap-2 text-gray-700"
              >
                <User className="h-5 w-5" />
                {isLoggedIn && <span className="text-sm font-medium">{userName}</span>}
              </button>

              {profileOpen && (
                <div className="absolute right-0 mt-2 w-44 bg-white border rounded-md shadow-md">
                  {isLoggedIn ? (
                    <>
                      <Link
                        href="/profile"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                      >
                        My Profile
                      </Link>
                      <Link
                        href="/my-orders"
                        className="block px-4 py-2 text-gray-700 hover:bg-gray-50"
                      >
                        My Orders
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 flex items-center gap-2"
                      >
                        <LogOut size={16} /> Logout
                      </button>
                    </>
                  ) : (
                    <>
                      <Link href="/login" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                        Login
                      </Link>
                      <Link href="/signup" className="block px-4 py-2 text-indigo-600 hover:bg-indigo-50">
                        Sign Up
                      </Link>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Profile */}
          <div className="flex md:hidden items-center space-x-3" ref={mobileProfileRef as any}>
            {/* <-- Wired cart icon to /my-cart (mobile) */}
            <button
              onClick={() => router.push("/my-cart")}
              className="relative p-2 rounded-md hover:bg-indigo-50 cursor-pointer"
              title="View cart"
              aria-label="View cart"
            >
              <ShoppingCart className="h-5 w-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-semibold rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setProfileOpen((s) => !s)}
              className="p-2 rounded-md hover:bg-indigo-50"
            >
              <User className="h-5 w-5 text-gray-700" />
            </button>
            {profileOpen && (
              <div className="absolute right-12 top-14 w-40 bg-white border rounded-md shadow-md">
                {isLoggedIn ? (
                  <>
                    <div className="px-4 py-2 text-sm text-gray-800 font-medium border-b">
                      {userName}
                    </div>
                    <Link href="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                      My Profile
                    </Link>
                    <Link href="/orders" className="block px-4 py-2 text-gray-700 hover:bg-gray-50">
                      My Orders
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-red-600 hover:bg-gray-50 flex items-center gap-2"
                    >
                      <LogOut size={16} /> Logout
                    </button>
                  </>
                ) : (
                  <>
                    <Link href="/login" className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-50">
                      Login
                    </Link>
                    <Link href="/signup" className="block w-full text-left px-4 py-2 text-indigo-600 hover:bg-indigo-50">
                      Sign Up
                    </Link>
                  </>
                )}
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button className="text-gray-700 focus:outline-none" onClick={toggleMenu}>
              {open ? (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden bg-white border-t shadow-sm">
          <Link href="/" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">Home</Link>
          <Link href="/products" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">Products</Link>
          <Link href="/about" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">About</Link>
          <Link href="/contact" className="block px-6 py-3 text-gray-700 hover:bg-gray-50">Contact</Link>
        </div>
      )}
    </nav>
  );
}
