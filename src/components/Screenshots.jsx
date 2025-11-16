import { motion } from 'framer-motion';
import { FaExpand, FaImage } from 'react-icons/fa';

const Screenshots = () => {
  // Placeholder screenshots - user will replace these with actual images
  const screenshots = [
    {
      id: 1,
      title: 'Main Dashboard',
      description: 'Intuitive interface for managing all your passwords',
      image: '/screenshots/dashboard.png', // User will add this
      alt: 'VaultKeeper Dashboard'
    },
    {
      id: 2,
      title: 'Password Generator',
      description: 'Create ultra-secure passwords instantly',
      image: '/screenshots/generator.png', // User will add this
      alt: 'Password Generator'
    },
    {
      id: 3,
      title: 'Security Settings',
      description: 'Advanced encryption and security options',
      image: '/screenshots/security.png', // User will add this
      alt: 'Security Settings'
    }
  ];

  return (
    <section id="screenshots" className="relative py-24 overflow-hidden bg-gradient-to-b from-black via-gray-900 to-black">
      {/* Background Effect */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full px-6 py-2 mb-6"
          >
            <FaImage className="text-cyan-400" />
            <span className="text-cyan-400 font-semibold">Screenshots</span>
          </motion.div>

          <h2 className="text-4xl md:text-6xl font-black mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text text-transparent">
              See It In Action
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Explore VaultKeeper's beautiful and intuitive interface designed for maximum security and ease of use
          </p>
        </motion.div>

        {/* Screenshots Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {screenshots.map((screenshot, idx) => (
            <motion.div
              key={screenshot.id}
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group relative"
            >
              {/* Screenshot Card */}
              <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300">
                {/* Image Container */}
                <div className="relative aspect-video bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center overflow-hidden">
                  {/* Placeholder - will show actual image when user adds it */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <FaImage className="text-6xl text-gray-600" />
                    <p className="absolute bottom-4 text-sm text-gray-500">Add screenshot here</p>
                  </div>

                  {/* Actual Image (hidden until user adds images) */}
                  <img
                    src={screenshot.image}
                    alt={screenshot.alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />

                  {/* Hover Overlay */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  >
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="w-16 h-16 bg-cyan-500/20 backdrop-blur-sm border-2 border-cyan-400 rounded-full flex items-center justify-center"
                    >
                      <FaExpand className="text-2xl text-cyan-400" />
                    </motion.div>
                  </motion.div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                    {screenshot.title}
                  </h3>
                  <p className="text-gray-400 text-sm">
                    {screenshot.description}
                  </p>
                </div>

                {/* Accent Border on Hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-cyan-400/50 rounded-2xl transition-all duration-300 pointer-events-none"></div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-gray-400 mb-6">
            Ready to experience enterprise-grade security?
          </p>
          <motion.a
            href="/pricing"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-cyan-500/30 transition-all duration-300"
          >
            Get Started Now
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Screenshots;
