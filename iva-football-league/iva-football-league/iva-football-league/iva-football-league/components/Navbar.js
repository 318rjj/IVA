import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { FaBars, FaTimes, FaUser } from 'react-icons/fa';

export default function Navbar({ user }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '/' },
    { label: 'TEAMS', href: '/teams' },
    { label: 'STANDINGS', href: '/standings' },
    { label: 'STATS', href: '/stats' },
    { label: 'SCORES', href: '/scores' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed w-full z-50 transition-all duration-300 ${
        scrolled ? 'bg-black/95 backdrop-blur-md shadow-lg' : 'bg-gradient-to-b from-black to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2">
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="text-3xl font-bold bg-gradient-to-r from-iva-blue to-iva-gold bg-clip-text text-transparent"
            >
              IVA
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <motion.div key={link.label} whileHover={{ scale: 1.05 }}>
                <Link
                  href={link.href}
                  className="text-white font-semibold text-sm hover:text-iva-gold transition-colors duration-300 relative group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-iva-gold group-hover:w-full transition-all duration-300"></span>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right Side - User/Login */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="flex items-center space-x-2 bg-iva-blue px-4 py-2 rounded-lg cursor-pointer"
              >
                <FaUser className="text-white" />
                <span className="text-white font-semibold">{user.name || 'Profile'}</span>
              </motion.div>
            ) : (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => (window.location.href = '/api/auth/roblox')}
                className="bg-gradient-to-r from-iva-blue to-iva-gold text-white font-bold px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300"
              >
                ROBLOX LOGIN
              </motion.button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-white text-2xl"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: isOpen ? 1 : 0, height: isOpen ? 'auto' : 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden overflow-hidden"
        >
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="block text-white hover:bg-iva-blue px-3 py-2 rounded-md text-base font-medium"
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            {!user && (
              <button
                onClick={() => {
                  setIsOpen(false);
                  window.location.href = '/api/auth/roblox';
                }}
                className="w-full text-left bg-gradient-to-r from-iva-blue to-iva-gold text-white font-bold px-3 py-2 rounded-md"
              >
                ROBLOX LOGIN
              </button>
            )}
          </div>
        </motion.div>
      </div>
    </motion.nav>
  );
}
