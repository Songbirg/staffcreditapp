# ✅ Fixed Migration - Run This ONE File

## Problem Solved

The migrations were failing because they were trying to revoke permissions on functions that didn't exist yet. I've combined all migrations into one file that runs everything in the correct order.

---

## Solution: Run ONE Combined File

### Step 1: Open the Combined Migration

**File**: `ALL_MIGRATIONS_COMBINED.sql`

This file contains ALL 8 migrations in the correct order.

### Step 2: Go to Supabase SQL Editor

URL: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql

### Step 3: Run the Combined Migration

1. Open `ALL_MIGRATIONS_COMBINED.sql` in your code editor
2. Copy **ALL** content (Ctrl+A, Ctrl+C)
3. Paste into Supabase SQL Editor
4. Click **Run** (or Ctrl+Enter)
5. Wait for completion (should take 10-20 seconds)

### Step 4: Verify Success

You should see a message like:
```
Database setup complete! Tables created: 7
```

---

## What This Creates

✅ **Tables**:
- user_roles (admin/client roles)
- profiles (user profiles)
- loan_applications (loan data)
- documents (file tracking)
- notifications (in-app notifications)
- audit_logs (admin action logging)

✅ **Functions**:
- has_role() - Check user roles
- enforce_monthly_loan_cap() - R1000/month limit
- handle_new_user() - Auto-create profile on signup
- notify_loan_status_change() - Notify users of loan updates
- touch_updated_at() - Auto-update timestamps
- trigger_loan_notification() - Email notifications (optional)

✅ **Security**:
- Row Level Security (RLS) on all tables
- Proper policies for admin/client access
- Function security lockdown

---

## If You Get Errors

### "relation already exists"
**Cause**: Some tables already created from failed attempts

**Solution**: Either:
1. Drop existing tables first:
```sql
DROP TABLE IF EXISTS public.audit_logs CASCADE;
DROP TABLE IF EXISTS public.notifications CASCADE;
DROP TABLE IF EXISTS public.documents CASCADE;
DROP TABLE IF EXISTS public.loan_applications CASCADE;
DROP TABLE IF EXISTS public.profiles CASCADE;
DROP TABLE IF EXISTS public.user_roles CASCADE;
DROP TYPE IF EXISTS public.loan_status CASCADE;
DROP TYPE IF EXISTS public.app_role CASCADE;
```
Then run `ALL_MIGRATIONS_COMBINED.sql` again

OR

2. Start with a fresh Supabase project

### "function already exists"
**Cause**: Partial migration ran

**Solution**: Drop all functions first:
```sql
DROP FUNCTION IF EXISTS public.has_role CASCADE;
DROP FUNCTION IF EXISTS public.enforce_monthly_loan_cap CASCADE;
DROP FUNCTION IF EXISTS public.handle_new_user CASCADE;
DROP FUNCTION IF EXISTS public.notify_loan_status_change CASCADE;
DROP FUNCTION IF EXISTS public.touch_updated_at CASCADE;
DROP FUNCTION IF EXISTS public.trigger_loan_notification CASCADE;
```

Then run `ALL_MIGRATIONS_COMBINED.sql` again

---

## Verification

After successful run, check tables exist:

```sql
SELECT table_name 
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

Expected output:
- audit_logs
- documents
- loan_applications
- notifications
- profiles
- user_roles

---

## Next Steps

After successful migration:

1. ✅ Create admin users (see `ALL_ADMIN_USERS_SUMMARY.md`)
2. ✅ Test login at http://localhost:8082/auth
3. ✅ Deploy to Netlify

---

## The Fix

The original migrations failed because:
- Migration 5 tried to REVOKE permissions from functions
- But those functions were created in Migration 1
- If Migration 1 failed, the functions didn't exist
- So Migration 5 couldn't revoke permissions

The combined file:
- Creates everything in one go
- Proper order: Create → Revoke → Additional features
- Handles errors gracefully with DO blocks
- Skips storage policies if bucket doesn't exist

---

## Quick Start

1. Open: `ALL_MIGRATIONS_COMBINED.sql`
2. Copy all content
3. Paste in Supabase SQL Editor: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql
4. Click Run
5. Done! ✅

**This should work first time!** 🚀
