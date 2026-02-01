# 🔧 Troubleshooting Guide

## Common Issues & Solutions

---

## 📦 Installation Issues

### Issue: `npm install` fails with errors

**Error might look like:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**

1. **Try clearing cache first:**
   ```bash
   npm cache clean --force
   ```

2. **Delete node_modules and package-lock.json:**
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **If still failing, use --legacy-peer-deps:**
   ```bash
   npm install --legacy-peer-deps
   ```

4. **Update npm itself:**
   ```bash
   npm install -g npm@latest
   ```

---

### Issue: `npm: command not found`

**Solution:** Node.js and npm not installed.

1. Download from https://nodejs.org/
2. Install Node.js (npm comes with it)
3. Verify installation:
   ```bash
   node --version
   npm --version
   ```

---

## 🚀 Running the Server

### Issue: Port 3000 already in use

**Error might look like:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solutions:**

1. **Run on different port:**
   ```bash
   npm run dev -- -p 3001
   ```

2. **Find and kill process using port 3000:**
   ```bash
   # Windows
   netstat -ano | findstr :3000
   taskkill /PID <PID> /F
   
   # Mac/Linux
   lsof -i :3000
   kill -9 <PID>
   ```

3. **Wait a few seconds and try again**

---

### Issue: `npm run dev` won't start

**Solutions:**

1. Make sure you're in the project directory:
   ```bash
   cd iva-football-league
   ```

2. Check that Node and npm are working:
   ```bash
   node --version
   npm --version
   ```

3. Try again with fresh cache:
   ```bash
   npm cache clean --force
   npm run dev
   ```

4. Delete `.next` folder and try again:
   ```bash
   rm -rf .next
   npm run dev
   ```

---

## 🎨 Styling Issues

### Issue: Styles aren't loading / Page looks broken

**Solutions:**

1. **Make sure Tailwind is in globals.css:**
   Check that `styles/globals.css` has:
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

2. **Restart dev server:**
   ```
   Stop the server (Ctrl+C)
   npm run dev
   ```

3. **Clear browser cache:**
   - Hard refresh: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
   - Or use Incognito/Private mode

4. **Check tailwind.config.js exists:**
   Should be in root directory with proper config

---

### Issue: Colors look wrong / not matching design

**Solutions:**

1. **Check color values in tailwind.config.js:**
   ```javascript
   colors: {
     'iva-blue': '#0052CC',
     'iva-gold': '#FFB81C',
   }
   ```

2. **Clear cache and rebuild:**
   ```bash
   npm run build
   ```

3. **Check all files saved (Ctrl+S)**

---

## 🔄 Animation Issues

### Issue: Animations are choppy or laggy

**Solutions:**

1. **Check browser extensions:**
   - Disable extensions temporarily
   - Try in Incognito/Private mode

2. **Close other applications** using CPU

3. **Check browser console for errors:**
   - F12 → Console tab
   - Fix any errors shown

4. **Verify Framer Motion is installed:**
   ```bash
   npm list framer-motion
   ```

5. **Try in different browser:**
   - Chrome → Firefox → Safari

---

### Issue: Animations don't show at all

**Solutions:**

1. **Verify framer-motion is installed:**
   ```bash
   npm install framer-motion
   ```

2. **Check component imports:**
   Each component should have:
   ```javascript
   import { motion } from 'framer-motion';
   ```

3. **Check console for errors (F12)**

4. **Hard refresh browser** (Ctrl+Shift+R)

---

## 📱 Responsive Design Issues

### Issue: Page doesn't resize on mobile/tablet

**Solutions:**

1. **Check viewport meta tag in _app.js:**
   Should have:
   ```html
   <meta name="viewport" content="width=device-width, initial-scale=1" />
   ```

2. **Test with DevTools:**
   - F12 → Responsive Design Mode (Ctrl+Shift+M)
   - Test different screen sizes

3. **Clear DevTools cache:**
   - F12 → Settings → Clear cache

4. **Test in real device:**
   - Use actual phone/tablet
   - Check orientation changes

---

### Issue: Layout breaks on mobile

**Solutions:**

1. **Check responsive classes in JSX:**
   Use Tailwind classes like:
   ```jsx
   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
   ```

2. **Verify all media queries are working:**
   - Test in DevTools responsive mode
   - Test multiple screen sizes

3. **Check component CSS:**
   Some components might have hardcoded sizes

---

## 🔐 Roblox OAuth Issues

### Issue: Login button doesn't work

**Solutions:**

1. **Check `.env.local` exists:**
   In root directory with:
   ```env
   ROBLOX_CLIENT_ID=your_id
   ROBLOX_CLIENT_SECRET=your_secret
   NEXT_PUBLIC_URL=http://localhost:3000
   ```

2. **Verify values are correct:**
   - Get from https://create.roblox.com/credentials
   - Copy exact values (no quotes)
   - No spaces before/after

3. **Restart dev server after adding .env.local:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

4. **Check Roblox app settings:**
   - Correct redirect URI
   - Correct permissions
   - App hasn't been deleted

5. **Try in Incognito/Private mode**

---

### Issue: OAuth redirect fails

**Error:** "Redirect URI mismatch"

**Solution:**

1. Verify redirect URI in Roblox app matches exactly:
   - For local: `http://localhost:3000/api/auth/callback`
   - For Vercel: `https://yoursite.vercel.app/api/auth/callback`

