import Head from 'next/head';
import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function Stats() {
  const [activeTab, setActiveTab] = useState('rushing');

  const rushingStats = [
    { rank: 1, player: 'Player A', team: 'Blue Dragons', attempts: 145, yards: 1245, avg: 8.6, td: 15 },
    { rank: 2, player: 'Player B', team: 'Gold Eagles', attempts: 138, yards: 1180, avg: 8.6, td: 12 },
    { rank: 3, player: 'Player C', team: 'Red Titans', attempts: 132, yards: 1095, avg: 8.3, td: 11 },
    { rank: 4, player: 'Player D', team: 'Green Vipers', attempts: 125, yards: 980, avg: 7.8, td: 9 },
    { rank: 5, player: 'Player E', team: 'Silver Hawks', attempts: 118, yards: 895, avg: 7.6, td: 8 },
  ];

  const passingStats = [
    { rank: 1, player: 'QB1', team: 'Blue Dragons', completions: 245, attempts: 380, yards: 3245, td: 28, int: 8 },
    { rank: 2, player: 'QB2', team: 'Gold Eagles', completions: 238, attempts: 375, yards: 3120, td: 26, int: 10 },
    { rank: 3, player: 'QB3', team: 'Red Titans', completions: 220, attempts: 360, yards: 2890, td: 22, int: 12 },
    { rank: 4, player: 'QB4', team: 'Green Vipers', completions: 210, attempts: 355, yards: 2745, td: 19, int: 14 },
    { rank: 5, player: 'QB5', team: 'Silver Hawks', completions: 195, attempts: 340, yards: 2510, td: 17, int: 15 },
  ];

  const receivingStats = [
    { rank: 1, player: 'WR1', team: 'Blue Dragons', receptions: 87, yards: 1245, avg: 14.3, td: 12 },
    { rank: 2, player: 'WR2', team: 'Gold Eagles', receptions: 82, yards: 1180, avg: 14.4, td: 11 },
    { rank: 3, player: 'WR3', team: 'Red Titans', receptions: 78, yards: 1095, avg: 14.0, td: 9 },
    { rank: 4, player: 'TE1', team: 'Green Vipers', receptions: 72, yards: 945, avg: 13.1, td: 8 },
    { rank: 5, player: 'WR4', team: 'Silver Hawks', receptions: 68, yards: 895, avg: 13.2, td: 7 },
  ];

  const defensiveStats = [
    { rank: 1, player: 'LB1', team: 'Blue Dragons', tackles: 145, tfl: 18, sacks: 9, int: 3, pbu: 12 },
    { rank: 2, player: 'DE1', team: 'Red Titans', tackles: 138, tfl: 22, sacks: 14, int: 1, pbu: 8 },
    { rank: 3, player: 'CB1', team: 'Gold Eagles', tackles: 120, tfl: 8, sacks: 2, int: 6, pbu: 18 },
    { rank: 4, player: 'S1', team: 'Green Vipers', tackles: 135, tfl: 5, sacks: 1, int: 4, pbu: 10 },
    { rank: 5, player: 'LB2', team: 'Black Panthers', tackles: 118, tfl: 12, sacks: 5, int: 2, pbu: 9 },
  ];

  const tabs = [
    { id: 'rushing', label: 'Rushing' },
    { id: 'passing', label: 'Passing' },
    { id: 'receiving', label: 'Receiving' },
    { id: 'defensive', label: 'Defensive' },
  ];

  const getStats = () => {
    switch (activeTab) {
      case 'rushing':
        return rushingStats;
      case 'passing':
        return passingStats;
      case 'receiving':
        return receivingStats;
      case 'defensive':
        return defensiveStats;
      default:
        return rushingStats;
    }
  };

  const getColumns = () => {
    switch (activeTab) {
      case 'rushing':
        return ['Rank', 'Player', 'Team', 'Att', 'Yds', 'Avg', 'TD'];
      case 'passing':
        return ['Rank', 'Player', 'Team', 'Comp', 'Att', 'Yds', 'TD', 'INT'];
      case 'receiving':
        return ['Rank', 'Player', 'Team', 'Rec', 'Yds', 'Avg', 'TD'];
      case 'defensive':
        return ['Rank', 'Player', 'Team', 'Tackles', 'TFL', 'Sacks', 'INT', 'PBU'];
      default:
        return [];
    }
  };

  return (
    <>
      <Head>
        <title>Stats - IVA Football League</title>
        <meta name="description" content="IVA Football League Player Statistics" />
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
              <span className="bg-gradient-to-r from-iva-blue to-iva-gold bg-clip-text text-transparent">
                STATISTICS
              </span>
            </h1>
            <p className="text-gray-400 text-xl">2025 Season Leaders</p>
          </motion.div>

          {/* Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 flex flex-wrap gap-3 justify-center"
          >
            {tabs.map((tab) => (
              <motion.button
                key={tab.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-2 rounded-lg font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-iva-blue to-iva-gold text-white shadow-lg'
                    : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Stats Table */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-gradient-to-b from-gray-800/50 to-gray-900/50 border border-gray-700/30 rounded-xl overflow-hidden backdrop-blur-md"
          >
            {/* Table Header */}
            <div className="grid gap-4 p-6 bg-gradient-to-r from-iva-blue/20 to-iva-gold/20 border-b border-gray-700 text-gray-400 font-bold text-sm uppercase overflow-x-auto"
              style={{
                gridTemplateColumns: `repeat(${getColumns().length}, minmax(100px, 1fr))`,
              }}
            >
              {getColumns().map((col) => (
                <div key={col} className="text-center md:text-left">
                  {col}
                </div>
              ))}
            </div>

            {/* Table Rows */}
            {getStats().map((stat, idx) => (
              <motion.div
                key={stat.rank}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                whileHover={{ backgroundColor: 'rgba(255, 184, 28, 0.05)' }}
                className="grid gap-4 p-6 border-b border-gray-700/30 hover:border-iva-gold/30 transition-all duration-300 overflow-x-auto"
                style={{
                  gridTemplateColumns: `repeat(${getColumns().length}, minmax(100px, 1fr))`,
                }}
              >
                {/* Rank */}
                <div className="flex items-center justify-center md:justify-start">
                  <span className="text-iva-gold font-bold">#{stat.rank}</span>
                </div>

                {/* Player */}
                <div className="flex items-center justify-center md:justify-start">
                  <span className="text-white font-bold">{stat.player}</span>
                </div>

                {/* Team */}
                <div className="flex items-center justify-center md:justify-start">
                  <span className="text-gray-300 text-sm">{stat.team}</span>
                </div>

                {/* Dynamic Stats Based on Tab */}
                {activeTab === 'rushing' && (
                  <>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.attempts}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-iva-gold font-bold">{stat.yards}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.avg}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-white font-bold">{stat.td}</span>
                    </div>
                  </>
                )}

                {activeTab === 'passing' && (
                  <>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.completions}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.attempts}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-iva-gold font-bold">{stat.yards}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-white font-bold">{stat.td}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-red-400">{stat.int}</span>
                    </div>
                  </>
                )}

                {activeTab === 'receiving' && (
                  <>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.receptions}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-iva-gold font-bold">{stat.yards}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.avg}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-white font-bold">{stat.td}</span>
                    </div>
                  </>
                )}

                {activeTab === 'defensive' && (
                  <>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-iva-gold font-bold">{stat.tackles}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.tfl}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-white font-bold">{stat.sacks}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-green-400">{stat.int}</span>
                    </div>
                    <div className="flex items-center justify-center md:justify-start">
                      <span className="text-gray-300">{stat.pbu}</span>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </main>

      <Footer />
    </>
  );
}
