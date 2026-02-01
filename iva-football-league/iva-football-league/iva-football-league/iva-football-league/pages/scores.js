import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function Scores() {
  const [selectedWeek, setSelectedWeek] = useState(9);

  const games = [
    {
      id: 1,
      week: 9,
      home: 'Blue Dragons',
      away: 'Gold Eagles',
      homeScore: 28,
      awayScore: 21,
      status: 'Final',
      logo1: '🐉',
      logo2: '🦅',
      date: 'Oct 18, 2025',
    },
    {
      id: 2,
      week: 9,
      home: 'Red Titans',
      away: 'Green Vipers',
      homeScore: 35,
      awayScore: 14,
      status: 'Final',
      logo1: '⚔️',
      logo2: '🐍',
      date: 'Oct 18, 2025',
    },
    {
      id: 3,
      week: 9,
      home: 'Silver Hawks',
      away: 'Black Panthers',
      homeScore: 24,
      awayScore: 17,
      status: 'Final',
      logo1: '🦅',
      logo2: '🐆',
      date: 'Oct 19, 2025',
    },
    {
      id: 4,
      week: 10,
      home: 'Blue Dragons',
      away: 'Red Titans',
      homeScore: 0,
      awayScore: 0,
      status: 'Upcoming',
      logo1: '🐉',
      logo2: '⚔️',
      date: 'Oct 25, 2025',
    },
    {
      id: 5,
      week: 10,
      home: 'Gold Eagles',
      away: 'Black Panthers',
      homeScore: 0,
      awayScore: 0,
      status: 'Upcoming',
      logo1: '🦅',
      logo2: '🐆',
      date: 'Oct 25, 2025',
    },
  ];

  const filteredGames = games.filter((game) => game.week === selectedWeek);

  return (
    <>
      <Head>
        <title>Scores - IVA Football League</title>
        <meta name="description" content="IVA Football League Scores and Results" />
      </Head>

      <Navbar user={null} />

      <main className="pt-32 pb-20 bg-black min-h-screen">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-black mb-4">
              <span className="bg-gradient-to-r from-iva-blue to-iva-gold bg-clip-text text-transparent">
                SCORES & RESULTS
              </span>
            </h1>
            <p className="text-gray-400 text-xl">Latest Game Results</p>
          </motion.div>

          {/* Week Selector */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-wrap gap-3 justify-center"
          >
            {[8, 9, 10, 11, 12].map((week) => (
              <motion.button
                key={week}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedWeek(week)}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  selectedWeek === week
                    ? 'bg-gradient-to-r from-iva-blue to-iva-gold text-white shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                Week {week}
              </motion.button>
            ))}
          </motion.div>

          {/* Games Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {filteredGames.map((game, idx) => (
              <motion.div
                key={game.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-xl p-8 hover:border-iva-gold/30 transition-all duration-300"
              >
                {/* Date */}
                <div className="text-xs text-gray-400 uppercase tracking-wider mb-4">
                  {game.date}
                </div>

                {/* Game Status */}
                <div className="text-center mb-6">
                  <span
                    className={`inline-block px-4 py-1 text-xs font-bold rounded-full ${
                      game.status === 'Final'
                        ? 'bg-iva-gold/20 text-iva-gold'
                        : 'bg-iva-blue/20 text-iva-blue'
                    }`}
                  >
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
                  <div
                    className={`text-4xl font-black ${
                      game.status === 'Final' && game.homeScore > game.awayScore
                        ? 'text-iva-gold'
                        : 'text-gray-300'
                    }`}
                  >
                    {game.homeScore}
                  </div>
                </motion.div>

                {/* VS */}
                <div className="text-center text-gray-500 font-bold mb-6 text-lg">VS</div>

                {/* Away Team */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  className="text-center mb-6"
                >
                  <div className="text-5xl mb-2">{game.logo2}</div>
                  <div className="text-white font-bold text-lg mb-2">{game.away}</div>
                  <div
                    className={`text-4xl font-black ${
                      game.status === 'Final' && game.awayScore > game.homeScore
                        ? 'text-iva-gold'
                        : 'text-gray-300'
                    }`}
                  >
                    {game.awayScore}
                  </div>
                </motion.div>

                {/* Action Button */}
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full py-2 font-bold rounded-lg transition-all ${
                    game.status === 'Final'
                      ? 'bg-iva-blue hover:bg-iva-blue/80 text-white'
                      : 'bg-gray-700 hover:bg-gray-600 text-white'
                  }`}
                >
                  {game.status === 'Final' ? 'Box Score' : 'View Details'}
                </motion.button>
              </motion.div>
            ))}
          </div>

          {/* Quick Stats */}
          {selectedWeek === 9 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="bg-gradient-to-r from-iva-blue/20 to-iva-gold/20 border border-gray-700 rounded-xl p-8"
            >
              <h3 className="text-2xl font-bold text-white mb-6">Week 9 Summary</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <div className="text-gray-400 text-sm mb-2">Most Dominant Win</div>
                  <div className="text-white font-bold">Red Titans 35 - Green Vipers 14</div>
                  <div className="text-iva-gold text-sm mt-1">+21 Point Margin</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-2">Closest Game</div>
                  <div className="text-white font-bold">Blue Dragons 28 - Gold Eagles 21</div>
                  <div className="text-iva-gold text-sm mt-1">+7 Point Margin</div>
                </div>
                <div>
                  <div className="text-gray-400 text-sm mb-2">Total Points Scored</div>
                  <div className="text-white font-bold">169 Points</div>
                  <div className="text-iva-gold text-sm mt-1">3 Games Played</div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}
