import { motion } from 'framer-motion';
import { FaPlay } from 'react-icons/fa';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-gradient-to-b from-black via-iva-dark to-black">
      {/* Background Video/Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60 z-10"></div>
        <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjIwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDIwIDAgTCAwIDAgMCAyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjMzMzIiBzdHJva2Utd2lkdGg9IjAuNSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMDAiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] bg-fixed"></div>
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-20 h-full flex flex-col justify-center items-center text-center px-4"
      >
        {/* Main Title */}
        <motion.h1
          variants={itemVariants}
          className="text-6xl sm:text-7xl md:text-8xl font-black mb-6 leading-tight"
        >
          <span className="bg-gradient-to-r from-iva-blue via-iva-gold to-iva-blue bg-clip-text text-transparent animate-pulse">
            IVA FOOTBALL
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-xl sm:text-2xl md:text-3xl text-gray-300 mb-8 max-w-3xl"
        >
          Interscholastic Varsity Association Football League
        </motion.p>

        <motion.p
          variants={itemVariants}
          className="text-lg text-gray-400 mb-12"
        >
          Experience the Ultimate High School Football Championship
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(0, 82, 204, 0.6)' }}
            whileTap={{ scale: 0.95 }}
            className="bg-gradient-to-r from-iva-blue to-iva-gold text-white font-bold py-4 px-10 rounded-lg flex items-center justify-center gap-3 text-lg hover:shadow-2xl transition-all duration-300"
          >
            <FaPlay size={20} /> WATCH HIGHLIGHTS
          </motion.button>

          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(255, 184, 28, 0.3)' }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-iva-gold text-iva-gold font-bold py-4 px-10 rounded-lg text-lg hover:bg-iva-gold hover:text-black transition-all duration-300"
          >
            VIEW STANDINGS
          </motion.button>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          variants={itemVariants}
          className="grid grid-cols-3 gap-8 mt-16 px-4"
        >
          {[
            { label: '6 Teams', value: 'Competing' },
            { label: '100+ Games', value: 'Per Season' },
            { label: '1000s', value: 'Of Fans' },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="text-center"
            >
              <div className="text-3xl font-bold text-iva-gold mb-2">{stat.label}</div>
              <div className="text-gray-400">{stat.value}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20"
      >
        <div className="text-iva-gold text-2xl">↓</div>
      </motion.div>
    </div>
  );
}
