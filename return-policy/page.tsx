"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function ReturnRefundPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />

      <section className="max-w-4xl mx-auto w-full px-6 py-26">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-4">Return & Refund Policy</h1>
        <p className="text-sm text-gray-600 mb-8">
          Last updated: <strong>{new Date().toLocaleDateString()}</strong>
        </p>

        <article className="space-y-6 text-sm leading-7">
          {/* --- Intro --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">1. Overview</h2>
            <p>
              We want you to love your purchase! If you’re not completely satisfied, we’re here to
              help. This Return & Refund Policy outlines the terms and conditions for product
              returns, exchanges, and refunds on our eCommerce website.
            </p>
          </section>

          {/* --- Eligibility --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">2. Eligibility for Returns</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Items must be returned within <strong>7–14 days</strong> of delivery.</li>
              <li>Products must be unused, unwashed, and in their original packaging.</li>
              <li>
                Items like innerwear, cosmetics, hygiene products, or personalized goods are not
                eligible for return due to safety and hygiene reasons.
              </li>
              <li>
                Proof of purchase (order ID or invoice) is required to process any return or refund.
              </li>
            </ul>
          </section>

          {/* --- Process --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">3. Return Process</h2>
            <ol className="list-decimal pl-5 space-y-1">
              <li>Contact our support team at support@yourdomain.com to request a return.</li>
              <li>Pack the item securely in its original packaging.</li>
              <li>
                Our logistics partner will schedule a pickup or you may ship it back using the
                provided return label.
              </li>
              <li>
                Once we receive and inspect the product, we’ll notify you of the refund or exchange
                status.
              </li>
            </ol>
          </section>

          {/* --- Refunds --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">4. Refunds</h2>
            <p>
              Approved refunds will be processed to your original payment method within{" "}
              <strong>5–10 business days</strong> of product receipt. Depending on your bank or
              payment provider, it may take additional time for the credit to appear.
            </p>
            <p className="mt-2">
              In case of COD (Cash on Delivery) orders, refunds will be issued to your preferred
              payment account (e.g., UPI or bank transfer).
            </p>
          </section>

          {/* --- Exchanges --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">5. Exchanges</h2>
            <p>
              We replace items only if they are defective, damaged, or incorrect. To request an
              exchange, contact us within 7 days of delivery with order details and product photos.
            </p>
          </section>

          {/* --- Non-returnable Items --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">6. Non-returnable / Non-refundable Items</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Gift cards or downloadable software products.</li>
              <li>Opened health, beauty, or hygiene products.</li>
              <li>Customized or made-to-order items.</li>
              <li>Items purchased under clearance or final sale.</li>
            </ul>
          </section>

          {/* --- Shipping Costs --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">7. Return Shipping Costs</h2>
            <p>
              In most cases, return shipping is free for defective or incorrect products. For
              voluntary returns (e.g., change of mind or wrong size), customers may bear the return
              shipping charges unless otherwise stated in the product listing.
            </p>
          </section>

          {/* --- Damaged or Defective Products --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">8. Damaged or Defective Products</h2>
            <p>
              If your product arrives damaged or defective, please contact us within 48 hours of
              delivery with clear photos. We’ll arrange a replacement or full refund at no cost to
              you.
            </p>
          </section>

          {/* --- Late or Missing Refunds --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">9. Late or Missing Refunds</h2>
            <p>
              If you haven’t received a refund after 10 business days, please first check your bank
              account and contact your card issuer. If the issue persists, email us at{" "}
              <a href="mailto:billing@yourdomain.com" className="underline">
                billing@yourdomain.com
              </a>
              .
            </p>
          </section>

          {/* --- Cancellation Policy --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">10. Order Cancellation</h2>
            <p>
              Orders can be canceled within <strong>12 hours</strong> of purchase before they are
              shipped. Once an order is dispatched, cancellation requests cannot be accepted.
            </p>
          </section>

          {/* --- Policy Updates --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">11. Changes to This Policy</h2>
            <p>
              We reserve the right to update or modify this Return & Refund Policy at any time. All
              updates will be reflected on this page with a revised “Last Updated” date.
            </p>
          </section>

          {/* --- Contact --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">12. Contact Us</h2>
            <p>
              For return or refund questions, please contact us at{" "}
              <a href="mailto:support@yourdomain.com" className="underline">
                support@yourdomain.com
              </a>
              .
            </p>
          </section>

          {/* --- Legal Disclaimer --- */}
          <section>
            <p className="text-xs text-gray-500">
              This Return & Refund Policy is a general eCommerce template. Please consult a legal
              advisor for specific requirements in your country or industry.
            </p>
          </section>
        </article>

        <div className="mt-10">
          <Link href="/" className="text-sm underline">
            ← Back to home
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
