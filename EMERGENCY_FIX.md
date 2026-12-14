# 🚨 EMERGENCY FIX - "Failed to fetch" Error

## Quick Diagnosis

The error persists even after database setup. Let's fix this systematically.

---

## Step 1: Verify Supabase Project is Active

1. Go to: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab
2. Check if project shows "ACTIVE" (not paused or deleted)
3. If paused, click "Restore project"

---

## Step 2: Verify API Keys are Correct

1. In Supabase Dashboard, go to: **Settings → API**
2. Copy these values:

**Project URL**: Should be `https://uvxwbptgsisjqqxsjqab.supabase.co`

**anon/public key**: Copy the long JWT token

3. Compare with your `.env` file - they MUST match exactly

---

## Step 3: Check Database Setup

Run this in SQL Editor: **CHECK_SUPABASE_AUTH.sql**

Expected results:
- ✅ 7 tables (user_roles, profiles, loan_applications, documents, notifications, audit_logs)
- ✅ All tables have RLS enabled
- ✅ has_role function exists
- ✅ handle_new_user trigger exists

---

## Step 4: Enable Realtime (if needed)

1. Go to: **Database → Replication**
2. Enable replication for these tables:
   - user_roles
   - profiles
   - loan_applications
   - notifications

---

## Step 5: Restart EVERYTHING

```bash
# Stop dev server (Ctrl+C in terminal)
# Then restart:
npm run dev
```

---

## Step 6: Test with Browser DevTools

1. Open http://localhost:8081/auth
2. Press F12 (open DevTools)
3. Go to **Console** tab
4. Try to sign in
5. Look for the actual error message

Common errors:
- `Failed to fetch` = Network/CORS issue
- `Invalid API key` = Wrong key in .env
- `relation "user_roles" does not exist` = Database not set up
- `JWT expired` = Old/wrong API key

---

## Alternative: Use Old Supabase Project

If the new project (`uvxwbptgsisjqqxsjqab`) has issues, we can switch back to the old one (`gpxdogiatewflgfzbdqh`).

**To switch back:**

Edit `.env` and change:
```env
SUPABASE_PROJECT_ID="gpxdogiatewflgfzbdqh"
SUPABASE_URL="https://gpxdogiatewflgfzbdqh.supabase.co"
# Use the old anon key
```

Then run migrations on the old project.

---

## Nuclear Option: Fresh Start

If nothing works:

1. Create a BRAND NEW Supabase project
2. Copy the new URL and keys to `.env`
3. Run `SIMPLE_SETUP.sql` in the new project
4. Create admin users
5. Test

---

## What to Check Right Now:

1. ✅ Is your Supabase project active? (not paused)
2. ✅ Are the API keys in `.env` exactly matching Supabase dashboard?
3. ✅ Did `SIMPLE_SETUP.sql` complete successfully?
4. ✅ Is the dev server running on the correct port?
5. ✅ Are you accessing the correct URL (http://localhost:8081/auth)?

---

## Get the Exact Error

**Open browser DevTools (F12) and:**
1. Go to Console tab
2. Clear console (trash icon)
3. Try to sign in
4. Copy the EXACT error message
5. Send me that error message

The exact error will tell us what's wrong!

---

## Most Likely Issues:

1. **Wrong API key** - Double-check `.env` matches Supabase dashboard
2. **Project paused** - Check Supabase dashboard status
3. **Browser cache** - Hard refresh (Ctrl+Shift+R)
4. **Wrong port** - Use 8081 not 8080
5. **RLS blocking** - Run CHECK_SUPABASE_AUTH.sql to verify

**Check these 5 things first!** 🔍
