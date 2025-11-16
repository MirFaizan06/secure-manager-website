import { Link } from 'react-router-dom';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect, useState, useRef } from 'react';
import {
  FaShieldAlt,
  FaBolt,
  FaFileAlt,
  FaPalette,
  FaUserShield,
  FaLock,
  FaStar,
  FaCheck,
  FaCrown,
  FaFingerprint,
  FaKey,
  FaRocket,
  FaGem
} from 'react-icons/fa';
import Footer from '../components/Footer';
import Screenshots from '../components/Screenshots';
import SEO from '../components/SEO';

// Particle Background Component
const ParticleBackground = () => {
  const particles = Array.from({ length: 50 });
  
  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-20"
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

// Animated Counter Component
const AnimatedCounter = ({ value, duration = 2 }) => {
  const count = useMotionValue(0);
  const rounded = useTransform(count, latest => Math.round(latest));

  useEffect(() => {
    const controls = animate(count, value, { duration });
    return controls.stop;
  }, [value, count, duration]);

  return <motion.span>{rounded}</motion.span>;
};

// Floating Elements
const FloatingElements = () => {
  return (
    <>
      <motion.div
        className="absolute top-1/4 left-10 w-6 h-6 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full blur-sm"
        animate={{
          y: [0, -30, 0],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <motion.div
        className="absolute top-1/3 right-20 w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-400 rounded-full blur-sm"
        animate={{
          y: [0, 40, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />
      <motion.div
        className="absolute bottom-1/4 left-1/4 w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-400 rounded-full blur-sm"
        animate={{
          y: [0, -50, 0],
          scale: [1, 1.4, 1],
          rotate: [0, 180, 360],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />
    </>
  );
};

// Cyber Grid Background
const CyberGrid = () => {
  return (
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]" />
  );
};

// Main Component
export default function Home() {
  const [isVisible, setIsVisible] = useState(false);
  const constraintsRef = useRef(null);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Structured Data for SEO
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "VaultKeeper",
    "applicationCategory": "SecurityApplication",
    "operatingSystem": "Windows",
    "logo": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "image": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "offers": [
      {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "name": "VaultKeeper Free"
      },
      {
        "@type": "Offer",
        "price": "850",
        "priceCurrency": "INR",
        "name": "VaultKeeper Pro",
        "priceValidUntil": "2025-12-31"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "ratingCount": "1247"
    },
    "description": "Military-grade password manager and document vault with AES-256 encryption. Secure your passwords, files, and sensitive data with zero-knowledge architecture.",
    "features": [
      "AES-256 Military-Grade Encryption",
      "Password Generator",
      "Document Vault",
      "Biometric Authentication",
      "Two-Factor Authentication",
      "Premium Themes",
      "Zero-Knowledge Architecture"
    ],
    "screenshot": "https://vaultkeeper.com/screenshots/main.png"
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden">
      <SEO
        title="VaultKeeper - Secure Password Manager & Document Vault"
        description="VaultKeeper is the ultimate password manager and document vault with AES-256 military-grade encryption. Secure your passwords, documents, and sensitive data. Free and Pro versions available."
        keywords="password manager, document vault, password security, AES-256 encryption, secure password storage, password generator, 2FA, biometric security, digital vault, secure documents, data encryption"
        canonicalUrl="https://vaultkeeper.com"
        structuredData={structuredData}
      />
      <CyberGrid />
      <ParticleBackground />
      <FloatingElements />

      {/* Hero Section */}
      <motion.section 
        ref={constraintsRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center space-y-8 max-w-6xl mx-auto">
          {/* Animated Title */}
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.5 }}
            className="relative"
          >
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-9xl font-black bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 bg-clip-text text-transparent leading-tight"
              animate={{
                backgroundPosition: ["0%", "100%", "0%"],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear",
              }}
              style={{
                backgroundSize: "200% 200%",
              }}
            >
              VAULT
              <br />
              <span className="text-5xl md:text-7xl lg:text-8xl">KEEPER</span>
            </motion.h1>
            
            <motion.div
              className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-cyan-500/20 blur-3xl rounded-full"
              animate={{
                rotate: 360,
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          </motion.div>

          {/* Subtitle */}
          <motion.p 
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light"
          >
            <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent font-bold">
              Military-Grade
            </span> Password & Document Security Suite
          </motion.p>

          {/* Animated Stats */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="grid grid-cols-3 gap-8 max-w-2xl mx-auto py-8"
          >
            {[
              { value: 256, label: "Bit Encryption", suffix: "" },
              { value: 99, label: "Uptime", suffix: "%" },
              { value: 0, label: "Data Breaches", suffix: "" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                className="text-center"
                whileHover={{ scale: 1.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  <AnimatedCounter value={stat.value} />{stat.suffix}
                </div>
                <div className="text-sm text-gray-400 mt-2">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="flex flex-col sm:flex-row justify-center gap-6 pt-8"
          >
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/downloads"
                className="group relative bg-gradient-to-r from-blue-600 to-blue-700 px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl overflow-hidden block"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100 -z-10 rounded-2xl"
                  initial={false}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <FaRocket className="text-xl" />
                  DOWNLOAD FREE
                </span>
              </Link>
            </motion.div>

            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Link
                to="/pricing"
                className="group relative bg-gradient-to-r from-green-600 to-emerald-700 px-12 py-6 rounded-2xl font-bold text-xl shadow-2xl overflow-hidden block"
              >
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 opacity-0 group-hover:opacity-100 -z-10 rounded-2xl"
                  initial={false}
                  transition={{ duration: 0.3 }}
                />
                <span className="relative z-10 flex items-center justify-center gap-3">
                  <FaGem className="text-xl" />
                  GET PRO - ₹850/6mo
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Scroll Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-6 h-10 border-2 border-blue-400 rounded-full flex justify-center"
            >
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-1 h-3 bg-blue-400 rounded-full mt-2"
              />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Features Section */}
      <motion.section 
        className="relative py-32 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-24"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              UNMATCHED SECURITY
            </motion.h2>
            <p className="text-2xl text-gray-300 max-w-4xl mx-auto font-light">
              Enterprise-grade protection with <span className="text-cyan-400 font-bold">zero compromises</span>
            </p>
          </motion.div>

          {/* Enhanced Features Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
            {[
              {
                icon: FaShieldAlt,
                title: "Military-Grade Encryption",
                desc: "AES-256 encryption with zero-knowledge architecture",
                color: "from-blue-500 to-cyan-500",
                delay: 0
              },
              {
                icon: FaBolt,
                title: "Lightning Fast",
                desc: "Instant access with optimized performance",
                color: "from-green-500 to-emerald-500",
                delay: 0.1
              },
              {
                icon: FaFileAlt,
                title: "Smart Document Manager",
                desc: "Organize and secure all important documents",
                color: "from-purple-500 to-pink-500",
                delay: 0.2
              },
              {
                icon: FaPalette,
                title: "Premium Themes",
                desc: "Multiple themes with full customization",
                color: "from-orange-500 to-red-500",
                delay: 0.3
              },
              {
                icon: FaUserShield,
                title: "Advanced Security",
                desc: "2FA, breach monitoring & security alerts",
                color: "from-red-500 to-pink-500",
                delay: 0.4
              },
              {
                icon: FaFingerprint,
                title: "Biometric Access",
                desc: "Fingerprint and face recognition support",
                color: "from-indigo-500 to-purple-500",
                delay: 0.5
              }
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ y: 60, opacity: 0, scale: 0.8 }}
                whileInView={{ y: 0, opacity: 1, scale: 1 }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  transition: { duration: 0.2 }
                }}
                viewport={{ once: true }}
                transition={{ delay: feature.delay, duration: 0.6 }}
                className="group relative bg-gradient-to-br from-gray-800/50 to-gray-900/30 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-8 hover:border-cyan-400/30 transition-all duration-500 overflow-hidden"
              >
                {/* Animated Background */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-10`}
                  transition={{ duration: 0.3 }}
                />
                
                {/* Icon */}
                <motion.div
                  className={`relative w-20 h-20 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.5 }}
                >
                  <feature.icon className="text-3xl text-white" />
                </motion.div>

                {/* Content */}
                <h3 className="text-2xl font-bold mb-4 text-white group-hover:text-cyan-300 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {feature.desc}
                </p>

                {/* Hover Effect Line */}
                <motion.div
                  className="absolute bottom-0 left-0 w-0 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:w-full"
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Pro Section - Enhanced */}
      <motion.section 
        id="pro"
        className="relative py-32 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/20"
        />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.h2 
              className="text-5xl md:text-7xl font-black mb-8 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              GO PRO
            </motion.h2>
            <p className="text-2xl text-gray-300 max-w-2xl mx-auto font-light">
              Unlock the <span className="text-yellow-400 font-bold">ultimate</span> security experience
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Free Plan - Enhanced */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              whileHover={{ y: -10 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500"
            >
              <div className="text-center mb-10">
                <motion.div
                  className="w-24 h-24 bg-gradient-to-br from-gray-600 to-gray-700 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                  whileHover={{ rotate: 360 }}
                >
                  <FaLock className="text-3xl text-gray-400" />
                </motion.div>
                <h3 className="text-4xl font-bold mb-4">FREE</h3>
                <p className="text-xl text-gray-400">For casual users</p>
              </div>
              
              <div className="space-y-5 mb-10">
                {["Up to 10 passwords", "Up to 5 documents", "Basic encryption", "Dark theme only", "Local storage"].map((feature, index) => (
                  <motion.div
                    key={feature}
                    initial={{ x: -20, opacity: 0 }}
                    whileInView={{ x: 0, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center text-gray-400 group-hover:text-gray-300 transition-colors"
                  >
                    <FaCheck className="text-green-400 mr-4 text-xl flex-shrink-0" />
                    <span className="text-lg">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Pro Plan - Ultra Enhanced */}
            <motion.div
              initial={{ x: 50, opacity: 0, scale: 0.9 }}
              whileInView={{ x: 0, opacity: 1, scale: 1 }}
              whileHover={{ 
                y: -15,
                scale: 1.02
              }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, type: "spring" }}
              className="group relative"
            >
              {/* Animated Border */}
              <motion.div
                className="absolute -inset-1 bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-3xl blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"
              />
              
              <div className="relative bg-gradient-to-br from-yellow-500 via-orange-500 to-red-500 rounded-3xl p-1">
                <div className="relative bg-gray-900 rounded-2xl p-10">
                  {/* Popular Badge */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5, type: "spring" }}
                    className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                  >
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-8 py-3 rounded-full text-lg font-bold flex items-center gap-3 shadow-2xl">
                      <FaCrown className="text-xl" />
                      MOST POPULAR
                    </span>
                  </motion.div>
                  
                  <div className="text-center mb-10 pt-4">
                    <motion.div
                      className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl"
                      whileHover={{ rotate: 360 }}
                    >
                      <FaStar className="text-3xl text-white" />
                    </motion.div>
                    <h3 className="text-4xl font-bold mb-2">PRO</h3>
                    <motion.div
                      className="text-3xl font-black mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"
                      initial={{ scale: 0.5 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3, type: "spring" }}
                    >
                      ₹850 <span className="text-xl text-gray-300">/ 6 months</span>
                    </motion.div>
                    <p className="text-xl text-gray-200">Complete security suite</p>
                  </div>
                  
                  <div className="space-y-5 mb-10">
                    {[
                      "Unlimited passwords & documents",
                      "Advanced AES-256 encryption", 
                      "Password generator & strength indicator",
                      "6+ premium themes with customization",
                      "Categories, tags & advanced organization",
                      "Priority support & regular updates"
                    ].map((feature, index) => (
                      <motion.div
                        key={feature}
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 + 0.3 }}
                        className="flex items-center text-white"
                      >
                        <FaCheck className="text-yellow-300 mr-4 text-xl flex-shrink-0" />
                        <span className="text-lg font-semibold">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                  
                  <Link to="/pricing">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="block w-full bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-gray-900 font-black text-xl py-5 rounded-2xl text-center transition-all duration-300 shadow-2xl"
                    >
                      UPGRADE TO PRO
                    </motion.div>
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Screenshots Section */}
      <Screenshots />

      {/* CTA Section - Get Pro */}
      <motion.section
        id="get-pro"
        className="relative py-32 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black via-cyan-900/10 to-black"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <motion.h2
              className="text-5xl md:text-7xl font-black mb-6 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent"
              whileInView={{ scale: [0.9, 1] }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              Ready to Secure Your Life?
            </motion.h2>
            <p className="text-2xl text-gray-300 mb-12">
              Get VaultKeeper Pro for just ₹850 and enjoy 6 months of enterprise-grade security
            </p>

            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-6 justify-center items-center"
            >
              <Link to="/pricing">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gradient-to-r from-green-500 to-cyan-500 hover:from-green-400 hover:to-cyan-400 px-12 py-6 rounded-2xl font-black text-2xl shadow-2xl shadow-cyan-500/30 transition-all duration-300 flex items-center gap-4"
                >
                  <FaCrown className="text-3xl" />
                  VIEW PRICING
                </motion.button>
              </Link>
              <Link to="/downloads">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="bg-gray-800 hover:bg-gray-700 border-2 border-gray-600 hover:border-cyan-400 px-12 py-6 rounded-2xl font-bold text-xl transition-all duration-300 flex items-center gap-4"
                >
                  <FaRocket className="text-2xl" />
                  Download Free Trial
                </motion.button>
              </Link>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="mt-12 flex items-center justify-center gap-8 text-gray-400"
            >
              <div className="flex items-center gap-2">
                <FaCheck className="text-green-400" />
                <span>30-Day Money Back</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck className="text-green-400" />
                <span>Instant Delivery</span>
              </div>
              <div className="flex items-center gap-2">
                <FaCheck className="text-green-400" />
                <span>Secure Payment</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <Footer />
    </div>
  );
}