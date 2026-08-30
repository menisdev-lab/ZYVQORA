"use client";
import AuthGate from "@/components/AuthGate";
import { Footer, Nav } from "@/components/Shell";

export default function Terms() {
  return (
    <AuthGate>
      <Nav />
      <article className="prose prose-invert mx-auto max-w-3xl px-4 py-12">
        <h1 className="font-display text-5xl">Terms & Conditions</h1>
        <p className="mt-6 text-neutral-300">ZYVQORA is operated by Muhammad Umar and Syed Faaiz Bin Shan e Ali. By creating an account you agree to these terms.</p>
        <h2 className="mt-8 text-2xl">Accounts</h2>
        <p>Users must provide accurate identity, phone and address data. Verification via email/Gmail or WhatsApp/SMS OTP is required. reCAPTCHA is used to reduce abuse.</p>
        <h2 className="mt-8 text-2xl">Orders & payments</h2>
        <p><strong>70% of the order amount must be paid online and the remaining 30% can be paid in cash</strong> according to applicable order terms. Supported methods include Easypaisa, JazzCash, PayPal and other admin-configured methods. Orders are not marked paid unless a payment system confirms the transaction.</p>
        <h2 className="mt-8 text-2xl">Bulk purchase</h2>
        <p>Purchasing more than 7 mobile phones automatically applies a bulk discount. The percentage is set by administrators.</p>
        <h2 className="mt-8 text-2xl">Vendors & repair workers</h2>
        <p>Applications are pending until an administrator approves. Selling or repairing without approval is prohibited. Admins may approve, reject, suspend, remove or restore accounts.</p>
        <h2 className="mt-8 text-2xl">Products, covers, marketplace</h2>
        <p>Custom cover designs are stored with the order. Marketplace search is limited to Pakistan and does not expose sensitive personal data publicly.</p>
        <h2 className="mt-8 text-2xl">Returns</h2>
        <p>Cancellations follow admin-configured policy. Sealed Apple products may be restricted once activated.</p>
        <h2 className="mt-8 text-2xl">Privacy</h2>
        <p>Passwords are hashed by Firebase Auth. Admin credentials are never embedded in public HTML. Role-based access protects Admin and Vendor panels.</p>
        <p className="mt-10 text-sm text-neutral-500">Copyright © 2026 ZYVQORA · Made & Manufactured by Muhammad Umar and Syed Faaiz Bin Shan e Ali</p>
      </article>
      <Footer />
    </AuthGate>
  );
}
