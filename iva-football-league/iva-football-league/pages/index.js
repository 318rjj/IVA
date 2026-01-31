import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogin = () => {
    // Redirect to Roblox OAuth
    window.location.href = '/api/auth/roblox';
  };

  return (
    <>
      <Head>
        <title>IVA Football League - Stats</title>
        <meta name="description" content="IVA Football League Statistics" />
        <link rel="icon" href="/images/logo.png" />
      </Head>

      <div className={styles.container}>
        {/* Navigation */}
        <nav className={styles.nav}>
          <div className={styles.navContainer}>
            <a href="#" className={styles.logo}>
              <Image src="/images/logo.png" alt="IVA Logo" width={50} height={50} />
              <span>IVA League</span>
            </a>

            <ul className={styles.navLinks}>
              <li>
                <a href="#" onClick={() => setActiveSection('home')}>Home</a>
              </li>
              <li className={styles.dropdown}>
                <button 
                  className={styles.dropdownToggle}
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                >
                  Stats
                  <span className={dropdownOpen ? styles.arrowUp : styles.arrowDown}>▼</span>
                </button>
                {dropdownOpen && (
                  <div className={styles.dropdownMenu}>
                    <a href="#" onClick={() => { setActiveSection('rushing'); setDropdownOpen(false); }}>
                      Rushing Leaders
                    </a>
                    <a href="#" onClick={() => { setActiveSection('receiving'); setDropdownOpen(false); }}>
                      Receiving Leaders
                    </a>
                    <a href="#" onClick={() => { setActiveSection('tackles'); setDropdownOpen(false); }}>
                      Tackles Leaders
                    </a>
                    <a href="#" onClick={() => { setActiveSection('team'); setDropdownOpen(false); }}>
                      Team Stats
                    </a>
                  </div>
                )}
              </li>
              <li><a href="#">Teams</a></li>
              <li><a href="#">Schedule</a></li>
              <li><a href="#">About</a></li>
            </ul>

            <button className={styles.loginBtn} onClick={handleLogin}>
              <div className={styles.robloxIcon}></div>
              Login with Roblox
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        {activeSection === 'home' && (
          <section className={styles.hero}>
            <h1>IVA Football League</h1>
            <p>Week 1 Stats & Leaderboards</p>
            <button className={styles.playBtn} onClick={() => setActiveSection('rushing')}>
              View Stats
            </button>
          </section>
        )}

        {/* Rushing Stats */}
        {activeSection === 'rushing' && (
          <section className={styles.statsContent}>
            <div className={styles.statsHeader}>
              <h2>Rushing Leaders</h2>
              <p>Week 1 - 2025 Season</p>
            </div>
            <div className={styles.statsTable}>
              <div className={styles.tableHeader}>
                <span>Rank</span>
                <span>Player</span>
                <span>Team</span>
                <span>Att</span>
                <span>Yds</span>
                <span>Avg</span>
                <span>TD</span>
                <span>20+</span>
                <span>Lng</span>
              </div>
              <div className={styles.statRow}>
                <div className={styles.rank}>1</div>
                <div className={styles.playerName}>SaintJaydenn</div>
                <div className={styles.teamName}>Hyde Park</div>
                <div className={styles.statValue}>3</div>
                <div className={`${styles.statValue} ${styles.highlight}`}>7</div>
                <div className={styles.statValue}>2.3</div>
                <div className={styles.statValue}>1</div>
                <div className={styles.statValue}>0</div>
                <div className={styles.statValue}>—</div>
              </div>
            </div>
          </section>
        )}

        {/* Receiving Stats */}
        {activeSection === 'receiving' && (
          <section className={styles.statsContent}>
            <div className={styles.statsHeader}>
              <h2>Receiving Leaders</h2>
              <p>Week 1 - 2025 Season</p>
            </div>
            <div className={styles.statsTable}>
              <div className={styles.tableHeader}>
                <span>Rank</span>
                <span>Player</span>
                <span>Team</span>
                <span>Rec</span>
                <span>Yds</span>
                <span>Avg</span>
                <span>TD</span>
                <span>20+</span>
                <span>Lng</span>
              </div>
              {[
                { rank: 1, player: '39a', team: 'Hyde Park', rec: 8, yds: 101, avg: 12.6, td: 1 },
                { rank: 2, player: 'jatsuo', team: 'Hyde Park', rec: 3, yds: 65, avg: 21.7, td: 2 },
                { rank: 3, player: 'sk828', team: 'Hyde Park', rec: 3, yds: 57, avg: 19.0, td: 1 },
                { rank: 4, player: 'jayski', team: 'Hyde Park', rec: 3, yds: 41, avg: 13.7, td: 0 }
              ].map((player) => (
                <div key={player.rank} className={styles.statRow}>
                  <div className={styles.rank}>{player.rank}</div>
                  <div className={styles.playerName}>{player.player}</div>
                  <div className={styles.teamName}>{player.team}</div>
                  <div className={styles.statValue}>{player.rec}</div>
                  <div className={`${styles.statValue} ${styles.highlight}`}>{player.yds}</div>
                  <div className={styles.statValue}>{player.avg}</div>
                  <div className={styles.statValue}>{player.td}</div>
                  <div className={styles.statValue}>—</div>
                  <div className={styles.statValue}>—</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Tackles Stats */}
        {activeSection === 'tackles' && (
          <section className={styles.statsContent}>
            <div className={styles.statsHeader}>
              <h2>Tackles Leaders</h2>
              <p>Week 1 - 2025 Season</p>
            </div>
            <div className={styles.statsTable}>
              <div className={`${styles.tableHeader} ${styles.tacklesHeader}`}>
                <span>Rank</span>
                <span>Player</span>
                <span>Team</span>
                <span>Tackles</span>
                <span>TFL</span>
                <span>Sacks</span>
                <span>PBU</span>
                <span>INT</span>
              </div>
              {[
                { rank: 'T-1', player: 'realballplayer', team: 'Hyde Park', tackles: 1, pbu: 0 },
                { rank: 'T-1', player: 'goku', team: 'Hyde Park', tackles: 1, pbu: 0 },
                { rank: 'T-1', player: 'dey la', team: 'Hyde Park', tackles: 1, pbu: 0 },
                { rank: 'T-1', player: '39a', team: 'Hyde Park', tackles: 1, pbu: 1 }
              ].map((player, idx) => (
                <div key={idx} className={`${styles.statRow} ${styles.tacklesRow}`}>
                  <div className={styles.rank}>{player.rank}</div>
                  <div className={styles.playerName}>{player.player}</div>
                  <div className={styles.teamName}>{player.team}</div>
                  <div className={`${styles.statValue} ${styles.highlight}`}>{player.tackles}</div>
                  <div className={styles.statValue}>0</div>
                  <div className={styles.statValue}>0</div>
                  <div className={styles.statValue}>{player.pbu}</div>
                  <div className={styles.statValue}>0</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Team Stats */}
        {activeSection === 'team' && (
          <section className={styles.statsContent}>
            <div className={styles.statsHeader}>
              <h2>Team Statistics</h2>
              <p>Week 1 - 2025 Season</p>
            </div>
            <div className={styles.statsTable}>
              <div className={styles.tableHeader}>
                <span>Rank</span>
                <span>Team</span>
                <span></span>
                <span>Off Yds</span>
                <span>Rush Yds</span>
                <span>Rec Yds</span>
                <span>Total TD</span>
                <span>Tackles</span>
              </div>
              {[
                { rank: 1, team: 'Hyde Park', offYds: 272, rushYds: 7, recYds: 265, td: 5, tackles: 4 },
                { rank: 2, team: 'American Heritage', offYds: 0, rushYds: 0, recYds: 0, td: 0, tackles: 0 }
              ].map((team) => (
                <div key={team.rank} className={styles.statRow}>
                  <div className={styles.rank}>{team.rank}</div>
                  <div className={styles.playerName}>{team.team}</div>
                  <div></div>
                  <div className={`${styles.statValue} ${styles.highlight}`}>{team.offYds}</div>
                  <div className={styles.statValue}>{team.rushYds}</div>
                  <div className={styles.statValue}>{team.recYds}</div>
                  <div className={styles.statValue}>{team.td}</div>
                  <div className={styles.statValue}>{team.tackles}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.footerContent}>
            <div className={styles.footerSection}>
              <h3>About League</h3>
              <ul>
                <li><a href="#">About Us</a></li>
                <li><a href="#">Teams</a></li>
                <li><a href="#">Schedule</a></li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h3>Links</h3>
              <ul>
                <li><a href="#">Discord Community</a></li>
                <li><a href="#">System Status</a></li>
              </ul>
            </div>
            <div className={styles.footerSection}>
              <h3>Legal</h3>
              <ul>
                <li><a href="#">Terms of Service</a></li>
                <li><a href="#">Privacy Policy</a></li>
              </ul>
            </div>
          </div>
          <div className={styles.footerBottom}>
            © 2025 IVA Football League. All rights reserved.
          </div>
        </footer>
      </div>
    </>
  );
}
