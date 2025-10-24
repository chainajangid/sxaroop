"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { useState, useRef } from "react";
import { Truck, MapPin, FileText, Building2 } from "lucide-react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

export default function InvoicePage() {
  const invoiceRef = useRef<HTMLDivElement>(null);

  const [order] = useState({
    id: "INV-10245",
    date: "22 Oct 2025",
    customer: {
      name: "Sxaroop User",
      address: {
        line1: "12 Park Street",
        line2: "Near Central Mall",
        area: "Downtown",
        city: "Mumbai",
        state: "Maharashtra",
        pincode: "400001",
      },
    },
    products: [
      { id: 1, name: "Wireless Headphones", price: 1999, qty: 1 },
      { id: 2, name: "Smart Watch", price: 2999, qty: 1 },
    ],
    shipping: 100,
    taxRate: 0.18,
  });

  const subtotal = order.products.reduce((sum, p) => sum + p.price * p.qty, 0);
  const tax = subtotal * order.taxRate;
  const total = subtotal + tax + order.shipping;

const handleDownloadPDF = async () => {
  const element = invoiceRef.current;
  if (!element) return;

  // ✅ Added backgroundColor + useCORS to prevent LAB color issues
  const canvas = await html2canvas(element, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff", // Force white background
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDF("p", "mm", "a4");
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = (canvas.height * pageWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pageWidth, pageHeight);
  pdf.save(`${order.id}.pdf`);
};

  return (
    <main className="min-h-screen flex flex-col bg-white text-gray-900">
      <Navbar />

      <section className="flex-grow w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-26">
        {/* Wrap invoice in ref for PDF capture */}
        <div
          ref={invoiceRef}
          className="border border-gray-200 rounded-2xl shadow-sm p-10 bg-white"
        >
          {/* ===== Company Header ===== */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-200 pb-6 mb-8">
            <div>
              <h1 className="text-3xl font-bold text-blue-700 flex items-center gap-2">
                <Building2 className="w-6 h-6 text-blue-700" />
                Sxaroop
              </h1>
              <p className="text-gray-600 mt-1 text-sm">
                 Precious Contemporary
              </p>
            </div>
            <div className="mt-4 sm:mt-0 text-right text-sm text-gray-700">
              <p>📍 15 Jewel Arcade, Marine Drive, Mumbai, India</p>
              <p>📞 +91 98765 43210</p>
              <p>✉️ support@sxaroop.com</p>
              <p>🌐 www.sxaroop.com</p>
            </div>
          </div>

          {/* ===== Invoice Header ===== */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
            <div>
              <h2 className="text-2xl font-semibold text-blue-600 flex items-center gap-2">
                <FileText className="w-6 h-6" /> Invoice
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Invoice ID: <span className="font-medium">{order.id}</span>
              </p>
              <p className="text-sm text-gray-600">
                Date: <span className="font-medium">{order.date}</span>
              </p>
            </div>
            <button
              onClick={handleDownloadPDF}
              className="mt-4 sm:mt-0 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition"
            >
              Download PDF
            </button>
          </div>

          {/* ===== Customer Info ===== */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold mb-2 flex items-center gap-2">
              <MapPin className="w-5 h-5 text-blue-600" />
              Billing & Shipping Address
            </h3>
            <p className="text-gray-700 leading-relaxed">
              {order.customer.name}
              <br />
              {order.customer.address.line1}, {order.customer.address.line2}
              <br />
              {order.customer.address.area}, {order.customer.address.city}
              <br />
              {order.customer.address.state} - {order.customer.address.pincode}
            </p>
          </div>

          {/* ===== Order Details ===== */}
          <div>
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <Truck className="w-5 h-5 text-blue-600" />
              Order Details
            </h3>
            <table className="w-full border border-gray-200 rounded-lg overflow-hidden">
              <thead className="bg-gray-100 text-gray-700 text-sm">
                <tr>
                  <th className="py-3 px-4 text-left">Product</th>
                  <th className="py-3 px-4 text-center">Qty</th>
                  <th className="py-3 px-4 text-right">Price</th>
                  <th className="py-3 px-4 text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.products.map((p) => (
                  <tr key={p.id} className="border-t border-gray-200 text-gray-800">
                    <td className="py-3 px-4">{p.name}</td>
                    <td className="py-3 px-4 text-center">{p.qty}</td>
                    <td className="py-3 px-4 text-right">₹{p.price.toFixed(2)}</td>
                    <td className="py-3 px-4 text-right">
                      ₹{(p.price * p.qty).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Totals */}
            <div className="mt-6 text-right space-y-1 text-gray-800">
              <div>Subtotal: ₹{subtotal.toFixed(2)}</div>
              <div>Tax (18%): ₹{tax.toFixed(2)}</div>
              <div>Shipping: ₹{order.shipping.toFixed(2)}</div>
              <div className="font-semibold text-lg border-t pt-3">
                Total: ₹{total.toFixed(2)}
              </div>
            </div>
          </div>

          {/* ===== Footer Note ===== */}
          <div className="mt-10 border-t border-gray-200 pt-4 text-center text-gray-600 text-sm">
            Thank you for shopping with{" "}
            <span className="font-medium text-blue-700">
              Sxaroop
            </span>
            .<br />
            We hope to serve you again soon!
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
