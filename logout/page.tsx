"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
  const router = useRouter();

  useEffect(() => {
    // 🧹 Clear login data (simulate logout)
    localStorage.removeItem("user");
    localStorage.removeItem("token");

    // Redirect after short delay
    const timer = setTimeout(() => {
      router.push("/login");
    }, 1500);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center">
      <h1 className="text-2xl font-semibold text-gray-800">Logging out...</h1>
      <p className="text-gray-600 mt-2">You’ll be redirected shortly.</p>
    </main>
  );
}
