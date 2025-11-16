import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { getFirestore, collection, addDoc } from 'firebase/firestore'
import { app } from '../firebase'
import {
  FaEnvelope,
  FaClock,
  FaGlobe,
  FaPaperPlane,
  FaHeadset,
  FaUser,
  FaComment,
  FaCheck,
  FaRocket,
  FaShieldAlt,
  FaQuestion,
  FaSync,
  FaStar
} from 'react-icons/fa'
import SEO from '../components/SEO'
import Footer from '../components/Footer'

// Particle Background Component
const ParticleBackground = () => {
  const particles = Array.from({ length: 30 });
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-10"
          initial={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          animate={{
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
          }}
          transition={{
            duration: Math.random() * 20 + 10,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        />
      ))}
    </div>
  );
};

// Cyber Grid Background
const CyberGrid = () => {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
  );
};

// Floating Contact Icons
const FloatingIcons = () => {
  return (
    <>
      <motion.div
        className="absolute top-1/4 left-10 text-4xl text-blue-400/20"
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <FaEnvelope />
      </motion.div>
      <motion.div
        className="absolute top-1/3 right-20 text-4xl text-green-400/20"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <FaComment />
      </motion.div>
      <motion.div
        className="absolute bottom-1/4 left-1/3 text-4xl text-purple-400/20"
        animate={{
          y: [0, -50, 0],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      >
        <FaHeadset />
      </motion.div>
    </>
  );
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  // Structured Data for Contact Page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "mainEntity": {
      "@type": "Organization",
      "name": "VaultKeeper",
      "email": "support@vaultkeeper.com",
      "url": "https://vaultkeeper.com",
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "Customer Support",
        "email": "support@vaultkeeper.com",
        "availableLanguage": "English"
      }
    }
  }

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
      setTimeout(() => setSent(false), 5000)
    } catch (error) {
      alert('Failed to send. Please try again.')
    }

    setSending(false)
  }

  const contactInfo = [
    {
      icon: FaEnvelope,
      title: "Email",
      value: "support@vaultkeeper.com",
      color: "from-blue-500 to-cyan-500",
      delay: 0.1
    },
    {
      icon: FaClock,
      title: "Response Time",
      value: "Within 24 hours",
      color: "from-green-500 to-emerald-500",
      delay: 0.2
    },
    {
      icon: FaGlobe,
      title: "Timezone",
      value: "UTC +5:30",
      color: "from-purple-500 to-pink-500",
      delay: 0.3
    }
  ]

  const faqs = [
    "How do I activate Pro version?",
    "What if I forget my password?",
    "Can I get a refund?",
    "How secure is VaultKeeper?",
    "Is my data backed up?",
    "Can I use on multiple devices?"
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden">
      <SEO
        title="Contact VaultKeeper - Get Support & Feedback"
        description="Contact VaultKeeper support for help with password manager features, technical issues, or feedback. We respond within 24 hours. Email: support@vaultkeeper.com"
        keywords="vaultkeeper contact, password manager support, vaultkeeper help, customer support, technical support"
        canonicalUrl="https://vaultkeeper.com/contact"
        structuredData={structuredData}
      />
      <CyberGrid />
      <ParticleBackground />
      <FloatingIcons />

      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28"
      >
        <div className="text-center space-y-8">
          <motion.h1 
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-6xl md:text-8xl font-black bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
          >
            CONTACT
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light"
          >
            We're here to help you <span className="text-cyan-400 font-bold">secure your digital life</span>
          </motion.p>
        </div>
      </motion.section>

      {/* Main Content */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32"
      >
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left Side - Contact Info */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <h2 className="text-4xl md:text-5xl font-black mb-6 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                Get in Touch
              </h2>
              <p className="text-xl text-gray-300 leading-relaxed">
                Have questions? Need support? Our team is ready to assist you with any inquiries about VaultKeeper.
              </p>
            </motion.div>

            {/* Contact Information Cards */}
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={info.title}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: info.delay }}
                  whileHover={{ scale: 1.02, y: -5 }}
                  className="group bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 hover:border-cyan-400/50 transition-all duration-500"
                >
                  <div className="flex items-center gap-6">
                    <motion.div
                      className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                    >
                      <info.icon className="text-2xl text-white" />
                    </motion.div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-2">{info.title}</h3>
                      <p className="text-gray-300 text-lg">{info.value}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* FAQ Section */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
                  <FaQuestion className="text-xl text-white" />
                </div>
                <h3 className="text-2xl font-bold">Frequently Asked Questions</h3>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {faqs.map((faq, index) => (
                  <motion.div
                    key={faq}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.8 }}
                    className="flex items-start gap-3 p-3 rounded-xl hover:bg-gray-700/50 transition-colors"
                  >
                    <FaStar className="text-yellow-400 text-sm mt-1 flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{faq}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="relative"
          >
            {/* Animated Border */}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"
            />
            
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1">
              <div className="relative bg-gray-900 rounded-2xl p-10">
                <div className="text-center mb-8">
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
                    whileHover={{ scale: 1.1, rotate: 360 }}
                    transition={{ duration: 0.5 }}
                  >
                    <FaPaperPlane className="text-3xl text-white" />
                  </motion.div>
                  <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                    Send Message
                  </h2>
                  <p className="text-gray-300 text-lg">We'll get back to you ASAP</p>
                </div>

                {/* Success Message */}
                <AnimatePresence>
                  {sent && (
                    <motion.div
                      initial={{ opacity: 0, y: -20, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -20, scale: 0.8 }}
                      className="mb-6 p-6 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl border border-green-400/50"
                    >
                      <div className="flex items-center gap-4">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.2, type: "spring" }}
                          className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center"
                        >
                          <FaCheck className="text-2xl text-green-600" />
                        </motion.div>
                        <div className="text-left">
                          <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                          <p className="text-green-100">We'll respond within 24 hours</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Contact Form */}
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name Field */}
                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                  >
                    <label className="block text-lg font-semibold mb-3 text-gray-200">Your Name</label>
                    <div className="relative">
                      <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg"
                        placeholder="Enter your full name"
                        required
                      />
                    </div>
                  </motion.div>

                  {/* Email Field */}
                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                  >
                    <label className="block text-lg font-semibold mb-3 text-gray-200">Email Address</label>
                    <div className="relative">
                      <FaEnvelope className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg" />
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg"
                        placeholder="your@email.com"
                        required
                      />
                    </div>
                  </motion.div>

                  {/* Message Field */}
                  <motion.div
                    initial={{ x: 30, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 }}
                  >
                    <label className="block text-lg font-semibold mb-3 text-gray-200">Your Message</label>
                    <div className="relative">
                      <FaComment className="absolute left-4 top-4 text-gray-400 text-lg" />
                      <textarea
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        rows="6"
                        className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg resize-none"
                        placeholder="Tell us how we can help you..."
                        required
                      />
                    </div>
                  </motion.div>

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileHover={{ scale: sending ? 1 : 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${
                      sending
                        ? 'bg-gray-600 cursor-not-allowed'
                        : 'bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500'
                    }`}
                  >
                    <AnimatePresence>
                      {sending ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center justify-center gap-3"
                        >
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          >
                            <FaSync />
                          </motion.div>
                          SENDING MESSAGE...
                        </motion.div>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="flex items-center justify-center gap-3"
                        >
                          <FaPaperPlane />
                          SEND MESSAGE
                        </motion.div>
                      )}
                    </AnimatePresence>
                    
                    {/* Animated Background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100"
                      transition={{ duration: 0.3 }}
                    />
                  </motion.button>
                </form>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  )
}