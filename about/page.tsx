"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      {/* Header */}
      <Navbar />

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-28 text-center flex-grow">
        <h1 className="text-3xl md:text-4xl font-bold mb-3">
          About <span className="text-gray-900">Sxaroop</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto text-base leading-relaxed">
          Welcome to <span className="font-medium">Sxaroop</span> — your trusted
          destination for modern and affordable fashion. We make online shopping
          simple, stylish, and stress-free.
        </p>
      </section>

      {/* Image + Text Section */}
      <section className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-2 gap-10 items-center">
        <div className="relative w-full h-72 md:h-80 rounded-2xl overflow-hidden shadow">
          <Image
            src="/about-image.jpg" // replace with your image
            alt="About Sxaroop"
            fill
            className="object-cover"
          />
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-3">Who We Are</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-3">
            Sxaroop is a growing online brand offering quality products that fit
            your lifestyle. We care about design, comfort, and customer trust.
          </p>
          <p className="text-gray-600 text-sm leading-relaxed">
            Every product is selected to give you value, confidence, and ease —
            because shopping should always feel good.
          </p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="bg-white py-14 text-center">
        <div className="max-w-4xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-3">Our Mission</h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            To make fashion easy and enjoyable for everyone through quality,
            creativity, and honest service.
          </p>
        </div>
      </section>

      {/* CTA Section */}
      <section className="text-center py-12">
        <p className="text-gray-600 text-sm mb-4">
          Have a question or idea to share?
        </p>
        <Link
          href="/contact"
          className="inline-block bg-gray-900 text-white px-6 py-2 rounded-xl text-sm shadow hover:bg-gray-700 transition-all"
        >
          Contact Us
        </Link>
      </section>

      {/* Footer */}
      <Footer />
    </main>
  );
}
