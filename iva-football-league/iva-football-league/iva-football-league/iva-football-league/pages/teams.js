import { useState } from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { motion } from 'framer-motion';

export default function Teams() {
  const [selectedTeam, setSelectedTeam] = useState(null);

  const teams = [
    { 
      id: 1, 
      name: 'Blue Dragons', 
      color: '#0052CC', 
      logo: '🐉',
      record: '8-1',
      coach: 'Coach Anderson',
      stadium: 'Central Field',
      roster: 45,
      wins: 8,
      losses: 1,
    },
    { 
      id: 2, 
      name: 'Gold Eagles', 
      color: '#FFB81C', 
      logo: '🦅',
      record: '7-2',
      coach: 'Coach Martinez',
      stadium: 'West Stadium',
      roster: 47,
      wins: 7,
      losses: 2,
    },
    { 
      id: 3, 
      name: 'Red Titans', 
      color: '#DC2626', 
      logo: '⚔️',
      record: '6-3',
      coach: 'Coach Johnson',
      stadium: 'East Field',
      roster: 44,
      wins: 6,
      losses: 3,
    },
    { 
      id: 4, 
      name: 'Silver Hawks', 
      color: '#C0C0C0', 
      logo: '🦅',
      record: '4-5',
      coach: 'Coach Williams',
      stadium: 'North Field',
      roster: 43,
      wins: 4,
      losses: 5,
    },
    { 
      id: 5, 
      name: 'Black Panthers', 
      color: '#1A1A1A', 
      logo: '🐆',
      record: '3-6',
      coach: 'Coach Brown',
      stadium: 'South Field',
      roster: 42,
      wins: 3,
      losses: 6,
    },
    { 
      id: 6, 
      name: 'Green Vipers', 
      color: '#10B981', 
      logo: '🐍',
      record: '5-4',
      coach: 'Coach Davis',
      stadium: 'Central Park',
      roster: 46,
      wins: 5,
      losses: 4,
    },
  ];

  return (
    <>
      <Head>
        <title>Teams - IVA Football League</title>
        <meta name="description" content="Meet the 6 teams of the IVA Football League" />
      </Head>

      <Navbar user={null} />

      <main className="pt-32 pb-20 bg-black min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="text-6xl md:text-7xl font-black mb-4">
              <span className="bg-gradient-to-r from-iva-blue to-iva-gold bg-clip-text text-transparent">
                THE 6 TEAMS
              </span>
            </h1>
            <p className="text-gray-400 text-xl">Meet the elite teams competing in the IVA</p>
          </motion.div>

          {/* Teams Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teams.map((team, idx) => (
              <motion.div
                key={team.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                onClick={() => setSelectedTeam(team.id === selectedTeam ? null : team.id)}
                className="cursor-pointer group"
              >
                <div
                  className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl overflow-hidden border border-gray-700 hover:border-opacity-50 transition-all duration-300 p-8"
                  style={{
                    borderColor: `${team.color}40`,
                  }}
                >
                  {/* Team Color Bar */}
                  <div
                    className="h-1 w-full mb-6 rounded-full"
                    style={{ backgroundColor: team.color }}
                  ></div>

                  {/* Logo */}
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 10 }}
                    className="text-6xl mb-4"
                  >
                    {team.logo}
                  </motion.div>

                  {/* Team Info */}
                  <h3 className="text-2xl font-bold text-white mb-2">{team.name}</h3>
                  <p className="text-gray-400 mb-4">Record: {team.record}</p>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-700/30 p-3 rounded-lg">
                      <div className="text-xs text-gray-400">Coach</div>
                      <div className="text-sm font-bold text-white">{team.coach}</div>
                    </div>
                    <div className="bg-gray-700/30 p-3 rounded-lg">
                      <div className="text-xs text-gray-400">Stadium</div>
                      <div className="text-sm font-bold text-white">{team.stadium}</div>
                    </div>
                    <div className="bg-gray-700/30 p-3 rounded-lg">
                      <div className="text-xs text-gray-400">Roster</div>
                      <div className="text-sm font-bold text-white">{team.roster} Players</div>
                    </div>
                    <div className="bg-gray-700/30 p-3 rounded-lg">
                      <div className="text-xs text-gray-400">W-L</div>
                      <div className="text-sm font-bold text-white">{team.wins}-{team.losses}</div>
                    </div>
                  </div>

                  {/* View Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-2 bg-gradient-to-r from-gray-700 to-gray-600 hover:from-gray-600 hover:to-gray-500 text-white font-semibold rounded-lg transition-all duration-300"
                    style={{
                      backgroundImage: selectedTeam === team.id ? `linear-gradient(to right, ${team.color}, ${team.color}80)` : undefined,
                    }}
                  >
                    {selectedTeam === team.id ? 'Hide Details' : 'View Roster'}
                  </motion.button>

                  {/* Expanded Details */}
                  {selectedTeam === team.id && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.3 }}
                      className="mt-4 pt-4 border-t border-gray-700"
                    >
                      <p className="text-gray-400 text-sm mb-3">
                        A top-performing team in the IVA league with a strong record and committed coaching staff.
                      </p>
                      <div className="flex gap-2">
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="flex-1 py-2 bg-iva-blue text-white text-sm font-bold rounded-lg hover:bg-opacity-80 transition-all"
                        >
                          Roster
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.05 }}
                          className="flex-1 py-2 bg-iva-gold text-black text-sm font-bold rounded-lg hover:bg-opacity-80 transition-all"
                        >
                          Schedule
                        </motion.button>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
