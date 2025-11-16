import SEO from '../components/SEO'
import Footer from '../components/Footer'

export default function RefundPolicy() {
  return (
    <div className="text-white min-h-screen">
      <SEO
        title="Refund & Cancellation Policy - VaultKeeper"
        description="VaultKeeper offers a 50% refund within 2 days of purchase. Learn about our refund policy, eligibility criteria, and how to request a refund for your purchase."
        keywords="vaultkeeper refund, money back guarantee, refund policy, cancellation policy"
        canonicalUrl="https://vaultkeeper.com/refund-policy"
        noindex={true}
      />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Refund & Cancellation Policy</h1>

        <div className="space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Refund Eligibility</h2>
            <p>
              We want you to be completely satisfied with VaultKeeper. If you're not happy with your
              purchase, we offer refunds under the following conditions:
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2-Day Refund Policy</h2>
            <p>
              You can request a <strong>50% refund</strong> within <strong>2 days (48 hours)</strong> of purchase if:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>The software does not work as described</li>
              <li>You encounter technical issues we cannot resolve</li>
              <li>You are not satisfied with the product for any reason</li>
            </ul>
            <p className="mt-4 bg-yellow-900/30 border border-yellow-600/50 rounded-lg p-4">
              <strong>Important:</strong> We offer a 50% refund only. Refund requests made after 48 hours from the date of purchase will NOT be accepted under any circumstances.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Non-Refundable Situations</h2>
            <p>Refunds will NOT be provided in the following cases:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li><strong>After 2 days (48 hours)</strong> from the date of purchase</li>
              <li>If you have shared your license key with others</li>
              <li>If you violate our Terms of Service</li>
              <li>Change of mind after the 2-day period</li>
              <li>Failure to keep backup of your data (we do not store your data)</li>
              <li>License already activated and used extensively</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">How to Request a Refund</h2>
            <p>To request a refund, please follow these steps:</p>
            <ol className="list-decimal list-inside space-y-2 mt-2">
              <li>Email us at <a href="mailto:mirfaizan8803@gmail.com" className="text-blue-400 underline">mirfaizan8803@gmail.com</a></li>
              <li>Include your order ID and license key in the email</li>
              <li>Briefly explain the reason for your refund request</li>
              <li>We will review and respond within 24-48 hours</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Refund Processing Time</h2>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Request Window:</strong> Within 2 days (48 hours) of purchase only</li>
              <li><strong>Approval:</strong> Within 24-48 hours of request</li>
              <li><strong>Processing:</strong> 5-7 business days</li>
              <li><strong>Credit to Account:</strong> 5-10 business days (depending on your bank)</li>
            </ul>
            <p className="mt-2">
              Refunds (50% of purchase amount) will be processed to the original payment method used during purchase.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Cancellation Policy</h2>
            <p>
              Since VaultKeeper is a digital product delivered instantly, cancellations are only
              possible BEFORE the license key is delivered. Once you receive the license key email,
              the purchase is considered complete.
            </p>
            <p className="mt-2">
              To cancel before delivery, immediately contact us at{' '}
              <a href="mailto:mirfaizan8803@gmail.com" className="text-blue-400 underline">mirfaizan8803@gmail.com</a>
              {' '}with your order details.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Refund Amount</h2>
            <p>
              All eligible refunds are processed at <strong>50% of the purchase amount</strong>.
              This means if you paid ₹850 for VaultKeeper Pro (6 months), you will receive ₹425 as a refund.
            </p>
            <p className="mt-2 text-sm italic">
              The 50% refund policy accounts for payment processing fees, administrative costs, and the digital nature of the product.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">License Deactivation</h2>
            <p>
              Upon refund approval, your license key will be deactivated immediately. You will no
              longer have access to VaultKeeper Pro features.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Free Version</h2>
            <p>
              The free version of VaultKeeper does not require purchase and has no refund policy.
              It is provided as-is and can be used indefinitely without any payment.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Chargebacks</h2>
            <p>
              Please contact us before initiating a chargeback with your bank. Chargebacks hurt
              small businesses and may result in permanent ban from our services. We are committed
              to resolving any issues fairly and quickly.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Questions or Concerns</h2>
            <p>
              If you have any questions about our refund policy, please contact:<br />
              Email: <a href="mailto:mirfaizan8803@gmail.com" className="text-blue-400 underline">mirfaizan8803@gmail.com</a>
            </p>
          </section>

          <section className="text-sm text-gray-400 mt-8">
            <p>Last Updated: {new Date().toLocaleDateString('en-IN')}</p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  )
}
