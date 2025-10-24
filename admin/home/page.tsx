"use client";

import { useState } from "react";
import { CheckCircle, Star } from "lucide-react";
import AdminNavbar from "../components/AdminNavbar";

export default function AdminHomeSettings() {
  const [products] = useState([
    { id: "1", name: "Smart Watch", price: 1999, image: "/watch.jpg" },
    { id: "2", name: "Sneakers", price: 2999, image: "/shoes.jpg" },
    { id: "3", name: "Laptop Bag", price: 899, image: "/bag.jpg" },
    { id: "4", name: "Bluetooth Speaker", price: 1599, image: "/speaker.jpg" },
  ]);

  const [topProducts, setTopProducts] = useState<string[]>(["1", "3"]);

  const toggleTopProduct = (id: string) => {
    if (topProducts.includes(id)) {
      setTopProducts(topProducts.filter((pid) => pid !== id));
    } else {
      setTopProducts([...topProducts, id]);
    }
  };

  const handleSave = () => {
    // in real app: send topProducts to your backend
    alert("Homepage top products updated!");
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-gray-100">
      {/* Header */}
      <AdminNavbar />

      <main className="flex-1 p-6">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-semibold text-white">
            Home Page Settings
          </h1>
          <button
            onClick={handleSave}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            Save Changes
          </button>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((p) => (
            <div
              key={p.id}
              onClick={() => toggleTopProduct(p.id)}
              className={`relative bg-gray-800 rounded-xl shadow-md cursor-pointer p-4 transition hover:shadow-lg ${
                topProducts.includes(p.id)
                  ? "ring-2 ring-blue-500"
                  : "ring-1 ring-transparent"
              }`}
            >
              <img
                src={p.image}
                alt={p.name}
                className="w-full h-40 object-cover rounded-lg mb-3"
              />
              <h3 className="font-semibold text-gray-100">{p.name}</h3>
              <p className="text-gray-400 text-sm mb-2">₹{p.price}</p>

              {topProducts.includes(p.id) ? (
                <CheckCircle
                  className="absolute top-3 right-3 text-blue-500"
                  size={22}
                />
              ) : (
                <Star
                  className="absolute top-3 right-3 text-gray-500"
                  size={22}
                />
              )}
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
