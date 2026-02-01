import { motion } from 'framer-motion';

export default function ScoresSection() {
  const games = [
    { id: 1, home: 'Blue Dragons', away: 'Gold Eagles', homeScore: 28, awayScore: 21, status: 'Final', logo1: '🐉', logo2: '🦅' },
    { id: 2, home: 'Red Titans', away: 'Green Vipers', homeScore: 35, awayScore: 14, status: 'Final', logo1: '⚔️', logo2: '🐍' },
    { id: 3, home: 'Silver Hawks', away: 'Black Panthers', homeScore: 24, awayScore: 17, status: 'Final', logo1: '🦅', logo2: '🐆' },
  ];

  return (
    <section className="py-20 bg-black relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
              LATEST SCORES
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Week 9 Results</p>
        </motion.div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {games.map((game, idx) => (
            <motion.div
              key={game.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-iva-gold/30 transition-all duration-300"
            >
              {/* Game Status */}
              <div className="text-center mb-6">
                <span className="inline-block px-4 py-1 bg-iva-gold/20 text-iva-gold text-xs font-bold rounded-full">
                  {game.status}
                </span>
              </div>

              {/* Home Team */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center mb-6"
              >
                <div className="text-5xl mb-2">{game.logo1}</div>
                <div className="text-white font-bold text-lg mb-2">{game.home}</div>
                <div className="text-4xl font-black text-iva-gold">{game.homeScore}</div>
              </motion.div>

              {/* VS */}
              <div className="text-center text-gray-500 font-bold mb-6">VS</div>

              {/* Away Team */}
              <motion.div
                whileHover={{ scale: 1.05 }}
                className="text-center mb-6"
              >
                <div className="text-5xl mb-2">{game.logo2}</div>
                <div className="text-white font-bold text-lg mb-2">{game.away}</div>
                <div className="text-4xl font-black text-iva-gold">{game.awayScore}</div>
              </motion.div>

              {/* View Game */}
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full py-2 bg-gray-700 hover:bg-iva-blue transition-all duration-300 text-white font-bold rounded-lg"
              >
                Box Score
              </motion.button>
            </motion.div>
          ))}
        </div>

        {/* View All Games Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 border-2 border-iva-gold text-iva-gold font-bold rounded-lg hover:bg-iva-gold hover:text-black transition-all duration-300"
          >
            VIEW ALL GAMES
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
