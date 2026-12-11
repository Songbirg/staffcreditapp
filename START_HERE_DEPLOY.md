# ⚡ Deploy to Netlify - START HERE

## 🎯 Quick Deploy (3 Steps)

### Step 1: Push to GitHub (Choose One Method)

#### Method A: Use PowerShell Script (Easiest) ⭐
1. Right-click `push-to-github.ps1`
2. Select "Run with PowerShell"
3. Follow the prompts

#### Method B: Use Batch Script
1. Double-click `PUSH_TO_GITHUB_NOW.bat`
2. Follow the prompts

#### Method C: Manual Commands
```bash
# 1. Create repo at: https://github.com/new
#    Name: staff-credit-loans

# 2. Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/staff-credit-loans.git

# 3. Push
git push -u origin main
```

---

### Step 2: Set Netlify Environment Variables

**CRITICAL**: Go to Netlify Dashboard → Site settings → Environment variables

Add these 7 variables (copy values from your `.env` file):

| Variable | Example Value | Where to find |
|----------|---------------|---------------|
| `VITE_SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` | Line 3 in .env |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `eyJhbGciOiJIUzI1NiIs...` | Line 5 in .env |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIs...` | Line 7 in .env |
| `VITE_SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` | Line 4 in .env |
| `SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` | Same as VITE_SUPABASE_URL |
| `SUPABASE_PUBLISHABLE_KEY` | `eyJhbGciOiJIUzI1NiIs...` | Same as VITE_SUPABASE_PUBLISHABLE_KEY |
| `SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` | Same as VITE_SUPABASE_PROJECT_ID |

**For each variable**:
- Click "Add a variable"
- Select scopes: ✅ Production ✅ Deploy previews ✅ Branch deploys
- Click "Add"

---

### Step 3: Deploy

#### If GitHub is connected to Netlify:
- Deployment starts automatically after push
- Watch at: Netlify Dashboard → Deploys

#### If not auto-deploying:
1. Go to Netlify Dashboard
2. Click **Deploys** tab
3. Click **Trigger deploy** → **Clear cache and deploy site**

---

## ✅ What's Ready to Deploy

You have **8 commits** with:
- ✅ Fixed Netlify configuration (npm instead of bun)
- ✅ Fixed login issue (Supabase keys)
- ✅ Admin user setup scripts
- ✅ Complete documentation
- ✅ All deployment fixes

---

## 🔍 Verify Deployment

After deploy succeeds:

1. **Open site**: Click the URL in Netlify (e.g., `https://your-site.netlify.app`)
2. **Test homepage**: Should load ✅
3. **Test login**: Go to `/auth`
   - Email: `staffadmin@staffcredit.com`
   - Password: `Staffadmin@1`
4. **Should work!** ✅

---

## 🆘 Troubleshooting

### "No GitHub remote configured"
Run: `git remote add origin YOUR_GITHUB_URL`

### "Push rejected"
Run: `git pull origin main` then `git push origin main`

### Build fails: "Initializing failed"
- Check: All 7 environment variables set in Netlify
- Fix: Add missing variables, redeploy

### Build fails: "Building failed"  
- Check: Build logs in Netlify
- Usually: Missing environment variable

### Site loads but login fails
- Check: All VITE_SUPABASE_* variables are set
- Fix: Add them, then redeploy with "Clear cache"

### "Invalid login credentials"
- User doesn't exist yet
- Fix: Create in Supabase (see `STAFFADMIN_SETUP_GUIDE.md`)

---

## 📂 Helper Files

- `DEPLOY_TO_NETLIFY_NOW.md` - Detailed deployment guide
- `push-to-github.ps1` - PowerShell deployment script
- `PUSH_TO_GITHUB_NOW.bat` - Batch deployment script
- `DEPLOYMENT_CHECKLIST.md` - Complete checklist
- `LOGIN_FIX_COMPLETE.md` - Login troubleshooting

---

## 🚀 Ready to Deploy?

1. ✅ Run `push-to-github.ps1` (or use manual commands)
2. ✅ Set environment variables in Netlify
3. ✅ Wait for deployment
4. ✅ Test your live site!

**Everything is ready - just push to GitHub!** 🎉
