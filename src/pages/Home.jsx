import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="text-white">
      <section className="max-w-7xl mx-auto px-4 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold mb-6">Secure Your Digital Life</h1>
          <p className="text-xl text-gray-300 mb-8">VaultKeeper - Professional Password & Document Manager</p>
          <div className="flex justify-center gap-4">
            <Link to="/downloads" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-semibold">
              Download Free
            </Link>
            <a href="#pro" className="bg-green-600 hover:bg-green-700 px-8 py-3 rounded-lg font-semibold">
              Get Pro - $10/6mo
            </a>
          </div>
        </div>
      </section>

      <section className="bg-gray-800 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">🔐 Encrypted Storage</h3>
              <p className="text-gray-300">Military-grade encryption for all your passwords</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">📄 Document Manager</h3>
              <p className="text-gray-300">Store and organize important documents</p>
            </div>
            <div className="bg-gray-700 p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">🎨 Multiple Themes</h3>
              <p className="text-gray-300">Dark, Light, Neon, Dev, Ocean, Cyber</p>
            </div>
          </div>
        </div>
      </section>

      <section id="pro" className="max-w-7xl mx-auto px-4 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">Upgrade to Pro</h2>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-gray-800 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Free Version</h3>
            <ul className="space-y-3 text-gray-300">
              <li>✓ Up to 10 passwords</li>
              <li>✓ Up to 5 documents</li>
              <li>✓ Basic encryption</li>
              <li>✓ Dark theme only</li>
            </ul>
          </div>
          <div className="bg-gradient-to-br from-green-600 to-blue-600 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Pro Version - $10/6 months</h3>
            <ul className="space-y-3">
              <li>✓ Unlimited passwords</li>
              <li>✓ Unlimited documents</li>
              <li>✓ Password generator</li>
              <li>✓ Strength indicator</li>
              <li>✓ 6 premium themes</li>
              <li>✓ Backup & restore</li>
              <li>✓ Categories & tags</li>
              <li>✓ Priority support</li>
            </ul>
            <a href="#buy" className="mt-6 block bg-white text-green-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold text-center">
              Buy Now
            </a>
          </div>
        </div>
      </section>

      <section id="buy" className="bg-gray-800 py-16">
        <div className="max-w-2xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Get VaultKeeper Pro</h2>
          <div className="bg-gray-700 p-8 rounded-lg">
            <form className="space-y-4" onSubmit={(e) => {
              e.preventDefault()
              // Payment handled by PaymentForm component
            }}>
              <input
                type="text"
                placeholder="Full Name"
                className="w-full px-4 py-3 bg-gray-600 rounded-lg text-white border border-gray-500 focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="email"
                placeholder="Email"
                className="w-full px-4 py-3 bg-gray-600 rounded-lg text-white border border-gray-500 focus:outline-none focus:border-blue-500"
                required
              />
              <input
                type="text"
                placeholder="Country"
                className="w-full px-4 py-3 bg-gray-600 rounded-lg text-white border border-gray-500 focus:outline-none focus:border-blue-500"
                required
              />
              <div className="bg-gray-600 p-4 rounded-lg">
                <p className="text-sm text-gray-300 mb-2">Payment via Razorpay</p>
                <p className="text-2xl font-bold">$10 USD</p>
                <p className="text-sm text-gray-400">6 months subscription</p>
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-700 px-8 py-4 rounded-lg font-semibold text-lg"
              >
                Pay with Card / UPI / Google Pay
              </button>
              <p className="text-xs text-gray-400 text-center">
                License key will be sent to your email after payment
              </p>
            </form>
          </div>
        </div>
      </section>

      <footer className="bg-gray-800 border-t border-gray-700 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-gray-400">
          <p>© 2025 VaultKeeper. All rights reserved.</p>
          <p className="text-sm mt-2">
            This software is proprietary. Unauthorized distribution is prohibited.
          </p>
        </div>
      </footer>
    </div>
  )
}
