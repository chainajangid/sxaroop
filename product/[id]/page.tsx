"use client";
import { useParams } from "next/navigation";
import React, { useState } from "react";
import Navbar from "../../components/Navbar"; // ✅ updated path for dynamic folder

export default function ProductDetailsPage() {
  const { id } = useParams();

  const product = {
    id,
    name: "Stylish T-Shirt",
    price: 499,
    images: [
      "https://via.placeholder.com/600x600.png?text=Main+Image",
      "https://via.placeholder.com/600x600.png?text=Side+1",
      "https://via.placeholder.com/600x600.png?text=Side+2",
      "https://via.placeholder.com/600x600.png?text=Side+3",
    ],
    description:
      "This stylish t-shirt is made from high-quality cotton fabric, providing comfort and durability. Perfect for casual outings or daily wear.",
    details: [
      { label: "Fabric", value: "100% Cotton" },
      { label: "Fit", value: "Regular" },
      { label: "Color", value: "Blue" },
      { label: "Brand", value: "Sxaroop Wear" },
    ],
  };

  const [mainImage, setMainImage] = useState(product.images[0]);

  return (
    <main className="bg-white min-h-screen">
      <Navbar />

      <section className="max-w-6xl mx-auto px-4 py-26">
        {/* top: product details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* left: images */}
          <div>
            <img
              src={mainImage}
              alt={product.name}
              className="w-full h-[500px] object-cover rounded-lg border mb-4"
            />
            <div className="flex gap-3 justify-center">
              {product.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt={`thumb-${i}`}
                  onClick={() => setMainImage(img)}
                  className={`w-20 h-20 object-cover border rounded-md cursor-pointer transition ${
                    mainImage === img
                      ? "ring-2 ring-indigo-500"
                      : "hover:scale-105"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* right: info */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-4 text-gray-900">
                {product.name}
              </h1>
              <p className="text-gray-500 mb-2">Product ID: {product.id}</p>
              <p className="text-indigo-600 text-2xl font-semibold mb-6">
                ₹{product.price}
              </p>

              <p className="text-gray-700 mb-8 leading-relaxed">
                {product.description}
              </p>

              <ul className="space-y-3 mb-8">
                {product.details.map((d, i) => (
                  <li key={i} className="flex justify-between border-b pb-2">
                    <span className="font-medium text-gray-800">
                      {d.label}:
                    </span>
                    <span className="text-gray-700">{d.value}</span>
                  </li>
                ))}
              </ul>

              <div className="flex gap-4">
                <button className="px-6 py-2 border border-indigo-500 text-indigo-600 rounded hover:bg-indigo-50 transition">
                  Add to Cart
                </button>
                <button className="px-6 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition">
                  Buy Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* bottom: more info */}
        <div className="mt-20 border-t pt-10">
          <h2 className="text-2xl font-semibold mb-4 text-gray-900">
            More Product Information
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Our Stylish T-Shirt is designed for comfort and fashion. With
            premium stitching, breathable fabric, and lasting colors, it’s
            perfect for your everyday style. Pair it with jeans, joggers, or
            shorts to complete your look.
          </p>
        </div>

        {/* similar products */}
        <div className="mt-20">
          <h2 className="text-2xl font-semibold mb-6 text-gray-900">
            You may also like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {[
              {
                id: "00005",
                name: "Casual Hoodie",
                price: 899,
                image: "https://via.placeholder.com/300x300.png?text=Hoodie",
              },
              {
                id: "00006",
                name: "Denim Jacket",
                price: 1599,
                image: "https://via.placeholder.com/300x300.png?text=Jacket",
              },
              {
                id: "00007",
                name: "Running Shoes",
                price: 1799,
                image: "https://via.placeholder.com/300x300.png?text=Shoes",
              },
              {
                id: "00008",
                name: "Stylish Cap",
                price: 299,
                image: "https://via.placeholder.com/300x300.png?text=Cap",
              },
            ].map((p) => (
              <div
                key={p.id}
                className="border rounded-lg p-4 text-center hover:shadow-md transition cursor-pointer bg-white"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-48 object-cover rounded-md mb-3"
                />
                <h3 className="text-lg font-semibold text-gray-800">
                  {p.name}
                </h3>
                <p className="text-indigo-600 font-bold">₹{p.price}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
