"use client";
import React from "react";
import ProductCard from "./ProductCard";
import Link from "next/link";

export default function ProductGrid() {
  const products = [
    { id: "00001", name: "Stylish T-Shirt", price: 499, image: "https://via.placeholder.com/300x300.png?text=T-Shirt" },
    { id: "00002", name: "Casual Sneakers", price: 1299, image: "https://via.placeholder.com/300x300.png?text=Sneakers" },
    { id: "00003", name: "Classic Watch", price: 1999, image: "https://via.placeholder.com/300x300.png?text=Watch" },
    { id: "00004", name: "Leather Wallet", price: 699, image: "https://via.placeholder.com/300x300.png?text=Wallet" },
  ];

  return (
    <section className="max-w-6xl mx-auto px-4 py-8 mt-8">
      {/* ⭐ Title */}
      <h2 className="text-lg font-semibold text-gray-800 mb-3">
        ⭐Top Products
      </h2>

      {/* 🔗 View All Products link */}
      <div className="mb-8">
        <Link
          href="/products"
          className="text-blue-600 hover:text-blue-700 font-medium text-sm"
        >
          View All Products →
        </Link>
      </div>

      {/* 🛍️ Product grid */}
      <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} {...product} />
        ))}
      </div>
    </section>
  );
}
