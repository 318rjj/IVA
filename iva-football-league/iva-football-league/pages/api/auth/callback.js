import axios from 'axios';

export default async function handler(req, res) {
  const { code } = req.query;

  if (!code) {
    return res.status(400).json({ error: 'No authorization code provided' });
  }

  try {
    const ROBLOX_CLIENT_ID = process.env.ROBLOX_CLIENT_ID;
    const ROBLOX_CLIENT_SECRET = process.env.ROBLOX_CLIENT_SECRET;
    const REDIRECT_URI = process.env.NEXT_PUBLIC_URL + '/api/auth/callback';

    // Exchange authorization code for access token
    const tokenResponse = await axios.post(
      'https://apis.roblox.com/oauth/v1/token',
      new URLSearchParams({
        client_id: ROBLOX_CLIENT_ID,
        client_secret: ROBLOX_CLIENT_SECRET,
        grant_type: 'authorization_code',
        code: code,
        redirect_uri: REDIRECT_URI,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const { access_token } = tokenResponse.data;

    // Get user information
    const userResponse = await axios.get('https://apis.roblox.com/oauth/v1/userinfo', {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },
    });

    const user = userResponse.data;

    // In production, you would:
    // 1. Store the user session in a database or cookie
    // 2. Create a JWT token
    // 3. Redirect to a protected page

    // For now, redirect to home with user info in query params (NOT SECURE - just for demo)
    res.redirect(`/?user=${encodeURIComponent(user.preferred_username)}&loggedIn=true`);
  } catch (error) {
    console.error('OAuth error:', error.response?.data || error.message);
    res.redirect('/?error=auth_failed');
  }
}
