# IVA Football League Website

A professional Next.js website with Roblox OAuth authentication for tracking football league statistics.

## 🚀 Features

- ✅ Professional navigation with dropdown menus
- ✅ Roblox OAuth "Login with Roblox" integration
- ✅ Multiple stat leaderboards (Rushing, Receiving, Tackles, Team Stats)
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Custom IVA logo integration
- ✅ Modern, clean UI matching Regional Bus Company style

## 📋 Prerequisites

- Node.js 18.0 or later
- A Roblox Developer account
- Vercel account (for deployment)

## 🛠️ Setup Instructions

### Step 1: Get Roblox OAuth Credentials

1. Go to [https://create.roblox.com/credentials](https://create.roblox.com/credentials)
2. Create a new OAuth2 application
3. Set the redirect URI to: `https://your-domain.vercel.app/api/auth/callback`
   - For local development: `http://localhost:3000/api/auth/callback`
4. Copy your **Client ID** and **Client Secret**

### Step 2: Install Dependencies

```bash
npm install
```

### Step 3: Configure Environment Variables

1. Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

2. Edit `.env.local` and add your Roblox credentials:
```env
ROBLOX_CLIENT_ID=your_client_id_here
ROBLOX_CLIENT_SECRET=your_client_secret_here
NEXT_PUBLIC_URL=http://localhost:3000
```

### Step 4: Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your website!

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

3. Follow the prompts and add your environment variables when asked

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your GitHub repository
5. Add environment variables in the dashboard:
   - `ROBLOX_CLIENT_ID`
   - `ROBLOX_CLIENT_SECRET`
   - `NEXT_PUBLIC_URL` (your Vercel URL)
6. Click "Deploy"

### Important: Update Redirect URI

After deploying, update your Roblox OAuth redirect URI to:
```
https://your-project.vercel.app/api/auth/callback
```

## 📁 Project Structure

```
iva-football-league/
├── pages/
│   ├── index.js              # Main homepage
│   ├── _app.js               # Next.js app wrapper
│   └── api/
│       └── auth/
│           ├── roblox.js     # OAuth initialization
│           └── callback.js   # OAuth callback handler
├── styles/
│   ├── Home.module.css       # Component styles
│   └── globals.css           # Global styles
├── public/
│   └── images/
│       └── logo.png          # IVA logo
├── package.json
├── next.config.js
└── .env.example
```

## 🎨 Customization

### Adding More Players

Edit the player data arrays in `pages/index.js`:

```javascript
// Example for receiving stats
{ rank: 5, player: 'NewPlayer', team: 'TeamName', rec: 5, yds: 80, avg: 16.0, td: 1 }
```

### Changing Colors

Edit the CSS variables in `styles/Home.module.css` to match your team colors.

### Adding New Stat Categories

1. Add a new section in `pages/index.js`
2. Add a dropdown menu item
3. Style it using existing patterns

## 🔐 Security Notes

⚠️ **Important for Production:**

1. Never commit `.env.local` to git
2. Use secure session management (not query params)
3. Implement proper JWT tokens
4. Add CSRF protection
5. Use HTTPS only

## 📝 To-Do for Production

- [ ] Add database for user sessions (MongoDB, PostgreSQL)
- [ ] Implement JWT authentication
- [ ] Add session management
- [ ] Create admin panel for updating stats
- [ ] Add real-time stat updates
- [ ] Implement user roles (admin, viewer)

## 🤝 Support

Need help? Common issues:

1. **"OAuth not configured" error**: Make sure your `.env.local` file has the correct values
2. **Redirect not working**: Update your Roblox OAuth app redirect URI
3. **Can't find logo**: Make sure `logo.png` is in `public/images/`

## 📄 License

© 2025 IVA Football League. All rights reserved.
