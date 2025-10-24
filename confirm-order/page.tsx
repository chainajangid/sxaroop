"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  CreditCard,
  Smartphone,
  Wallet,
  MapPin,
  Home,
  Truck,
} from "lucide-react";
import {
  FaCcVisa,
  FaCcMastercard,
  FaCcAmex,
  FaGooglePay,
  FaMoneyBillWave,
} from "react-icons/fa6";

export default function ConfirmOrderPage() {
  const [address, setAddress] = useState({
    line1: "",
    line2: "",
    area: "",
    city: "",
    state: "",
    pincode: "",
  });

  const [payment, setPayment] = useState("card");

  const products = [
    { id: 1, name: "Wireless Headphones", price: 1999, qty: 1 },
    { id: 2, name: "Smart Watch", price: 2999, qty: 1 },
  ];

  const subtotal = products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const tax = subtotal * 0.18;
  const shipping = 100;
  const total = subtotal + tax + shipping;

  // ✅ Confirm order (COD or after payment success)
  const handleConfirm = async () => {
    const orderData = {
      address,
      payment,
      products,
      total,
    };

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderData),
      });

      const data = await res.json();

      if (data.success) {
        alert(`✅ Order Confirmed!\nOrder ID: ${data.orderId}`);
      } else {
        alert("❌ Failed to place order. Try again!");
      }
    } catch (error) {
      alert("⚠️ Something went wrong!");
      console.error(error);
    }
  };

  // 💳 Razorpay handler
  const handleRazorpayPayment = async () => {
    const res = await fetch("/api/razorpay-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount: total }),
    });

    const data = await res.json();
    if (!data.success) {
      alert("Failed to create payment order!");
      return;
    }

    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;

    script.onload = () => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: data.order.amount,
        currency: data.order.currency,
        name: "Sxaroop Store",
        description: "Order Payment",
        order_id: data.order.id,
        handler: function (response: any) {
          alert("✅ Payment successful!");
          handleConfirm(); // Confirm order after payment
        },
        theme: { color: "#2563eb" },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    };

    document.body.appendChild(script);
  };

  return (
    <main className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <section className="flex-grow w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-26">
        <h1 className="text-3xl font-semibold mb-10 text-center tracking-tight">
          Confirm Order
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left Section */}
          <div className="space-y-10">
            {/* Address */}
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Delivery Address
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["line1", "line2", "area", "city", "state", "pincode"].map(
                  (field) => (
                    <input
                      key={field}
                      type="text"
                      placeholder={
                        field.charAt(0).toUpperCase() + field.slice(1)
                      }
                      value={address[field as keyof typeof address]}
                      onChange={(e) =>
                        setAddress({
                          ...address,
                          [field]: e.target.value,
                        })
                      }
                      className="border border-gray-300 rounded-lg p-3 w-full focus:ring-2 focus:ring-blue-600 outline-none"
                    />
                  )
                )}
              </div>
            </div>

            {/* Payment */}
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Wallet className="w-5 h-5 text-blue-600" />
                Payment Method
              </h2>

              <div className="space-y-3">
                {/* Card */}
                <label className="flex items-center justify-between border border-gray-300 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="card"
                      checked={payment === "card"}
                      onChange={(e) => setPayment(e.target.value)}
                      className="accent-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <CreditCard className="text-blue-600 w-5 h-5" />
                      <span className="font-medium">Debit / Credit Card</span>
                    </div>
                  </div>
                  <div className="flex gap-2 text-blue-600">
                    <FaCcVisa size={24} />
                    <FaCcMastercard size={24} />
                    <FaCcAmex size={24} />
                  </div>
                </label>

                {/* UPI */}
                <label className="flex items-center justify-between border border-gray-300 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="upi"
                      checked={payment === "upi"}
                      onChange={(e) => setPayment(e.target.value)}
                      className="accent-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <Smartphone className="text-green-600 w-5 h-5" />
                      <span className="font-medium">
                        UPI / BHIM / Net Banking
                      </span>
                    </div>
                  </div>
                  <FaGooglePay className="text-green-600" size={26} />
                </label>

                {/* COD */}
                <label className="flex items-center justify-between border border-gray-300 rounded-xl p-4 hover:shadow-md transition cursor-pointer">
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="payment"
                      value="cod"
                      checked={payment === "cod"}
                      onChange={(e) => setPayment(e.target.value)}
                      className="accent-blue-600"
                    />
                    <div className="flex items-center gap-2">
                      <FaMoneyBillWave className="text-green-600" size={22} />
                      <span className="font-medium">Cash on Delivery</span>
                    </div>
                  </div>
                </label>
              </div>

              {/* Razorpay Section */}
              {payment !== "cod" && (
                <div className="mt-6 border border-gray-200 rounded-lg p-5 text-center">
                  <p className="text-gray-700 mb-3 text-sm">
                    You’ll be redirected to a secure Razorpay payment gateway.
                  </p>
                  <button
                    onClick={handleRazorpayPayment}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
                  >
                    Pay Securely with Razorpay
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right Section */}
          <div className="border border-gray-200 rounded-2xl p-6 h-fit">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Home className="w-5 h-5 text-blue-600" />
              Order Summary
            </h2>

            <div className="divide-y">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="flex justify-between py-3 text-gray-800"
                >
                  <span>
                    {p.name} × {p.qty}
                  </span>
                  <span className="font-medium">₹{p.price * p.qty}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 space-y-2 text-right text-gray-900">
              <div>Subtotal: ₹{subtotal.toFixed(2)}</div>
              <div>Tax (18%): ₹{tax.toFixed(2)}</div>
              <div className="flex items-center justify-end gap-1">
                <Truck className="w-4 h-4 text-gray-600" />
                <span>Shipping: ₹{shipping.toFixed(2)}</span>
              </div>
              <div className="font-semibold text-lg border-t pt-3">
                Total: ₹{total.toFixed(2)}
              </div>
            </div>

            <button
              onClick={handleConfirm}
              className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg font-semibold text-lg transition"
            >
              Confirm Order
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
