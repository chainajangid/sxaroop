"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function CancellationPolicy() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <section className="flex-grow max-w-5xl mx-auto px-6 py-26">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Cancellation Policy
        </h1>
        <p className="mb-4">
          At <strong>Sxaroop</strong>, we understand that sometimes plans
          change. Our cancellation policy ensures a fair and transparent process
          for all customers.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">1. Order Cancellation Before Dispatch</h2>
        <p className="mb-4">
          Orders can be canceled <strong>within 12 hours</strong> of placement or
          before dispatch (whichever comes first). To cancel an order, please
          contact our support team immediately at{" "}
          <a href="mailto:support@sxaroop.com" className="text-blue-600 underline">
            support@sxaroop.com
          </a>.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">2. After Dispatch</h2>
        <p className="mb-4">
          Once your order has been shipped, we are unable to cancel it. In such
          cases, you may follow our{" "}
          <a href="/return-refund-policy" className="text-blue-600 underline">
            Return & Refund Policy
          </a>{" "}
          to return the item after delivery.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">3. Prepaid Orders</h2>
        <p className="mb-4">
          If a prepaid order is canceled before dispatch, the full refund will
          be issued to your original payment method within{" "}
          <strong>5–10 business days</strong>.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">4. Cash on Delivery (COD) Orders</h2>
        <p className="mb-4">
          COD orders can be canceled before they are shipped. Repeated
          cancellations may lead to restrictions on COD availability for future
          orders.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">5. Failed Transactions</h2>
        <p className="mb-4">
          In case of a failed or incomplete transaction due to technical issues,
          any deducted amount will be automatically refunded to your original
          payment method within a few business days.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">6. Contact Us</h2>
        <p>
          If you need help canceling an order or have questions, please contact
          us at{" "}
          <a href="mailto:help@sxaroop.com" className="text-blue-600 underline">
            help@sxaroop.com
          </a>
          .
        </p>
      </section>
      <Footer />
    </main>
  );
}
