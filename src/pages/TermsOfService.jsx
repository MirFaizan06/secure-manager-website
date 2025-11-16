import SEO from '../components/SEO'
import Footer from '../components/Footer'

export default function TermsOfService() {
  return (
    <div className="text-white min-h-screen">
      <SEO
        title="Terms of Service - VaultKeeper"
        description="Read VaultKeeper's Terms of Service. Learn about license agreements, user responsibilities, payment terms, and data security policies for our password manager."
        keywords="vaultkeeper terms, terms of service, license agreement, user agreement"
        canonicalUrl="https://vaultkeeper.com/terms"
        noindex={true}
      />
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold mb-8">Terms of Service</h1>

        <div className="space-y-6 text-gray-300">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">1. Acceptance of Terms</h2>
            <p>
              By accessing and using VaultKeeper software, you accept and agree to be bound by
              the terms and provision of this agreement. If you do not agree to these terms,
              please do not use our software.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">2. License Grant</h2>
            <p>
              VaultKeeper grants you a non-exclusive, non-transferable license to use the software
              for personal or business use. The license is valid for 6 months from the date of purchase
              for VaultKeeper Pro.
            </p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li><strong>Free Version:</strong> Limited features, free forever</li>
              <li><strong>Pro Version:</strong> Full features, ₹850 for 6 months</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">3. User Responsibilities</h2>
            <p>You agree to:</p>
            <ul className="list-disc list-inside space-y-2 mt-2">
              <li>Not share your license key with others</li>
              <li>Use the software only on your authorized devices</li>
              <li>Not reverse engineer, decompile, or disassemble the software</li>
              <li>Not use the software for any illegal purposes</li>
              <li>Keep your master password secure</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">4. Payment Terms</h2>
            <ul className="list-disc list-inside space-y-2">
              <li>All payments are processed securely through Razorpay</li>
              <li>Prices are in Indian Rupees (INR)</li>
              <li>Payment is required before license activation</li>
              <li>License keys are delivered via email immediately after payment</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">5. Refund Policy</h2>
            <p>
              Please refer to our <a href="/refund-policy" className="text-blue-400 underline">Refund Policy</a> page
              for detailed information about refunds and cancellations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">6. Data Security</h2>
            <p>
              VaultKeeper stores all your passwords and documents locally on your device with
              AES-256 encryption. We do not have access to your data, master password, or stored information.
              You are solely responsible for backing up your data.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">7. Disclaimer of Warranties</h2>
            <p>
              VaultKeeper is provided "as is" without warranty of any kind. We do not guarantee that
              the software will be error-free or uninterrupted. Use at your own risk.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">8. Limitation of Liability</h2>
            <p>
              VaultKeeper shall not be liable for any indirect, incidental, special, consequential,
              or punitive damages resulting from your use or inability to use the software.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">9. License Renewal</h2>
            <p>
              Pro licenses expire after 6 months. You will need to purchase a new license to continue
              using Pro features. Your data will remain intact after expiration, but Pro features will
              be locked until renewal.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">10. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your license if you violate these terms.
              Upon termination, you must cease all use of the software and delete all copies.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">11. Changes to Terms</h2>
            <p>
              We reserve the right to modify these terms at any time. Continued use of the software
              after changes constitutes acceptance of the modified terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">12. Contact Information</h2>
            <p>
              For any questions regarding these terms, please contact:<br />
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
