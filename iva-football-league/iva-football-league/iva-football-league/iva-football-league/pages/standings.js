import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';
import { FaTrophy, FaFire } from 'react-icons/fa';

export default function Standings() {
  const standings = [
    { rank: 1, team: 'Blue Dragons', wins: 8, losses: 1, winPct: '.889', logo: '🐉', div: 'East', conf: 1 },
    { rank: 2, team: 'Gold Eagles', wins: 7, losses: 2, winPct: '.778', logo: '🦅', div: 'West', conf: 2 },
    { rank: 3, team: 'Red Titans', wins: 6, losses: 3, winPct: '.667', logo: '⚔️', div: 'East', conf: 3 },
    { rank: 4, team: 'Green Vipers', wins: 5, losses: 4, winPct: '.556', logo: '🐍', div: 'West', conf: 4 },
    { rank: 5, team: 'Silver Hawks', wins: 4, losses: 5, winPct: '.444', logo: '🦅', div: 'East', conf: 5 },
    { rank: 6, team: 'Black Panthers', wins: 3, losses: 6, winPct: '.333', logo: '🐆', div: 'West', conf: 6 },
  ];

  return (
    <>
      <Head>
        <title>Standings - IVA Football League</title>
        <meta name="description" content="IVA Football League Standings" />
      </Head>

      <Navbar user={null} />

      <main className="pt-32 pb-20 bg-gradient-to-b from-gray-900 to-black min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-black mb-4">
              <span className="bg-gradient-to-r from-iva-gold to-iva-blue bg-clip-text text-transparent">
                STANDINGS
              </span>
            </h1>
            <p className="text-gray-400 text-xl">Current Season Standings - 2025</p>
          </motion.div>

          {/* Standings Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 border border-gray-700/30 rounded-xl overflow-hidden backdrop-blur-md"
          >
            {/* Table Header */}
            <div className="grid grid-cols-2 md:grid-cols-7 gap-4 p-6 bg-gradient-to-r from-iva-blue/20 to-iva-gold/20 border-b border-gray-700 text-gray-400 font-bold text-sm uppercase">
              <div>Rank</div>
              <div className="col-span-1 md:col-span-2">Team</div>
              <div>W</div>
              <div className="hidden md:block">L</div>
              <div className="hidden md:block">Win %</div>
              <div>Status</div>
            </div>

            {/* Table Rows */}
            {standings.map((team, idx) => (
              <motion.div
                key={team.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(255, 184, 28, 0.05)' }}
                className="grid grid-cols-2 md:grid-cols-7 gap-4 p-6 border-b border-gray-700/30 hover:border-iva-gold/30 transition-all duration-300 cursor-pointer"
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

                {/* Wins */}
                <div className="flex items-center">
                  <span className="text-white font-bold">{team.wins}</span>
                </div>

                {/* Losses */}
                <div className="hidden md:flex items-center">
                  <span className="text-gray-300">{team.losses}</span>
                </div>

                {/* Win % */}
                <div className="hidden md:flex items-center">
                  <span className="text-gray-300">{team.winPct}</span>
                </div>

                {/* Status */}
                <div className="flex items-center justify-end gap-1">
                  {team.rank <= 2 && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1 text-iva-gold"
                      title="Hot Team"
                    >
                      <FaFire size={16} />
                    </motion.div>
                  )}
                  {team.rank === 1 && (
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      className="flex items-center gap-1 text-iva-gold"
                      title="League Leader"
                    >
                      <FaTrophy size={16} />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Key Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <div className="bg-gradient-to-br from-iva-blue/20 to-iva-blue/10 border border-iva-blue/30 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">League Leaders</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>🐉 Blue Dragons - 8 Wins</p>
                <p>🦅 Gold Eagles - 7 Wins</p>
                <p>⚔️ Red Titans - 6 Wins</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-iva-gold/20 to-iva-gold/10 border border-iva-gold/30 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">Strong Performers</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Highest Win %: Blue Dragons (.889)</p>
                <p>Closest Record: Silver Hawks (4-5)</p>
                <p>Playoff Contenders: Top 4</p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-gray-700/20 to-gray-700/10 border border-gray-700/30 rounded-lg p-6">
              <h3 className="text-white font-bold mb-4">Season Info</h3>
              <div className="space-y-2 text-sm text-gray-300">
                <p>Total Games Played: 36</p>
                <p>Remaining Games: 18</p>
                <p>Playoff Format: Top 4 Teams</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
