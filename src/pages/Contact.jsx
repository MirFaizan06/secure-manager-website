import { useState } from 'react'
import { getFirestore, collection, addDoc } from 'firebase/firestore'
import { app } from '../firebase'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSending(true)

    try {
      const db = getFirestore(app)
      await addDoc(collection(db, 'feedback'), {
        ...formData,
        timestamp: new Date().toISOString()
      })
      setSent(true)
      setFormData({ name: '', email: '', message: '' })
      setTimeout(() => setSent(false), 3000)
    } catch (error) {
      alert('Failed to send. Please try again.')
    }

    setSending(false)
  }

  return (
    <div className="text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 py-20">
        <h1 className="text-4xl font-bold text-center mb-12">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
            <p className="text-gray-300 mb-6">
              Have questions? Need support? We're here to help!
            </p>

            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <span className="text-2xl">📧</span>
                <div>
                  <p className="font-semibold">Email</p>
                  <p className="text-gray-300">support@vaultkeeper.com</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-2xl">⏱️</span>
                <div>
                  <p className="font-semibold">Response Time</p>
                  <p className="text-gray-300">Within 24 hours</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <span className="text-2xl">🌍</span>
                <div>
                  <p className="font-semibold">Timezone</p>
                  <p className="text-gray-300">UTC +5:30</p>
                </div>
              </div>
            </div>

            <div className="mt-8 p-6 bg-gray-800 rounded-lg">
              <h3 className="font-bold mb-3">Frequently Asked Questions</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li>• How do I activate Pro version?</li>
                <li>• What if I forget my password?</li>
                <li>• Can I get a refund?</li>
                <li>• How secure is VaultKeeper?</li>
              </ul>
            </div>
          </div>

          <div>
            <div className="bg-gray-800 p-8 rounded-lg">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              {sent && (
                <div className="mb-4 p-4 bg-green-600/20 border border-green-600 rounded-lg">
                  Message sent successfully!
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-700 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-700 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows="5"
                    className="w-full px-4 py-3 bg-gray-700 rounded-lg border border-gray-600 focus:outline-none focus:border-blue-500"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 px-6 py-3 rounded-lg font-semibold"
                >
                  {sending ? 'Sending...' : 'Send Message'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
