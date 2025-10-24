"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ShippingPolicy() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <section className="flex-grow max-w-5xl mx-auto px-6 py-26">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Shipping Policy
        </h1>
        <p className="mb-4">
          Welcome to <strong>Sxaroop</strong>! We’re dedicated to providing you
          with a smooth and transparent shopping experience. Please review our
          shipping policy to understand how we process, ship, and deliver your
          orders.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">1. Order Processing</h2>
        <p className="mb-4">
          All orders are processed within <strong>1–3 business days</strong>.
          Orders are not shipped or delivered on weekends or holidays. If we
          experience a high volume of orders, shipments may be delayed by a few
          days. You will be notified via email in such cases.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">2. Shipping Rates & Delivery Estimates</h2>
        <p className="mb-4">
          Shipping charges for your order will be calculated and displayed at
          checkout. Estimated delivery times:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Standard Shipping: 5–7 business days</li>
          <li>Express Shipping: 2–3 business days</li>
          <li>International Shipping: 7–14 business days</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-3">3. Shipment Confirmation & Tracking</h2>
        <p className="mb-4">
          You will receive a shipment confirmation email once your order has
          shipped containing your tracking number(s). The tracking number will
          be active within 24 hours.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">4. Customs, Duties & Taxes</h2>
        <p className="mb-4">
          <strong>Sxaroop</strong> is not responsible for any customs duties and
          taxes applied to your order. All fees imposed during or after
          shipping—such as tariffs, taxes, or customs fees—are the
          responsibility of the customer.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">5. Damages</h2>
        <p className="mb-4">
          <strong>Sxaroop</strong> is not liable for products damaged or lost
          during shipping. If you received your order damaged, please contact
          the shipment carrier or our support team to file a claim. Save all
          packaging materials and damaged goods before filing.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">6. International Shipping</h2>
        <p className="mb-4">
          We currently ship to select international destinations. Shipping times
          and costs may vary by location. Customers are responsible for ensuring
          the accuracy of the shipping address provided.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">7. Contact Us</h2>
        <p>
          For any questions or concerns regarding shipping, contact our support
          team at{" "}
          <a href="mailto:support@sxaroop.com" className="text-blue-600 underline">
            support@sxaroop.com
          </a>
          .
        </p>
      </section>
      <Footer />
    </main>
  );
}
