import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { getStorage, ref, getDownloadURL } from 'firebase/storage'
import { app } from '../firebase'
import {
  FaDownload,
  FaWindows,
  FaShieldAlt,
  FaCrown,
  FaRocket,
  FaGem,
  FaCheck,
  FaExclamationTriangle,
  FaCog,
  FaDesktop,
  FaMemory,
  FaWifi,
  FaArrowDown,
  FaStar,
  FaLock,
  FaPalette,
  FaSearch,
  FaCloudDownloadAlt,
  FaHeadset,
  FaUser,
  FaStickyNote
} from 'react-icons/fa'
import Footer from '../components/Footer'
import SEO from '../components/SEO'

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

// Floating Download Icon
const FloatingDownloadIcon = () => {
  return (
    <motion.div
      className="absolute top-20 right-20 text-6xl text-blue-400/20"
      animate={{
        y: [0, -20, 0],
        rotate: [0, 5, -5, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <FaDownload />
    </motion.div>
  );
};

export default function Downloads() {
  const [downloading, setDownloading] = useState(false)
  const [activeDownload, setActiveDownload] = useState(null)

  // Structured Data for Downloads Page
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "VaultKeeper",
    "applicationCategory": "SecurityApplication",
    "operatingSystem": "Windows",
    "downloadUrl": "https://vaultkeeper.com/downloads",
    "softwareVersion": "1.0",
    "fileSize": "50MB",
    "logo": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "image": "https://vaultkeeper.com/vaultkeeper_logo.png",
    "description": "Download VaultKeeper - Free and Pro versions available. Secure password manager with military-grade encryption.",
    "offers": [
      {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "INR",
        "name": "VaultKeeper Free",
        "description": "Free version with basic features"
      },
      {
        "@type": "Offer",
        "price": "850",
        "priceCurrency": "INR",
        "name": "VaultKeeper Pro",
        "description": "Premium version with unlimited features"
      }
    ]
  }

  const downloadFree = async () => {
    setDownloading(true)
    setActiveDownload('free')
    try {
      const storage = getStorage(app)
      const fileRef = ref(storage, 'installers/VaultKeeperFree_Setup.exe')
      const url = await getDownloadURL(fileRef)
      window.open(url, '_blank')
    } catch (error) {
      alert('Download failed. Please try again.')
    }
    setDownloading(false)
    setActiveDownload(null)
  }

  const downloadPro = async () => {
    setDownloading(true)
    setActiveDownload('pro')
    try {
      const storage = getStorage(app)
      const fileRef = ref(storage, 'installers/VaultKeeperPro_Setup.exe')
      const url = await getDownloadURL(fileRef)
      window.open(url, '_blank')
    } catch (error) {
      alert('Download failed. Please try again.')
    }
    setDownloading(false)
    setActiveDownload(null)
  }

  const freeFeatures = [
    { icon: FaLock, text: "Store up to 10 passwords" },
    { icon: FaShieldAlt, text: "Store up to 5 documents" },
    { icon: FaCog, text: "Basic encrypted storage" },
    { icon: FaDesktop, text: "Simple clean interface" }
  ]

  const proFeatures = [
  { icon: FaCrown, text: "Unlimited passwords & documents" },
  { icon: FaRocket, text: "Advanced password generator" },
  { icon: FaGem, text: "Password strength indicator" },
  { icon: FaPalette, text: "6+ premium themes" },
  { icon: FaCloudDownloadAlt, text: "Backup & restore functionality" }, // Updated
  { icon: FaSearch, text: "Categories & advanced search" },
  { icon: FaUser, text: "Username & notes fields" }, // Using FaUser instead of FaStar for username
  { icon: FaHeadset, text: "Priority support" }
]

  const systemSpecs = [
    { icon: FaWindows, text: "Windows 10 or Windows 11" },
    { icon: FaDesktop, text: "100 MB free disk space" },
    { icon: FaMemory, text: "2 GB RAM minimum" },
    { icon: FaWifi, text: "Internet for Pro activation" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-x-hidden">
      <SEO
        title="Download VaultKeeper - Free Password Manager for Windows"
        description="Download VaultKeeper password manager for Windows. Free version available with 10 passwords. Pro version with unlimited passwords, premium themes, and advanced features for ₹850/6mo."
        keywords="download password manager, free password manager download, vaultkeeper download, windows password manager, secure password app download"
        canonicalUrl="https://vaultkeeper.com/downloads"
        structuredData={structuredData}
      />
      <CyberGrid />
      <ParticleBackground />
      <FloatingDownloadIcon />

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
            DOWNLOAD
          </motion.h1>
          
          <motion.p 
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-2xl md:text-3xl text-gray-300 max-w-4xl mx-auto font-light"
          >
            Get <span className="text-cyan-400 font-bold">VaultKeeper</span> and secure your digital life in minutes
          </motion.p>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-4xl text-blue-400"
            >
              <FaArrowDown />
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Download Cards Section */}
      <motion.section 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Free Version Card */}
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            whileHover={{ y: -10, scale: 1.02 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10 hover:border-blue-400/50 transition-all duration-500"
          >
            <div className="text-center mb-8">
              <motion.div
                className="w-20 h-20 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300"
                whileHover={{ rotate: 360 }}
              >
                <FaDownload className="text-3xl text-white" />
              </motion.div>
              <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                FREE VERSION
              </h2>
              <p className="text-xl text-gray-300">Perfect for getting started with basic security</p>
            </div>

            {/* Features List */}
            <div className="space-y-4 mb-8">
              {freeFeatures.map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ x: -20, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center text-gray-300 group-hover:text-gray-200 transition-colors"
                >
                  <feature.icon className="text-blue-400 mr-4 text-lg flex-shrink-0" />
                  <span className="text-lg">{feature.text}</span>
                </motion.div>
              ))}
            </div>

            {/* File Info */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              className="bg-gray-700/50 p-6 rounded-2xl mb-8 space-y-3"
            >
              <div className="flex items-center text-gray-300">
                <FaWindows className="text-blue-400 mr-3" />
                <span>Platform: Windows 10/11</span>
              </div>
              <div className="flex items-center text-gray-300">
                <FaDesktop className="text-green-400 mr-3" />
                <span>Size: ~30 MB (installer)</span>
              </div>
              <div className="flex items-center text-gray-300">
                <FaCog className="text-purple-400 mr-3" />
                <span>Professional installation wizard</span>
              </div>
            </motion.div>

            {/* Download Button */}
            <motion.button
              onClick={downloadFree}
              disabled={downloading}
              whileHover={{ scale: downloading ? 1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${
                downloading && activeDownload === 'free'
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-500 hover:to-blue-600'
              }`}
            >
              <AnimatePresence>
                {downloading && activeDownload === 'free' ? (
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
                      <FaDownload />
                    </motion.div>
                    DOWNLOADING...
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center justify-center gap-3"
                  >
                    <FaDownload />
                    DOWNLOAD FREE
                  </motion.div>
                )}
              </AnimatePresence>
              
              {/* Animated Background */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 opacity-0 group-hover:opacity-100"
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>

          {/* Pro Version Card */}
          <motion.div
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            whileHover={{ y: -10, scale: 1.02 }}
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
                  transition={{ delay: 0.3, type: "spring" }}
                  className="absolute -top-4 left-1/2 transform -translate-x-1/2"
                >
                  <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-6 py-2 rounded-full text-sm font-bold flex items-center gap-2">
                    <FaCrown />
                    RECOMMENDED
                  </span>
                </motion.div>

                <div className="text-center mb-8 pt-4">
                  <motion.div
                    className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-400 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform duration-300 shadow-2xl"
                    whileHover={{ rotate: 360 }}
                  >
                    <FaGem className="text-3xl text-white" />
                  </motion.div>
                  <h2 className="text-4xl font-black mb-4 bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
                    PRO VERSION
                  </h2>
                  <p className="text-xl text-gray-200">Professional features for ultimate security</p>
                </div>

                {/* Pro Features */}
                <div className="space-y-4 mb-8">
                  {proFeatures.map((feature, index) => (
                    <motion.div
                      key={feature.text}
                      initial={{ x: 20, opacity: 0 }}
                      whileInView={{ x: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="flex items-center text-white"
                    >
                      <feature.icon className="text-yellow-300 mr-4 text-lg flex-shrink-0" />
                      <span className="text-lg font-semibold">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* File Info */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  className="bg-gray-800/50 p-6 rounded-2xl mb-8 space-y-3 border border-yellow-500/20"
                >
                  <div className="flex items-center text-gray-200">
                    <FaWindows className="text-yellow-400 mr-3" />
                    <span>Platform: Windows 10/11</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <FaDesktop className="text-green-400 mr-3" />
                    <span>Size: ~35 MB (installer)</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <FaCog className="text-purple-400 mr-3" />
                    <span>Professional installation wizard</span>
                  </div>
                  <div className="flex items-center text-gray-200">
                    <FaLock className="text-red-400 mr-3" />
                    <span>License key required</span>
                  </div>
                  <div className="flex items-center text-yellow-300 font-bold">
                    <FaStar className="mr-3" />
                    <span>₹850 for 6 months subscription</span>
                  </div>
                </motion.div>

                {/* Download Button */}
                <motion.button
                  onClick={downloadPro}
                  disabled={downloading}
                  whileHover={{ scale: downloading ? 1 : 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-5 rounded-2xl font-bold text-xl transition-all duration-300 relative overflow-hidden group ${
                    downloading && activeDownload === 'pro'
                      ? 'bg-gray-600 cursor-not-allowed'
                      : 'bg-gradient-to-r from-yellow-400 to-orange-400 hover:from-yellow-300 hover:to-orange-300 text-gray-900'
                  }`}
                >
                  <AnimatePresence>
                    {downloading && activeDownload === 'pro' ? (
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
                          <FaDownload />
                        </motion.div>
                        DOWNLOADING PRO...
                      </motion.div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex items-center justify-center gap-3"
                      >
                        <FaGem />
                        DOWNLOAD PRO
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.button>

                <motion.p
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: 0.8 }}
                  className="text-center mt-4 text-yellow-200 text-sm"
                >
                  Need a license? <Link to="/pricing" className="underline font-bold hover:text-yellow-100 transition-colors">Buy here</Link>
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Installation Instructions */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-20"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10"
        >
          <h2 className="text-4xl font-black mb-8 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent text-center">
            INSTALLATION GUIDE
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              {[
                { step: "1", title: "Download", desc: "Click download button (gets installer)" },
                { step: "2", title: "Run Installer", desc: "Double-click VaultKeeper_Setup.exe" },
                { step: "3", title: "Follow Wizard", desc: "Choose location, shortcuts, etc." }
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ x: -30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="space-y-6">
              {[
                { step: "4", title: "Install", desc: "Click Install and wait for completion" },
                { step: "5", title: "Launch", desc: "App opens automatically or from Start Menu" },
                { step: "6", title: "Activate Pro", desc: "Enter license key when prompted" }
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ x: 30, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-cyan-500 rounded-full flex items-center justify-center font-bold text-white flex-shrink-0">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Security Warning */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="mt-8 p-6 bg-yellow-600/20 border border-yellow-600/50 rounded-2xl"
          >
            <div className="flex items-start gap-4">
              <FaExclamationTriangle className="text-yellow-400 text-2xl flex-shrink-0 mt-1" />
              <div>
                <h4 className="text-lg font-bold text-yellow-300 mb-2">Security Notice</h4>
                <p className="text-yellow-200/80 text-sm">
                  Windows may show a warning because the app is not code-signed. This is normal for independent software. 
                  The app is completely safe and does not contain any malware. Your security is our top priority.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* System Requirements */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-32"
      >
        <motion.div
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-3xl p-10"
        >
          <h2 className="text-4xl font-black mb-8 bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent text-center">
            SYSTEM REQUIREMENTS
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6">
            {systemSpecs.map((spec, index) => (
              <motion.div
                key={spec.text}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 p-4 bg-gray-700/30 rounded-2xl hover:bg-gray-700/50 transition-colors"
              >
                <spec.icon className="text-2xl text-green-400 flex-shrink-0" />
                <span className="text-lg text-gray-200">{spec.text}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <Footer />
    </div>
  )
}