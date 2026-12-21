export const metadata = {
  title: "Privacy Policy",
  description:
    "What GreenBasket collects, why, who it is shared with, and how to contact us.",
};

const SUPPORT_EMAIL = "srabon361@gmail.com";

/**
 * Real, honest privacy policy for the OAuth consent screen (Google fetches
 * this URL). It describes only what GreenBasket actually does today.
 */
export default function PrivacyPage() {
  return (
    <main className="page wrap" style={{ paddingTop: 32 }}>
      <article className="panel" style={{ maxWidth: 820, margin: "0 auto" }}>
        <h1 style={{ fontSize: 32, marginBottom: 6 }}>Privacy Policy</h1>
        <p className="muted" style={{ marginTop: 0 }}>
          GreenBasket — Smart Grocery Marketplace. Last updated: 21 December 2026.
        </p>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>What we collect</h2>
        <ul>
          <li>
            <b>Account details</b> you give at registration or sign-in: name, email
            address, password (stored only as a secure hash), optional photo URL, phone
            number and delivery address. Google sign-in shares your name, email and
            profile picture with us.
          </li>
          <li>
            <b>Shopping data</b>: your cart, orders, delivery details and payment status.
          </li>
          <li>
            <b>Technical data</b>: the cookies needed to keep you signed in.
          </li>
        </ul>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>Why we use it</h2>
        <ul>
          <li>To create and secure your account, and show the right dashboard for your role.</li>
          <li>To build your basket, place orders and deliver them through the store you ordered from.</li>
          <li>To record payment status for your orders and show your order history.</li>
        </ul>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>Payments</h2>
        <p>
          You can pay cash on delivery or online through SSLCommerz. Card and mobile
          banking details are entered on the payment gateway&apos;s secure pages — GreenBasket
          never receives or stores your card number.
        </p>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>Who we share it with</h2>
        <ul>
          <li>The <b>store</b> you ordered from, so it can prepare and deliver your groceries.</li>
          <li>
            <b>SSLCommerz</b>, our payment gateway, to process online payments.
          </li>
          <li>
            <b>Google</b>, when you choose Google sign-in (governed by Google&apos;s own
            privacy policy).
          </li>
        </ul>
        <p>We do not sell your personal data.</p>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>Retention and your choices</h2>
        <p>
          Order records are kept for the store&apos;s accounting while the marketplace runs.
          You can update your profile details at any time from your dashboard. To ask for
          a copy or deletion of your account data, email us.
        </p>

        <h2 style={{ fontSize: 22, marginTop: 24 }}>Contact</h2>
        <p>
          Questions about this policy or your data:{" "}
          <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>
        </p>
      </article>
    </main>
  );
}
