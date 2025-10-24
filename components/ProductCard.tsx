"use client";
import React from "react";
import { addToCart } from "../utils/cartUtils"; // ✅ import cart utility

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ id, name, price, image }: ProductCardProps) {
  const handleAddToCart = () => {
    addToCart({ id, name, price, image });
    alert(`${name} added to cart!`);
  };

  return (
    <div className="bg-white border rounded-lg p-4 text-center hover:shadow-md transition">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-md mb-3"
      />
      <h3 className="text-lg font-semibold text-gray-800">{name}</h3>
      <p className="text-sm text-gray-500 mb-1">Code: {id}</p>
      <p className="text-indigo-600 font-bold text-lg mb-3">₹{price}</p>

      <div className="flex justify-center space-x-3">
        <button
          onClick={handleAddToCart}
          className="px-3 py-1 text-sm border border-indigo-500 text-indigo-600 rounded hover:bg-indigo-50 transition"
        >
          Add to Cart
        </button>
        <button className="px-3 py-1 text-sm bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
          Buy Now
        </button>
      </div>
    </div>
  );
}
