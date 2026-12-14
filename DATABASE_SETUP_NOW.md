# 🚨 FIX "Failed to fetch" Error NOW

## The Problem

Your app shows "Failed to fetch" because the database tables don't exist yet.

## The Solution (5 Minutes)

### Step 1: Open Supabase SQL Editor

**Click this link**: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql

Or:
1. Go to https://supabase.com
2. Click your project: uvxwbptgsisjqqxsjqab
3. Click "SQL Editor" in left sidebar

### Step 2: Run the Simple Setup

1. Open file: `SIMPLE_SETUP.sql`
2. Copy **ALL** content (Ctrl+A, Ctrl+C)
3. Paste into Supabase SQL Editor
4. Click **RUN** button (bottom right)
5. Wait 10-20 seconds

### Step 3: Verify Success

You should see:
```
Setup complete! Tables created: 7
```

### Step 4: Refresh Your App

1. Go back to: http://localhost:8082/auth
2. Hard refresh (Ctrl+Shift+R)
3. The "Failed to fetch" error should be GONE

---

## What This Does

Creates these tables:
- ✅ user_roles
- ✅ profiles
- ✅ loan_applications
- ✅ documents
- ✅ notifications
- ✅ audit_logs

Plus all security policies and functions needed for the app to work.

---

## If Still Having Issues

### Error: "type already exists"

Some parts already created. That's OK! The script uses `IF NOT EXISTS` so it won't break.

### Error: "permission denied"

Make sure you're logged into the correct Supabase account (uvxwbptgsisjqqxsjqab).

### App still shows "Failed to fetch"

1. Check dev server is running (should be on http://localhost:8082/)
2. Check `.env` file has correct credentials:
   - Project ID: uvxwbptgsisjqqxsjqab
   - URL: https://uvxwbptgsisjqqxsjqab.supabase.co
3. Restart dev server if needed

---

## After Database Setup Works

1. Create admin users (see ALL_ADMIN_USERS_SUMMARY.md)
2. Test login
3. Ready to use!

---

## The Files

- `SIMPLE_SETUP.sql` ⭐ - **Run this first**
- `ALL_MIGRATIONS_COMBINED.sql` - Alternative (more complex)

**Use SIMPLE_SETUP.sql - it's cleaner and uses IF NOT EXISTS to avoid errors!**

---

## Quick Checklist

- [ ] Open Supabase SQL Editor
- [ ] Copy content from SIMPLE_SETUP.sql
- [ ] Paste and click RUN
- [ ] See "Setup complete" message
- [ ] Refresh app - error should be gone
- [ ] Create admin users
- [ ] Login and test

**Run SIMPLE_SETUP.sql now and the error will be fixed!** 🚀
