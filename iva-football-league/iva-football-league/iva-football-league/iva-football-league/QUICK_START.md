# 🚀 QUICK START GUIDE - IVA Football League Website

## For Absolute Beginners

### What You Need:
1. A computer with internet
2. 15-30 minutes of your time

---

## METHOD 1: Deploy to Vercel (Easiest - Recommended)

### Step 1: Create Accounts (5 minutes)
1. Go to [github.com](https://github.com) - Create a free account
2. Go to [vercel.com](https://vercel.com) - Sign up with your GitHub account
3. Go to [create.roblox.com](https://create.roblox.com) - Login with your Roblox account

### Step 2: Upload Your Code to GitHub (5 minutes)
1. Download the `iva-football-league` folder
2. Go to GitHub.com and click "New repository"
3. Name it "iva-football-league"
4. Click "uploading an existing file"
5. Drag the entire folder and upload it
6. Click "Commit changes"

### Step 3: Get Roblox OAuth Keys (5 minutes)
1. Go to [create.roblox.com/credentials](https://create.roblox.com/credentials)
2. Click "Create OAuth2 App"
3. Fill in:
   - **Name**: IVA Football League
   - **Redirect URI**: `https://your-project-name.vercel.app/api/auth/callback`
     (We'll update this in a minute)
   - **Permissions**: Select "profile:read"
4. Click "Create"
5. **Copy** your Client ID and Client Secret (save them somewhere safe!)

### Step 4: Deploy to Vercel (5 minutes)
1. Go to [vercel.com](https://vercel.com)
2. Click "Add New" → "Project"
3. Select your "iva-football-league" repository
4. Click "Import"
5. Under "Environment Variables", add:
   - `ROBLOX_CLIENT_ID` = (paste your Client ID)
   - `ROBLOX_CLIENT_SECRET` = (paste your Client Secret)
   - `NEXT_PUBLIC_URL` = (leave empty for now)
6. Click "Deploy"
7. Wait 2-3 minutes for it to build
8. You'll get a URL like: `iva-football-league-abc123.vercel.app`

### Step 5: Update Roblox OAuth (2 minutes)
1. Go back to [create.roblox.com/credentials](https://create.roblox.com/credentials)
2. Click on your OAuth app
3. Update the Redirect URI to: `https://YOUR-VERCEL-URL.vercel.app/api/auth/callback`
4. Update `NEXT_PUBLIC_URL` in Vercel:
   - Go to your Vercel project → Settings → Environment Variables
   - Add `NEXT_PUBLIC_URL` = `https://YOUR-VERCEL-URL.vercel.app`
5. Redeploy: Deployments → Click "..." → Redeploy

### Step 6: Done! 🎉
Visit your website at: `https://YOUR-VERCEL-URL.vercel.app`

The "Login with Roblox" button now works!

---

## METHOD 2: Run Locally First (For Testing)

### Prerequisites:
- Install Node.js from [nodejs.org](https://nodejs.org) (Download the LTS version)

### Steps:
1. Open Terminal (Mac) or Command Prompt (Windows)
2. Navigate to the folder:
   ```bash
   cd path/to/iva-football-league
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create `.env.local` file with:
   ```
   ROBLOX_CLIENT_ID=your_client_id
   ROBLOX_CLIENT_SECRET=your_client_secret
   NEXT_PUBLIC_URL=http://localhost:3000
   ```
5. Run the website:
   ```bash
   npm run dev
   ```
6. Open browser to: `http://localhost:3000`

---

## Troubleshooting

### "Cannot find module" error
```bash
npm install
```

### "OAuth not configured" error
- Check your `.env.local` or Vercel environment variables
- Make sure you copied the Client ID and Secret correctly

### Login button doesn't work
- Make sure your Redirect URI in Roblox matches exactly
- It should end with `/api/auth/callback`
- No trailing slashes!

### Page won't load
- Wait a few minutes after deploying
- Try clearing your browser cache
- Check Vercel deployment logs

---

## Need Help?

Common mistakes:
1. ❌ Forgot to update Redirect URI in Roblox
2. ❌ Didn't add environment variables in Vercel
3. ❌ Redirect URI has a typo or trailing slash
4. ❌ Using HTTP instead of HTTPS in production

Still stuck? Check:
- Vercel deployment logs (Deployments tab)
- Browser console (F12 → Console tab)
- Roblox OAuth app settings

---

## What's Next?

Now that your website is live:
1. Share the URL with your league members
2. Update player stats in the code
3. Customize colors and branding
4. Add more features!

**Your website is live and ready to use!** 🚀
