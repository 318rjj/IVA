import { motion } from 'framer-motion';

export default function TeamsSection() {
  const teams = [
    { id: 1, name: 'Blue Dragons', color: '#0052CC', logo: '🐉' },
    { id: 2, name: 'Gold Eagles', color: '#FFB81C', logo: '🦅' },
    { id: 3, name: 'Red Titans', color: '#DC2626', logo: '⚔️' },
    { id: 4, name: 'Silver Hawks', color: '#C0C0C0', logo: '🦅' },
    { id: 5, name: 'Black Panthers', color: '#1A1A1A', logo: '🐆' },
    { id: 6, name: 'Green Vipers', color: '#10B981', logo: '🐍' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-72 h-72 bg-iva-blue rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-iva-gold rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-4">
            <span className="bg-gradient-to-r from-iva-blue to-iva-gold bg-clip-text text-transparent">
              THE 6 TEAMS
            </span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Meet the elite teams competing in the IVA Football League
          </p>
        </motion.div>

        {/* Teams Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {teams.map((team) => (
            <motion.div
              key={team.id}
              variants={itemVariants}
              whileHover={{ y: -10, boxShadow: `0 0 30px ${team.color}40` }}
              className="group relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-opacity-50 transition-all duration-300"
              style={{
                borderColor: `${team.color}40`,
                hoverBorderColor: `${team.color}80`,
              }}
            >
              {/* Team Color Bar */}
              <div
                className="h-1 w-full"
                style={{ backgroundColor: team.color }}
              ></div>

              {/* Content */}
              <div className="p-8">
                {/* Logo */}
                <motion.div
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  className="text-6xl mb-4"
                >
                  {team.logo}
                </motion.div>

                {/* Team Name */}
                <h3 className="text-2xl font-bold text-white mb-2">
                  {team.name}
                </h3>

                {/* Stats */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-gray-700/30 p-3 rounded-lg">
                    <div className="text-xs text-gray-400">Record</div>
                    <div className="text-lg font-bold text-white">8-1</div>
                  </div>
                  <div className="bg-gray-700/30 p-3 rounded-lg">
                    <div className="text-xs text-gray-400">Ranking</div>
                    <div className="text-lg font-bold text-white">#1</div>
                  </div>
                </div>

                {/* View Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full py-2 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-semibold rounded-lg transition-all duration-300"
                >
                  View Team
                </motion.button>
              </div>

              {/* Hover Effect */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ backgroundColor: team.color }}
              ></div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
