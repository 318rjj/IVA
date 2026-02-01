import { motion } from 'framer-motion';
import { FaTrophy, FaFire, FaChartLine } from 'react-icons/fa';

export default function StandingsSection() {
  const standings = [
    { rank: 1, team: 'Blue Dragons', wins: 8, losses: 1, winPct: '.889', logo: '🐉' },
    { rank: 2, team: 'Gold Eagles', wins: 7, losses: 2, winPct: '.778', logo: '🦅' },
    { rank: 3, team: 'Red Titans', wins: 6, losses: 3, winPct: '.667', logo: '⚔️' },
    { rank: 4, team: 'Green Vipers', wins: 5, losses: 4, winPct: '.556', logo: '🐍' },
    { rank: 5, team: 'Silver Hawks', wins: 4, losses: 5, winPct: '.444', logo: '🦅' },
    { rank: 6, team: 'Black Panthers', wins: 3, losses: 6, winPct: '.333', logo: '🐆' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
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
            <span className="bg-gradient-to-r from-iva-gold to-iva-blue bg-clip-text text-transparent">
              STANDINGS
            </span>
          </h2>
          <p className="text-gray-400 text-lg">Current Season Standings</p>
        </motion.div>

        {/* Standings Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: '-100px' }}
          className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 border border-gray-700/30 rounded-xl overflow-hidden backdrop-blur-md"
        >
          {/* Table Header */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 p-6 bg-gradient-to-r from-iva-blue/20 to-iva-gold/20 border-b border-gray-700">
            <div className="text-gray-400 font-bold text-sm uppercase">Rank</div>
            <div className="col-span-1 md:col-span-2 text-gray-400 font-bold text-sm uppercase">Team</div>
            <div className="text-gray-400 font-bold text-sm uppercase">W-L</div>
            <div className="hidden md:block text-gray-400 font-bold text-sm uppercase">Win %</div>
            <div className="hidden md:block text-gray-400 font-bold text-sm uppercase">Status</div>
          </div>

          {/* Table Rows */}
          {standings.map((team, idx) => (
            <motion.div
              key={team.rank}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              viewport={{ once: true }}
              whileHover={{ backgroundColor: 'rgba(255, 184, 28, 0.05)' }}
              className="grid grid-cols-2 md:grid-cols-6 gap-4 p-6 border-b border-gray-700/30 hover:border-iva-gold/30 transition-all duration-300 cursor-pointer"
            >
              {/* Rank */}
              <div className="flex items-center">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="text-2xl font-black text-iva-gold w-8 h-8 flex items-center justify-center"
                >
                  {team.rank === 1 ? '🥇' : team.rank === 2 ? '🥈' : team.rank === 3 ? '🥉' : team.rank}
                </motion.div>
              </div>

              {/* Team */}
              <div className="col-span-1 md:col-span-2 flex items-center gap-3">
                <span className="text-2xl">{team.logo}</span>
                <span className="font-bold text-white">{team.team}</span>
              </div>

              {/* Record */}
              <div className="flex items-center">
                <span className="text-white font-bold">
                  {team.wins}-{team.losses}
                </span>
              </div>

              {/* Win % */}
              <div className="hidden md:flex items-center">
                <span className="text-gray-300">{team.winPct}</span>
              </div>

              {/* Status */}
              <div className="hidden md:flex items-center">
                {team.rank <= 2 && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-1 text-iva-gold"
                  >
                    <FaFire size={16} />
                    <span className="text-xs font-bold">HOT</span>
                  </motion.div>
                )}
                {team.rank === 1 && (
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    className="flex items-center gap-1 text-iva-gold ml-2"
                  >
                    <FaTrophy size={16} />
                  </motion.div>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
