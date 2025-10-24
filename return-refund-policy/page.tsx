"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function ReturnRefundPolicy() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />
      <section className="flex-grow max-w-5xl mx-auto px-6 py-26">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          Return & Refund Policy
        </h1>
        <p className="mb-4">
          Thank you for shopping with <strong>Sxaroop</strong>. We want you to
          be fully satisfied with every purchase. If you are not happy with your
          order, please review our return and refund policy below.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">1. Returns</h2>
        <p className="mb-4">
          You may request a return within <strong>7 days</strong> of receiving
          your product, provided that:
        </p>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>The product is unused and in its original packaging.</li>
          <li>
            All tags, labels, and accessories are intact and returned with the
            product.
          </li>
          <li>
            Proof of purchase (invoice or order confirmation) must be provided.
          </li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-3">2. Non-Returnable Items</h2>
        <ul className="list-disc pl-6 space-y-2 mb-4">
          <li>Customized or personalized items.</li>
          <li>Gift cards and digital downloads.</li>
          <li>Hygiene products such as cosmetics, innerwear, or opened packages.</li>
        </ul>

        <h2 className="text-2xl font-semibold mt-8 mb-3">3. Refunds</h2>
        <p className="mb-4">
          Once we receive and inspect your returned item, we’ll notify you via
          email. Approved refunds will be processed to your original payment
          method within <strong>5–10 business days</strong>.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">4. Exchanges</h2>
        <p className="mb-4">
          We only replace items if they are defective or damaged. If you need to
          exchange it for the same item, contact us at{" "}
          <a href="mailto:support@sxaroop.com" className="text-blue-600 underline">
            support@sxaroop.com
          </a>.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">5. Cancellations</h2>
        <p className="mb-4">
          Orders can be canceled before they are shipped. Once shipped, the
          standard return process applies.
        </p>

        <h2 className="text-2xl font-semibold mt-8 mb-3">6. Contact Us</h2>
        <p>
          For questions or support regarding returns or refunds, reach out to us
          at{" "}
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
