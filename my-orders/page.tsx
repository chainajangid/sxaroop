"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Package, Truck, CheckCircle, Clock } from "lucide-react";

export default function MyOrdersPage() {
  const [orders] = useState([
    {
      id: "ORD12345",
      date: "Oct 20, 2025",
      product: "Stylish T-Shirt",
      status: "Shipped",
      price: "₹499",
      image: "/images/product1.jpg",
    },
    {
      id: "ORD12346",
      date: "Oct 17, 2025",
      product: "Casual Sneakers",
      status: "Delivered",
      price: "₹1,299",
      image: "/images/product2.jpg",
    },
    {
      id: "ORD12347",
      date: "Oct 10, 2025",
      product: "Denim Jacket",
      status: "Processing",
      price: "₹1,999",
      image: "/images/product3.jpg",
    },
  ]);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Processing":
        return <Clock className="text-yellow-500" />;
      case "Shipped":
        return <Truck className="text-blue-500" />;
      case "Delivered":
        return <CheckCircle className="text-green-500" />;
      default:
        return <Package className="text-gray-500" />;
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 flex flex-col">
      <Navbar />

      <section className="flex-1 max-w-5xl mx-auto p-6">
        <h1 className="text-2xl font-semibold mb-6 text-gray-800">My Orders</h1>

        <div className="grid gap-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-white p-5 rounded-2xl shadow-sm border flex items-center justify-between hover:shadow-md transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={order.image}
                  alt={order.product}
                  className="w-20 h-20 rounded-xl object-cover border"
                />
                <div>
                  <h2 className="font-semibold text-gray-800">
                    {order.product}
                  </h2>
                  <p className="text-sm text-gray-500">Order ID: {order.id}</p>
                  <p className="text-sm text-gray-500">Date: {order.date}</p>
                </div>
              </div>

              <div className="text-right">
                <div className="flex items-center justify-end gap-2 text-sm font-medium">
                  {getStatusIcon(order.status)}
                  <span
                    className={
                      order.status === "Delivered"
                        ? "text-green-600"
                        : order.status === "Shipped"
                        ? "text-blue-600"
                        : "text-yellow-600"
                    }
                  >
                    {order.status}
                  </span>
                </div>
                <p className="text-gray-700 font-semibold mt-2">{order.price}</p>
                <button className="mt-3 text-sm text-white bg-gray-900 hover:bg-gray-800 px-4 py-1.5 rounded-full">
                  Track Order
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
