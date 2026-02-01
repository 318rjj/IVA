# Quick Start Guide - Modern IVA Football League Site

## Step 1: Install Dependencies

Run this command in your project directory:

```bash
npm install
```

This will install all the packages including:
- framer-motion (animations)
- tailwindcss (styling)
- react-icons (icons)
- postcss & autoprefixer (CSS processing)

## Step 2: Configure Roblox OAuth

### Create `.env.local` file in root directory

Copy this template and fill in your values:

```env
ROBLOX_CLIENT_ID=your_roblox_client_id
ROBLOX_CLIENT_SECRET=your_roblox_client_secret
NEXT_PUBLIC_URL=http://localhost:3000
```

### How to get Roblox OAuth credentials:

1. Go to https://create.roblox.com/credentials
2. Click "Create OAuth2 App"
3. Fill in the form:
   - Name: `IVA Football League`
   - Redirect URI: `http://localhost:3000/api/auth/callback` (for local)
   - Permissions: Check "profile:read"
4. Click Create
5. Copy the Client ID and Client Secret
6. Paste them in `.env.local`

## Step 3: Run Development Server

```bash
npm run dev
```

Then open http://localhost:3000 in your browser.

You should see:
- Beautiful hero section with IVA logo
- 6 teams with animated cards
- Current standings
- Latest scores
- Full navigation menu

## Step 4: Test the Pages

Click the navigation links to visit:
- **Home** - Main landing page
- **Teams** - All 6 teams (clickable for details)
- **Standings** - Season standings table
- **Scores** - Game results and upcoming games
- **Stats** - Player statistics (Rushing, Passing, Receiving, Defense)

## Step 5: Test Roblox Login

Click the "ROBLOX LOGIN" button in the top right to test authentication.

## Building for Production

When you're ready to deploy:

```bash
npm run build
npm start
```

Or deploy directly to Vercel:

```bash
# If you have Vercel CLI installed
vercel
```

## What You're Getting

### Modern Design Features
✨ Smooth animations everywhere
✨ Professional gradient colors
✨ Interactive hover effects
✨ Fully responsive layout
✨ Beautiful gradients and effects

### 5 Complete Pages
1. **Home** - Hero section, teams showcase, standings, scores
2. **Teams** - All 6 teams with expandable details
3. **Standings** - Current season standings with records
4. **Scores** - Game results filtered by week
5. **Stats** - Player stats (4 categories)

### Built-in Navigation
✨ Responsive navbar with mobile menu
✨ Footer with social links
✨ Smooth page transitions
✨ Roblox login integration

## File Organization

After npm install, your project structure is:

```
iva-football-league/
├── pages/              # All page files
├── components/         # Reusable React components
├── styles/             # CSS files (Tailwind)
├── public/             # Static assets (images, logos)
├── tailwind.config.js  # Tailwind customization
├── postcss.config.js   # CSS processing
├── package.json        # Dependencies
└── .env.local          # Your API keys (create this)
```

## Customization Tips

### Change Team Names/Colors
Edit `pages/teams.js`, `components/TeamsSection.js`, `pages/standings.js`

### Update Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  'iva-blue': '#0052CC',    // Change to your color
  'iva-gold': '#FFB81C',    // Change to your color
}
```

### Add Your Logo
Place image in `public/images/logo.png`

### Update League Name
Search "IVA" and replace with your league name

## Troubleshooting

### npm install fails
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Animations not working
Make sure you have:
- `framer-motion` installed
- `tailwindcss` in your CSS
- All components imported correctly

### Styles look wrong
Make sure `globals.css` has:
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

## Performance Tips

- Animations use GPU acceleration (60fps)
- Images are optimized with Next.js
- CSS is minified in production
- Code splitting for faster loads

## Next Steps After Setup

1. ✅ Run `npm install`
2. ✅ Create `.env.local` with OAuth keys
3. ✅ Run `npm run dev`
4. ✅ Visit http://localhost:3000
5. ✅ Explore all pages
6. ✅ Customize team names/colors
7. ✅ Deploy to Vercel
8. ✅ Share with friends!

## Questions?

Check these files:
- `MODERN_SITE_README.md` - Full documentation
- `IMPLEMENTATION_SUMMARY.md` - What was added
- `QUICK_START.md` - Original setup guide

---

You're all set! Enjoy your modern IVA Football League website! 🏈✨
