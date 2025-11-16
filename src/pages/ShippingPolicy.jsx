import SEO from '../components/SEO'
import Footer from '../components/Footer'

export default function ShippingPolicy() {
  return (
    <div className="text-white min-h-screen">
      <SEO
        title="Shipping & Delivery Policy - VaultKeeper"
        description="VaultKeeper is a digital product with instant delivery. Learn about our delivery process, timeline, and how to receive your license key immediately after purchase."
        keywords="vaultkeeper shipping, digital delivery, instant download, license delivery"
        canonicalUrl="https://vaultkeeper.com/shipping-policy"
        noindex={true}
      />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Shipping & Delivery Policy</h1>

        <div className="space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Digital Product Delivery</h2>
            <p>
              VaultKeeper is a digital software product. There is no physical shipping involved.
              All products are delivered digitally via email and download links immediately after
              purchase confirmation.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Delivery Process</h2>
            <ol className="list-decimal list-inside space-y-2">
              <li>Complete the payment through our secure payment gateway (Razorpay)</li>
              <li>Receive instant confirmation email with your license key</li>
              <li>Download the software from our Downloads page</li>
              <li>Activate your license using the key provided in the email</li>
            </ol>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Delivery Timeline</h2>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>License Key Delivery:</strong> Instant (within 5 minutes of payment confirmation)</li>
              <li><strong>Software Download:</strong> Available immediately on our website</li>
              <li><strong>Support Response:</strong> Within 24-48 hours</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Delivery Issues</h2>
            <p>
              If you do not receive your license key within 15 minutes of payment:
            </p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Check your spam/junk folder</li>
              <li>Verify the email address provided during purchase</li>
              <li>Contact our support at <a href="mailto:mirfaizan8803@gmail.com" className="text-blue-400 underline">mirfaizan8803@gmail.com</a></li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Contact Information</h2>
            <p>
              For any delivery-related queries, please contact:<br />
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
