"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Trash2 } from "lucide-react"; // 🗑️ icon

export default function ConfirmOrderPage() {
  const router = useRouter();

  const [products, setProducts] = useState([
    { id: "P001", name: "Stylish T-Shirt", price: 499, qty: 1, image: "/images/product1.jpg" },
    { id: "P002", name: "Casual Sneakers", price: 1299, qty: 1, image: "/images/product2.jpg" },
  ]);

  const [taxRate, setTaxRate] = useState(18); // can later come from dashboard
  const SHIPPING = 100;

  const [formData, setFormData] = useState({
    fullName: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    mobile: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleQtyChange = (id: string, qty: number) => {
    setProducts((prev) => prev.map((item) => (item.id === id ? { ...item, qty } : item)));
  };

  const handleDelete = (id: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== id));
  };

  const handlePlaceOrder = () => {
    router.push("/order-success");
  };

  const subtotal = products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const taxAmount = subtotal * (taxRate / 100);
  const finalTotal = subtotal + SHIPPING;

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <section className="flex-1 max-w-6xl mx-auto px-6 py-26 grid md:grid-cols-2 gap-10">
        {/* Left Column — Order Summary */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Order Summary</h2>

          <div className="space-y-4">
            {products.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl p-4 border shadow-sm flex items-center gap-4 justify-between"
              >
                <div className="flex items-center gap-4 flex-1">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={80}
                    height={80}
                    className="rounded-xl object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-800">{item.name}</h3>
                    <p className="text-xs text-gray-500">Includes {taxRate}% tax</p>

                    <div className="mt-1 flex items-center gap-2 text-sm">
                      <span className="text-gray-600">Qty:</span>
                      <select
                        value={item.qty}
                        onChange={(e) => handleQtyChange(item.id, Number(e.target.value))}
                        className="border rounded-md px-2 py-1 text-sm text-gray-800 focus:ring-2 focus:ring-gray-800 focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>

                    <p className="text-gray-700 font-semibold mt-2">₹{item.price * item.qty}</p>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-500 hover:text-red-700 transition"
                  title="Remove item"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            ))}

            {products.length === 0 && (
              <p className="text-center text-gray-500 py-6 border rounded-lg bg-white">
                No products in your order.
              </p>
            )}
          </div>

          {products.length > 0 && (
            <div className="mt-6 border-t pt-4 space-y-2">
              <div className="flex justify-between text-gray-700">
                <p>Subtotal</p>
                <p>₹{subtotal.toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-700">
                <p>Included Tax ({taxRate}%)</p>
                <p>₹{taxAmount.toFixed(2)}</p>
              </div>
              <div className="flex justify-between text-gray-700">
                <p>Shipping</p>
                <p>₹{SHIPPING}</p>
              </div>
              <div className="flex justify-between items-center border-t pt-3 font-semibold text-gray-900">
                <p>Total</p>
                <p className="text-lg">₹{finalTotal.toFixed(2)}</p>
              </div>
            </div>
          )}
        </div>

        {/* Right Column — Shipping Address */}
        <div>
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Shipping Address</h2>

          <div className="bg-white p-6 rounded-2xl border shadow-sm space-y-4">
            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
            <input
              type="text"
              name="address"
              placeholder="Full Address"
              value={formData.address}
              onChange={handleChange}
              className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
            />
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                name="city"
                placeholder="City"
                value={formData.city}
                onChange={handleChange}
                className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
              <input
                type="text"
                name="state"
                placeholder="State"
                value={formData.state}
                onChange={handleChange}
                className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <input
                type="text"
                name="pincode"
                placeholder="Pincode"
                value={formData.pincode}
                onChange={handleChange}
                className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
              <input
                type="text"
                name="mobile"
                placeholder="Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                className="w-full border rounded-lg p-2.5 text-sm text-gray-800 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-800"
              />
            </div>

            <button
              onClick={handlePlaceOrder}
              disabled={products.length === 0}
              className={`w-full mt-4 py-2.5 rounded-lg transition-all ${
                products.length === 0
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-gray-900 text-white hover:bg-gray-800"
              }`}
            >
              Payment Options
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
