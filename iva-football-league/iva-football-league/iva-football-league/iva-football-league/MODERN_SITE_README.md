# IVA Football League - Modern Website

A stunning, modern football league website built with Next.js, React, Framer Motion, and Tailwind CSS. Features smooth animations, responsive design, and Roblox OAuth authentication.

## Features

- 🎨 **Modern Design** - NFL-style layout with gradient colors and smooth animations
- ⚡ **Framer Motion Animations** - Smooth, professional transitions and interactions
- 📱 **Fully Responsive** - Beautiful on desktop, tablet, and mobile devices
- 🔐 **Roblox OAuth Login** - Secure authentication with Roblox accounts
- 🏆 **Complete League Info** - Teams, standings, scores, and player statistics
- 🎯 **6 Teams** - Blue Dragons, Gold Eagles, Red Titans, Green Vipers, Silver Hawks, Black Panthers

## Pages

1. **Home** - Landing page with hero section, teams showcase, standings, and latest scores
2. **Teams** - All 6 teams with detailed information
3. **Standings** - Current season standings with win percentages
4. **Scores** - Game results and upcoming games by week
5. **Stats** - Player statistics (Rushing, Passing, Receiving, Defensive)

## Tech Stack

- **Frontend Framework**: Next.js 14.0.4
- **UI Library**: React 18.2.0
- **Styling**: Tailwind CSS 3.3.6
- **Animations**: Framer Motion 10.16.4
- **Icons**: React Icons 4.12.0
- **HTTP Client**: Axios 1.6.2
- **CSS Processing**: PostCSS with Autoprefixer

## Color Scheme

- **Primary Blue**: #0052CC
- **Gold Accent**: #FFB81C
- **Dark Background**: #000000
- **Gray Text**: #999999

## Setup Instructions

### Prerequisites
- Node.js 16+ and npm/yarn
- Roblox Developer Account
- Vercel Account (for deployment)

### Local Development

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Set Environment Variables**
   Create a `.env.local` file in the root directory:
   ```
   ROBLOX_CLIENT_ID=your_client_id_here
   ROBLOX_CLIENT_SECRET=your_client_secret_here
   NEXT_PUBLIC_URL=http://localhost:3000
   ```

3. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## Roblox OAuth Setup

1. Go to [create.roblox.com/credentials](https://create.roblox.com/credentials)
2. Click "Create OAuth2 App"
3. Fill in:
   - **Name**: IVA Football League
   - **Redirect URI**: `https://your-domain.com/api/auth/callback`
   - **Permissions**: Select "profile:read"
4. Copy your Client ID and Client Secret
5. Add them to your environment variables

## Project Structure

```
iva-football-league/
├── pages/
│   ├── index.js          # Home page
│   ├── teams.js          # Teams page
│   ├── standings.js      # Standings page
│   ├── scores.js         # Scores page
│   ├── stats.js          # Statistics page
│   ├── _app.js           # App wrapper
│   └── api/
│       └── auth/         # OAuth routes
├── components/
│   ├── Navbar.js         # Navigation bar
│   ├── HeroSection.js    # Hero section
│   ├── TeamsSection.js   # Teams showcase
│   ├── StandingsSection.js # Standings table
│   ├── ScoresSection.js  # Scores preview
│   └── Footer.js         # Footer
├── styles/
│   ├── globals.css       # Global styles with Tailwind
│   └── Home.module.css   # Legacy styles
├── tailwind.config.js    # Tailwind configuration
├── postcss.config.js     # PostCSS configuration
└── package.json          # Dependencies
```

## Customization

### Change Team Names and Colors
Edit the teams data in:
- `components/TeamsSection.js`
- `pages/teams.js`
- `pages/standings.js`

### Update League Name
Search for "IVA" and "Interscholastic Varsity Association" throughout the codebase.

### Modify Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'iva-blue': '#0052CC',
  'iva-dark': '#1a1a1a',
  'iva-gold': '#FFB81C',
}
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `ROBLOX_CLIENT_ID`
   - `ROBLOX_CLIENT_SECRET`
   - `NEXT_PUBLIC_URL` = Your Vercel domain
5. Deploy!
6. Update your Roblox OAuth app with the new redirect URI

### Other Hosting Options
- Netlify
- AWS Amplify
- DigitalOcean
- Any Node.js hosting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Optimized images with Next.js Image component
- CSS-in-JS for smaller bundle sizes
- Lazy loading with Framer Motion
- Responsive images for mobile

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License.

## Support

For questions or issues, please:
1. Check the [QUICK_START.md](QUICK_START.md)
2. Review the code comments
3. Check Next.js documentation
4. Visit Framer Motion docs for animation help

## Future Enhancements

- [ ] Live game scores
- [ ] Player profiles with photos
- [ ] Team schedules with calendar
- [ ] User profiles and team selections
- [ ] Newsletter signup
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Team merchandise store

---

Built with ❤️ for the IVA Football League
