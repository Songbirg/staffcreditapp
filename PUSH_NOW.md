# 🚀 Push to GitHub Now

## Step 1: Allow the Secret on GitHub

1. **Click this link**: https://github.com/Songbirg/staffcredit/security/secret-scanning/unblock-secret/3NSVVhAOvrMZm7ZP8B8GFOn0tws

2. Click the **"Allow secret"** button

3. GitHub will then allow the push

## Step 2: Push to GitHub

After clicking "Allow secret", run this command:

```bash
cd "c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main"
git push -u origin main
```

## Step 3: Update Netlify

After successful push to GitHub:

1. Go to your Netlify dashboard
2. The site should auto-deploy OR
3. Click **Deploys** → **Trigger deploy** → **Clear cache and deploy site**

## Step 4: Set Environment Variables in Netlify

Go to: **Netlify Dashboard → Site settings → Environment variables**

Add these (copy from your `.env` file):

| Variable | Value |
|----------|-------|
| `VITE_SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | (from .env line 5) |
| `VITE_SUPABASE_ANON_KEY` | (from .env line 7) |
| `VITE_SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` |
| `SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | (same as VITE_SUPABASE_PUBLISHABLE_KEY) |
| `SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` |

**Important**: Select all scopes (Production, Deploy previews, Branch deploys)

---

## That's It!

Your app will deploy to Netlify automatically after the push succeeds.

**New Resend API Key**: `re_Wv7ktYB3_EFHeicxxuL8AE1AGXqC4ZdeZ`
- Save this for Supabase Edge Function configuration later