2. Make sure `.env.local` has correct URL:
   ```env
   NEXT_PUBLIC_URL=http://localhost:3000
   ```

3. Clear cookies and cache, try again

---

## 📄 File/Import Issues

### Issue: "Cannot find module" error

**Error might look like:**
```
Module not found: Can't resolve '../components/Navbar'
```

**Solutions:**

1. **Check file exists:**
   Look in correct folder with correct filename

2. **Check import path:**
   Make sure it's relative correctly:
   - `../` goes up one folder
   - `./` is current folder

3. **Check file extension:**
   Should be `.js` not just filename

4. **Check capitalization:**
   `Navbar.js` and `Navbar` must match exactly

---

### Issue: Components not rendering

**Solutions:**

1. **Check export statement:**
   Component file must have:
   ```javascript
   export default function ComponentName() {
   ```

2. **Check import in page:**
   Page must import component:
   ```javascript
   import ComponentName from '../components/ComponentName'
   ```

3. **Check JSX syntax:**
   Make sure components return valid JSX

4. **Check console for errors (F12)**

---

## 🌐 Network/API Issues

### Issue: External requests failing

**Solutions:**

1. **Check internet connection:**
   - Ping a website: `ping google.com`
   - Open browser normally

2. **Check firewall:**
   - Disable temporarily
   - Check antivirus isn't blocking

3. **Try different network:**
   - Mobile hotspot
   - Different WiFi
   - Wired ethernet

---

## 🖥️ Building/Deployment Issues

### Issue: `npm run build` fails

**Solutions:**

1. **Check for errors in console:**
   Look at the error message carefully

2. **Verify all imports are correct:**
   ```bash
   npm run lint
   ```

3. **Delete .next folder:**
   ```bash
   rm -rf .next
   npm run build
   ```

4. **Check Node.js version:**
   ```bash
   node --version
   # Should be 16+
   ```

---

### Issue: Build succeeds but pages 404

**Solutions:**

1. **Verify page file exists:**
   Check `/pages/` folder

2. **Verify page is exported correctly:**
   ```javascript
   export default function PageName() {
   ```

3. **Check for typos in page names**

4. **Clear Vercel cache** if deployed there

---

## 🐛 Browser Console Errors

### Common Error: "Cannot read property 'map' of undefined"

**Cause:** Trying to map over undefined array

**Fix:** Add null check:
```javascript
{data && data.map(item => (
  // render item
))}
```

---

### Common Error: "Cannot find element #__next"

**Cause:** React can't find root element

**Fix:** Check `_app.js` is loading correctly

---

### Common Error: "Framer Motion transform not applied"

**Cause:** Component not wrapped with motion

**Fix:** Use motion components:
```javascript
import { motion } from 'framer-motion'

<motion.div animate={{ opacity: 1 }}>
```

---

## 🧪 Testing Checklist

Before asking for help, verify:

- [ ] npm install completed without errors
- [ ] .env.local created with correct values
- [ ] Dev server starts without errors
- [ ] Browser opens to localhost:3000
- [ ] Home page loads
- [ ] No errors in browser console (F12)
- [ ] All pages load when clicking nav
- [ ] Tested on mobile (DevTools)
- [ ] Tried in different browser
- [ ] Hard refresh browser (Ctrl+Shift+R)

---

## 📞 Getting Help

If none of these solutions work:

1. **Check the error message carefully:**
   - Copy exact error text
   - Note which page/component

2. **Check GitHub issues:**
   - Search for your error
   - Someone probably had it

3. **Check official docs:**
   - Next.js: https://nextjs.org/docs/messages
   - Tailwind: https://tailwindcss.com/docs
   - Framer Motion: https://www.framer.com/docs/

4. **Try a minimal example:**
   - Create new simple component
   - Test if it works
   - Add complexity gradually

5. **Check your code:**
   - Look for typos
   - Check parentheses balance
   - Verify indentation

---

## 💾 Recovery Steps

If something is completely broken:

1. **Backup your important files:**
   ```bash
   cp -r iva-football-league iva-football-league-backup
   ```

2. **Restart from scratch:**
   ```bash
   rm -rf node_modules package-lock.json .next
   npm cache clean --force
   npm install
   npm run dev
   ```

3. **If still broken, restore from backup:**
   ```bash
   rm -rf iva-football-league
   cp -r iva-football-league-backup iva-football-league
   ```

---

## ✨ Performance Debugging

If site is slow:

1. **Check Network tab (F12):**
   - See what's taking long to load
   - Look for failed requests

2. **Check Console for warnings:**
   - F12 → Console
   - Fix any warnings

3. **Lighthouse audit (F12):**
   - Right-click → Lighthouse
   - See performance score
   - Fix low-scoring items

4. **Disable extensions:**
   - Browser extensions can slow things down
   - Test in Incognito mode

---

## 🎯 Quick Reference

| Problem | Quick Fix |
|---------|-----------|
| npm install fails | `npm cache clean --force && npm install` |
| Port 3000 in use | `npm run dev -- -p 3001` |
| Styles not working | Clear cache, restart server |
| Animations choppy | Close other apps, try different browser |
| OAuth failing | Check .env.local, restart server |
| Build failing | `rm -rf .next && npm run build` |
| Page not found | Verify file in /pages folder |
| Nothing works | Delete node_modules, reinstall |

---

**Remember: Most issues are solved by restarting the dev server!**

If you're stuck, take a break, come back fresh, and try again. 🎉
