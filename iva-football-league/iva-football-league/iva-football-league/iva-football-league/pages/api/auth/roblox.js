// API route for Roblox OAuth authentication
export default async function handler(req, res) {
  // Roblox OAuth configuration
  const ROBLOX_CLIENT_ID = process.env.ROBLOX_CLIENT_ID;
  const REDIRECT_URI = process.env.NEXT_PUBLIC_URL + '/api/auth/callback';
  
  if (!ROBLOX_CLIENT_ID) {
    return res.status(500).json({ error: 'Roblox OAuth not configured' });
  }

  // Redirect to Roblox OAuth authorization page
  const authUrl = `https://apis.roblox.com/oauth/v1/authorize?` +
    `client_id=${ROBLOX_CLIENT_ID}&` +
    `redirect_uri=${encodeURIComponent(REDIRECT_URI)}&` +
    `response_type=code&` +
    `scope=openid profile`;

  res.redirect(authUrl);
}
