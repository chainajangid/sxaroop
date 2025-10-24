"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function TermsPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />

      <section className="max-w-4xl mx-auto w-full px-6 py-26">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-4">Terms & Conditions</h1>
        <p className="text-sm text-gray-600 mb-8">
          Last updated: <strong>{new Date().toLocaleDateString()}</strong>
        </p>

        <article className="space-y-6 text-sm leading-7">
          {/* --- Introduction --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">1. Introduction</h2>
            <p>
              Welcome to our eCommerce website. By accessing or purchasing from our store, you agree
              to the following Terms & Conditions. Please read them carefully before using our
              services.
            </p>
          </section>

          {/* --- Use of Website --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">2. Use of Website</h2>
            <p>
              You must be at least 18 years old or have parental consent to use this site. You agree
              to provide accurate and complete information when creating an account or placing an
              order.
            </p>
          </section>

          {/* --- Account Responsibilities --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">3. User Accounts</h2>
            <p>
              You are responsible for maintaining the confidentiality of your account credentials.
              We are not liable for any loss or damage arising from unauthorized account access.
            </p>
          </section>

          {/* --- Orders & Payments --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">4. Orders & Payments</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>All prices are listed in your local currency and include applicable taxes.</li>
              <li>We reserve the right to cancel or refuse any order suspected of fraud or misuse.</li>
              <li>
                Payments are securely processed through trusted gateways (e.g., Razorpay, Stripe,
                PayPal). We do not store your full payment details.
              </li>
            </ul>
          </section>

          {/* --- Shipping --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">5. Shipping & Delivery</h2>
            <p>
              Delivery times are estimates and may vary depending on location and logistics. We are
              not responsible for delays caused by couriers or unforeseen circumstances.
            </p>
          </section>

          {/* --- Returns --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">6. Returns & Refunds</h2>
            <p>
              Returns or refunds are accepted in accordance with our{" "}
              <Link href="/return-policy" className="underline">
                Return Policy
              </Link>
              . Products must be returned unused, in original condition, and within the specified
              return window.
            </p>
          </section>

          {/* --- Product Information --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">7. Product Descriptions</h2>
            <p>
              We strive for accuracy in product descriptions, colors, and pricing, but errors may
              occur. We reserve the right to correct such errors without prior notice.
            </p>
          </section>

          {/* --- Intellectual Property --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">8. Intellectual Property</h2>
            <p>
              All content, including text, graphics, logos, images, and software, is the property of
              our company or its licensors. You may not copy, modify, or distribute any material
              without written permission.
            </p>
          </section>

          {/* --- Prohibited Activities --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">9. Prohibited Uses</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Using the site for fraudulent or illegal activities.</li>
              <li>Uploading harmful code or engaging in spamming or phishing.</li>
              <li>Violating intellectual property rights or the rights of others.</li>
            </ul>
          </section>

          {/* --- Limitation of Liability --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">10. Limitation of Liability</h2>
            <p>
              We are not liable for any indirect, incidental, or consequential damages arising from
              your use of this website or products purchased through it.
            </p>
          </section>

          {/* --- Warranty Disclaimer --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">11. Disclaimer of Warranties</h2>
            <p>
              Our website and services are provided “as is” without any warranties, express or
              implied. Product warranties, if applicable, are provided by the respective
              manufacturers.
            </p>
          </section>

          {/* --- Indemnification --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">12. Indemnification</h2>
            <p>
              You agree to indemnify and hold us harmless from any claims, damages, or losses
              resulting from your violation of these Terms or misuse of our services.
            </p>
          </section>

          {/* --- Termination --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">13. Termination</h2>
            <p>
              We may suspend or terminate your account if you breach these Terms. You may also
              terminate your account anytime by contacting our support team.
            </p>
          </section>

          {/* --- Governing Law --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">14. Governing Law</h2>
            <p>
              These Terms are governed by the laws of India (or your country of operation). Any
              disputes will be resolved in the local courts of our registered business location.
            </p>
          </section>

          {/* --- Updates --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">15. Changes to These Terms</h2>
            <p>
              We may revise these Terms from time to time. Continued use of the site after such
              changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          {/* --- Contact --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">16. Contact Us</h2>
            <p>
              For any questions or concerns, please email us at{" "}
              <a href="mailto:support@yourdomain.com" className="underline">
                support@yourdomain.com
              </a>
              .
            </p>
          </section>

          {/* --- Footer Disclaimer --- */}
          <section>
            <p className="text-xs text-gray-500">
              This Terms & Conditions template is general and not a substitute for legal advice.
              Please consult a professional for compliance with your local eCommerce laws.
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
