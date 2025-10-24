"use client";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Link from "next/link";

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen flex flex-col bg-gray-50 text-gray-800">
      <Navbar />

      <section className="max-w-4xl mx-auto w-full px-6 py-26">
        <h1 className="text-3xl sm:text-4xl font-semibold mb-4">Privacy Policy</h1>
        <p className="text-sm text-gray-600 mb-8">
          Last updated: <strong>{new Date().toLocaleDateString()}</strong>
        </p>

        <article className="space-y-6 text-sm leading-7">
          {/* --- Intro --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">1. Introduction</h2>
            <p>
              Welcome to our eCommerce store. This Privacy Policy explains how we collect, use,
              protect, and share your personal data when you visit or make a purchase from our
              website.
            </p>
          </section>

          {/* --- Account and Info --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">2. Information We Collect</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Account details: name, email, password (encrypted), and contact info.</li>
              <li>Order information: address, payment method, and purchase history.</li>
              <li>Device and browsing data: IP, browser type, and analytics data.</li>
              <li>Cookies for session management and personalization.</li>
            </ul>
          </section>

          {/* --- Use of Data --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">3. How We Use Your Data</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>To process and deliver your orders safely and on time.</li>
              <li>To manage your account and provide customer support.</li>
              <li>To send updates about your orders or important changes.</li>
              <li>To offer discounts, promotions, or recommendations (with your consent).</li>
              <li>To improve our website’s performance, design, and user experience.</li>
            </ul>
          </section>

          {/* --- Payments --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">4. Payment Information</h2>
            <p>
              We never store your full payment card details. All payments are processed securely
              through trusted third-party gateways such as Razorpay, Stripe, or PayPal. These
              services comply with PCI-DSS standards for secure processing.
            </p>
          </section>

          {/* --- Shipping & Returns --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">5. Shipping & Returns Data</h2>
            <p>
              Your shipping address and contact number are shared only with delivery partners to
              ensure timely delivery. Return requests and refunds are handled according to our
              <Link href="/return-policy" className="underline ml-1">
                Return Policy
              </Link>
              .
            </p>
          </section>

          {/* --- Marketing --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">6. Marketing & Communications</h2>
            <p>
              With your consent, we may send promotional emails or SMS about new products, offers,
              or updates. You can unsubscribe anytime using the “unsubscribe” link or by contacting
              support.
            </p>
          </section>

          {/* --- Cookies --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">7. Cookies & Tracking</h2>
            <p>
              Cookies help us improve your shopping experience by remembering preferences,
              customizing recommendations, and analyzing website usage. You can disable cookies via
              browser settings, though some site features may not work properly.
            </p>
          </section>

          {/* --- Analytics --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">8. Analytics & Advertising</h2>
            <p>
              We use analytics tools like Google Analytics or Meta Pixel to understand user
              behavior and improve our marketing. Data shared is anonymized where possible and
              handled per third-party privacy terms.
            </p>
          </section>

          {/* --- Third-Party Sharing --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">9. Third-Party Services</h2>
            <p>
              We may share limited necessary information with trusted vendors such as shipping
              companies, payment processors, and analytics providers. These partners are obligated
              to protect your data and use it only for the intended purpose.
            </p>
          </section>

          {/* --- Security --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">10. Data Security</h2>
            <p>
              We implement SSL encryption, access controls, and secure storage to protect your data.
              However, no system is 100% secure — please use strong passwords and do not share
              credentials.
            </p>
          </section>

          {/* --- Retention --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">11. Data Retention</h2>
            <p>
              We retain your data only as long as necessary for business, legal, or security
              purposes. You can request deletion of your account at any time.
            </p>
          </section>

          {/* --- Your Rights --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">12. Your Rights</h2>
            <ul className="list-disc pl-5 space-y-1">
              <li>Access or correct your account information.</li>
              <li>Request deletion or export of your data.</li>
              <li>Withdraw consent for marketing communications.</li>
              <li>File a complaint if you believe your data is mishandled.</li>
            </ul>
          </section>

          {/* --- Updates --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">13. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time to reflect changes in practices or legal
              requirements. Updated versions will be posted here with a new “Last Updated” date.
            </p>
          </section>

          {/* --- Contact --- */}
          <section>
            <h2 className="text-lg font-medium mb-2">14. Contact Us</h2>
            <p>
              For questions or privacy requests, please email us at{" "}
              <a href="mailto:privacy@yourdomain.com" className="underline">
                privacy@yourdomain.com
              </a>
              .
            </p>
          </section>

          {/* --- Disclaimer --- */}
          <section>
            <p className="text-xs text-gray-500">
              This Privacy Policy template is for general use in eCommerce websites. For full legal
              compliance with GDPR, CCPA, or local data protection laws, consult a professional.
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
