import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaInstagram, FaGithub, FaHeart } from 'react-icons/fa';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Product',
      links: [
        { name: 'Features', path: '/' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Downloads', path: '/downloads' },
        { name: 'Security', path: '/' }
      ]
    },
    {
      title: 'Legal',
      links: [
        { name: 'Terms of Service', path: '/terms' },
        { name: 'Shipping Policy', path: '/shipping-policy' },
        { name: 'Refund Policy', path: '/refund-policy' }
      ]
    },
    {
      title: 'Support',
      links: [
        { name: 'Contact Us', path: '/contact' },
        { name: 'Downloads', path: '/downloads' },
        { name: 'Pricing', path: '/pricing' }
      ]
    }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      className="relative bg-gray-900 border-t border-gray-800 py-12 z-10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <motion.div
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.3 }}
              >
                <img
                  src="/vaultkeeper_logo.png"
                  alt="VaultKeeper Logo"
                  width="48"
                  height="48"
                  loading="lazy"
                  className="h-12 w-auto object-contain"
                />
              </motion.div>
              <div>
                <span className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                  VaultKeeper
                </span>
                <p className="text-xs text-gray-400 font-semibold tracking-wider mt-1">
                  SECURE YOUR DIGITAL LIFE
                </p>
              </div>
            </Link>
            <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-md">
              Professional password manager with military-grade encryption. 
              Keep your digital identity safe and accessible.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-3">
              {[
                { icon: FaInstagram, href: 'https://www.instagram.com/is_anxt/', label: 'Instagram' },
                { icon: FaGithub, href: 'https://github.com', label: 'GitHub' }
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:bg-gray-700 transition-all duration-200"
                  aria-label={social.label}
                >
                  <social.icon className="text-lg" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {footerLinks.map((section, idx) => (
            <motion.div
              key={section.title}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
            >
              <h3 className="text-white font-semibold text-base mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-400 hover:text-cyan-400 transition-colors duration-200 text-sm inline-flex items-center gap-2 group cursor-pointer"
                    >
                      <span className="w-0 h-0.5 bg-cyan-400 group-hover:w-3 transition-all duration-200 rounded-full"></span>
                      <span className="group-hover:translate-x-1 transition-transform duration-200">{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="pt-6 border-t border-gray-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-2 text-sm">
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="text-gray-400"
              >
                © 2025 <span className="text-cyan-400 font-semibold">VaultKeeper</span>. All rights reserved.
              </motion.p>
              
              <motion.p
                initial={{ y: 10, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-gray-500 text-xs flex items-center gap-1"
              >
                Made with <FaHeart className="text-red-400 text-xs" /> for security
              </motion.p>
            </div>

            {/* Developer Credit */}
            <motion.div
              initial={{ y: 10, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center md:text-right"
            >
              <motion.a
                href="https://client-three-ochre-45.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="text-gray-500 hover:text-cyan-400 transition-all duration-200 text-xs inline-flex items-center gap-1 group cursor-pointer"
              >
                <span>Developed by</span>
                <span className="text-cyan-400 group-hover:underline font-semibold group-hover:text-cyan-300">
                  The NxT LvL
                </span>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;