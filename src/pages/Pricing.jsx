import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import axios from 'axios';
import {
  FaShieldAlt,
  FaCheck,
  FaCrown,
  FaGem,
  FaRocket,
  FaLock,
  FaFingerprint,
  FaUserShield,
  FaStar,
  FaBolt,
  FaSync,
  FaCloud,
  FaMobile,
  FaDesktop,
  FaKey,
  FaAward
  // Remove FaShield since it's not available
} from 'react-icons/fa';
import SEO from '../components/SEO';
import Footer from '../components/Footer';

// Particle Background Component
const ParticleBackground = () => {
  const particles = Array.from({ length: 40 });
  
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

// Floating Elements
const FloatingElements = () => {
  return (
    <>
      <motion.div
        className="absolute top-20 left-10 text-6xl text-cyan-400/20"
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
        <FaShieldAlt />
      </motion.div>
      <motion.div
        className="absolute top-40 right-20 text-4xl text-green-400/20"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      >
        <FaCrown />
      </motion.div>
      <motion.div
        className="absolute bottom-40 left-1/4 text-5xl text-purple-400/20"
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
        <FaGem />
      </motion.div>
    </>
  );
};

const FIREBASE_FUNCTIONS = {
  createOrder: 'https://us-central1-vault-keeper-b0720.cloudfunctions.net/createOrder',
  verifyPayment: 'https://us-central1-vault-keeper-b0720.cloudfunctions.net/verifyPayment'
};

const RAZORPAY_KEY_ID = 'rzp_live_RgOkmtWqKYR6Rr';

const Pricing = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    country: ''
  });
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // Structured Data for Pricing Page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": "VaultKeeper Pro",
    "description": "Premium password manager and document vault with advanced features",
    "image": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "logo": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "brand": {
      "@type": "Brand",
      "name": "VaultKeeper",
      "logo": "https://vaultkeeper.com/vaultkeeper_logo.png"
    },
    "offers": {
      "@type": "Offer",
      "url": "https://vaultkeeper.com/pricing",
      "priceCurrency": "INR",
      "price": "850",
      "priceValidUntil": "2025-12-31",
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "VaultKeeper"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "1247"
    }
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const handlePayment = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderResponse = await axios.post(FIREBASE_FUNCTIONS.createOrder, {
        amount: 85000
      });

      const { orderId } = orderResponse.data;

      const options = {
        key: RAZORPAY_KEY_ID,
        amount: 85000,
        currency: 'INR',
        name: 'VaultKeeper',
        description: 'VaultKeeper Pro License (6 months)',
        image: window.location.origin + '/vaultkeeper_logo.png',
        order_id: orderId,
        handler: async function (response) {
          try {
            const verifyResponse = await axios.post(FIREBASE_FUNCTIONS.verifyPayment, {
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              signature: response.razorpay_signature,
              name: formData.name,
              email: formData.email,
              country: formData.country
            });

            if (verifyResponse.data.success) {
              alert(`Payment successful! Your license key: ${verifyResponse.data.licenseKey}\n\nCheck your email for details.`);
              setFormData({ name: '', email: '', country: '' });
            }
          } catch (error) {
            alert('Payment verification failed. Please contact support.');
            console.error(error);
          } finally {
            setLoading(false);
          }
        },
        prefill: {
          name: formData.name,
          email: formData.email
        },
        theme: {
          color: '#06b6d4'
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
          }
        }
      };

      const razorpayInstance = new window.Razorpay(options);
      razorpayInstance.open();
    } catch (error) {
      alert('Failed to create order. Please try again.');
      console.error(error);
      setLoading(false);
    }
  };

  const proFeatures = [
    { icon: FaShieldAlt, text: 'Military-grade AES-256 encryption' },
    { icon: FaKey, text: 'Unlimited password storage' },
    { icon: FaBolt, text: 'Secure password generator' },
    { icon: FaSync, text: 'Auto-fill for all websites' },
    { icon: FaCloud, text: 'Encrypted cloud backup' },
    { icon: FaFingerprint, text: 'Biometric authentication' },
    { icon: FaMobile, text: 'Cross-device synchronization' },
    { icon: FaUserShield, text: 'Emergency access features' },
    { icon: FaAward, text: 'Priority email support' },
    { icon: FaStar, text: 'Regular security updates' },
    { icon: FaDesktop, text: '6 premium themes included' },
    { icon: FaRocket, text: '6 months full premium access' }
  ];

  const securityFeatures = [
  { icon: FaLock, label: 'AES-256', desc: 'Military Encryption' },
  { icon: FaFingerprint, label: 'Biometric', desc: 'Secure Access' },
  { icon: FaUserShield, label: 'Zero-Trust', desc: 'Advanced Security' },
  { icon: FaShieldAlt, label: '2FA', desc: 'Extra Protection' } // Using FaShieldAlt instead
];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden">
      <SEO
        title="VaultKeeper Pro Pricing - Get Premium Password Security for ₹850"
        description="Upgrade to VaultKeeper Pro for just ₹850/6 months. Get unlimited passwords, advanced AES-256 encryption, premium themes, password generator, and priority support. Free version available."
        keywords="vaultkeeper pricing, password manager pricing, pro password manager, password security pricing, buy password manager, premium password vault"
        canonicalUrl="https://vaultkeeper.com/pricing"
        structuredData={structuredData}
      />
      <CyberGrid />
      <ParticleBackground />
      <FloatingElements />

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="relative pt-32 pb-20 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring" }}
            className="text-6xl md:text-8xl font-black mb-6"
          >
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
              PRICING
            </span>
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light"
          >
            One plan. <span className="text-cyan-400 font-bold">All features.</span> No hidden fees.
          </motion.p>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-lg text-gray-400 mt-4"
          >
            Get 6 months of complete digital security
          </motion.p>
        </div>
      </motion.section>

      {/* Pricing Section */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="relative py-20"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
            {/* Pricing Card */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              whileHover={{ y: -10, scale: 1.02 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="group relative"
            >
              {/* Animated Border */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"
              />
              
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1">
                <div className="relative bg-gray-900 rounded-2xl p-10">
                  {/* Popular Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3, type: "spring" }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  >
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-400 px-8 py-3 rounded-full flex items-center gap-3 shadow-2xl">
                      <FaCrown className="text-white text-lg" />
                      <span className="text-white font-bold text-lg">BEST VALUE</span>
                    </div>
                  </motion.div>

                  <div className="text-center mb-8 mt-6">
                    <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
                      VAULTKEEPER PRO
                    </h2>
                    <p className="text-xl text-gray-400">6 Months Premium Access</p>
                  </div>

                  {/* Price */}
                  <div className="text-center mb-12">
                    <motion.div
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.4, type: "spring" }}
                      className="flex items-center justify-center gap-2 mb-4"
                    >
                      <span className="text-7xl font-black bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                        ₹850
                      </span>
                    </motion.div>
                    <p className="text-gray-400 text-lg">One-time payment • No recurring charges</p>
                    <p className="text-gray-500 mt-2">≈ ₹142 per month</p>
                  </div>

                  {/* Features List */}
                  <div className="grid md:grid-cols-2 gap-4 mb-12">
                    {proFeatures.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 + idx * 0.05 }}
                        className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-800/50 transition-colors"
                      >
                        <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-r from-green-400 to-cyan-400 rounded-xl flex items-center justify-center mt-0.5">
                          <feature.icon className="text-white text-sm" />
                        </div>
                        <span className="text-gray-300 text-sm leading-relaxed">{feature.text}</span>
                      </motion.div>
                    ))}
                  </div>

                  {/* Security Badges */}
                  <motion.div
                    initial={{ y: 30, opacity: 0 }}
                    whileInView={{ y: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.8 }}
                    className="grid grid-cols-4 gap-4 pt-8 border-t border-gray-700"
                  >
                    {securityFeatures.map((feature, idx) => (
                      <motion.div
                        key={idx}
                        whileHover={{ scale: 1.1 }}
                        className="text-center p-3 rounded-xl bg-gray-800/50 hover:bg-gray-800 transition-colors"
                      >
                        <feature.icon className="text-2xl text-cyan-400 mx-auto mb-2" />
                        <p className="text-xs font-bold text-gray-300">{feature.label}</p>
                        <p className="text-xs text-gray-500">{feature.desc}</p>
                      </motion.div>
                    ))}
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Purchase Form */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              whileHover={{ y: -5 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="group relative"
            >
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-green-500 to-cyan-500 rounded-3xl blur opacity-50 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"
              />
              
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl p-1">
                <div className="relative bg-gray-900 rounded-2xl p-10">
                  <div className="text-center mb-8">
                    <motion.div
                      className="w-20 h-20 bg-gradient-to-br from-green-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6"
                      whileHover={{ scale: 1.1, rotate: 360 }}
                      transition={{ duration: 0.5 }}
                    >
                      <FaRocket className="text-3xl text-white" />
                    </motion.div>
                    <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                      GET PRO NOW
                    </h2>
                    <p className="text-gray-400 text-lg">Instant delivery • Secure payment via Razorpay</p>
                  </div>

                  <form className="space-y-6" onSubmit={handlePayment}>
                    {[
                      { icon: FaUserShield, type: 'text', placeholder: 'Your Full Name', field: 'name' },
                      { icon: FaShieldAlt, type: 'email', placeholder: 'your@email.com', field: 'email' },
                      { icon: FaShieldAlt, type: 'text', placeholder: 'Your Country', field: 'country' }
                    ].map((input, index) => (
                      <motion.div
                        key={input.field}
                        initial={{ x: 30, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 + index * 0.1 }}
                      >
                        <div className="relative">
                          <input.icon className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-xl z-10" />
                          <input
                            type={input.type}
                            placeholder={input.placeholder}
                            value={formData[input.field]}
                            onChange={(e) => setFormData({ ...formData, [input.field]: e.target.value })}
                            className="w-full pl-14 pr-4 py-4 bg-gray-800/50 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:ring-4 focus:ring-cyan-400/20 transition-all duration-300 text-lg relative z-0"
                            required
                          />
                        </div>
                      </motion.div>
                    ))}

                    {/* Payment Summary */}
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.5 }}
                      className="bg-gradient-to-r from-gray-700 to-gray-800 p-6 rounded-xl border border-gray-600"
                    >
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm text-gray-300 mb-2">Total Amount</p>
                          <p className="text-4xl font-black text-green-400">₹850 <span className="text-lg text-gray-400">INR</span></p>
                          <p className="text-sm text-gray-500 mt-1">One-time payment • 6 months access</p>
                        </div>
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 2, repeat: Infinity, repeatDelay: 5 }}
                        >
                          <FaGem className="text-5xl text-cyan-400" />
                        </motion.div>
                      </div>
                    </motion.div>

                    {/* Submit Button */}
                    <motion.button
                      whileHover={{ scale: loading ? 1 : 1.05 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={loading}
                      className="w-full bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 px-8 py-5 rounded-xl font-black text-xl shadow-2xl transition-all duration-300 relative overflow-hidden group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <AnimatePresence>
                        {loading ? (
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
                            PROCESSING PAYMENT...
                          </motion.div>
                        ) : (
                          <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex items-center justify-center gap-3"
                          >
                            <FaShieldAlt className="text-xl" />
                            PAY ₹850 SECURELY NOW
                          </motion.div>
                        )}
                      </AnimatePresence>
                      
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-green-400 to-cyan-400 opacity-0 group-hover:opacity-100"
                        transition={{ duration: 0.3 }}
                      />
                    </motion.button>

                    <div className="text-center space-y-3">
                      <p className="text-sm text-gray-400 flex items-center justify-center gap-2">
                        <FaLock className="text-green-400" />
                        Secure payment powered by Razorpay
                      </p>
                      <p className="text-xs text-gray-500">
                        License key delivered instantly via email after payment
                      </p>
                    </div>
                  </form>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Money-back Guarantee */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="py-20"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-2 border-green-400/30 rounded-2xl p-12 text-center relative overflow-hidden"
          >
            <motion.div
              className="absolute -top-10 -right-10 w-20 h-20 bg-green-400/20 rounded-full blur-xl"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <FaShieldAlt className="text-6xl text-yellow-400 mx-auto mb-6" />
            <h3 className="text-3xl font-black text-white mb-4">2-Day Refund Policy</h3>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-4">
              Not satisfied with VaultKeeper Pro? Request a 50% refund within 2 days (48 hours) of purchase.
            </p>
            <p className="text-sm text-gray-400 max-w-xl mx-auto">
              Your license will be deactivated upon refund approval. Refund requests after 48 hours will not be accepted.
            </p>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
};

export default Pricing;