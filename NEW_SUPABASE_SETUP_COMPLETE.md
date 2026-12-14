# ✅ New Supabase Account Setup Guide

## New Supabase Configuration

Your `.env` file has been updated with the new Supabase account:

- **Project ID**: `uvxwbptgsisjqqxsjqab`
- **URL**: `https://uvxwbptgsisjqqxsjqab.supabase.co`
- **Dashboard**: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab

---

## Status Check

✅ `.env` file updated with new credentials  
✅ Dev server restarted with new config  
✅ Running on: http://localhost:8082/  
⏳ **Database migrations need to be run**  
⏳ **Admin users need to be created**  

---

## Step 1: Run Database Migrations

You have 8 migration files that need to be executed to set up the database schema.

### Option A: Using Supabase Dashboard (Recommended)

1. Go to: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql
2. Click **SQL Editor** → **New Query**
3. Run each migration file in order:

**Copy and paste each file content:**

#### Migration 1: Core Tables
```
File: supabase/migrations/20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql
```
- Creates: user_roles, profiles, loan_applications, documents, notifications tables
- Sets up: RLS policies, triggers, functions

#### Migration 2: Security
```
File: supabase/migrations/20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql
```
- Locks down SECURITY DEFINER functions

#### Migration 3-8: Additional Features
Run the remaining migration files in order:
- 20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql
- 20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql
- 20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql
- 20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql
- 20260911000000_add_loan_notification_trigger.sql
- 20260912000000_fix_loan_notification_trigger.sql

### Option B: Using Supabase CLI

If you have Supabase CLI installed:

```bash
# Link to new project
supabase link --project-ref uvxwbptgsisjqqxsjqab

# Apply all migrations
supabase db push
```

---

## Step 2: Verify Database Setup

After running migrations, verify with this SQL:

```sql
-- Run in SQL Editor
-- Check all tables were created
SELECT table_name 
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

Expected tables:
- ✅ documents
- ✅ loan_applications  
- ✅ notifications
- ✅ profiles
- ✅ user_roles

**Or use the verification script:**
```
File: VERIFY_NEW_SUPABASE.sql
```

---

## Step 3: Create Admin Users

After database setup is complete, create your 3 admin users:

### Quick Create All 3 Users:

1. Go to: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/auth/users
2. Click **Add User** for each:

**User 1:**
- Email: `staffcreditadmin@staffcredit.com`
- Password: `Staffadmin@1`
- ✅ Check "Auto Confirm User"

**User 2:**
- Email: `staffadmin@staffcredit.com`
- Password: `Staffadmin@1`
- ✅ Check "Auto Confirm User"

**User 3:**
- Email: `russonray@yahoo.com`
- Password: `Institute@1`
- ✅ Check "Auto Confirm User"

### Assign Admin Roles:

Go to **SQL Editor** and run:

```sql
-- Add admin roles to all three users
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffcreditadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify all three
SELECT 
  u.email,
  ur.role,
  u.email_confirmed_at as confirmed
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email IN (
  'staffcreditadmin@staffcredit.com',
  'staffadmin@staffcredit.com',
  'russonray@yahoo.com'
)
ORDER BY u.email;
```

---

## Step 4: Test Login

1. Open: http://localhost:8082/auth
2. Test each admin account:
   - staffcreditadmin@staffcredit.com / Staffadmin@1
   - staffadmin@staffcredit.com / Staffadmin@1
   - russonray@yahoo.com / Institute@1
3. Each should redirect to dashboard ✅

---

## Step 5: Update Netlify Environment Variables

When ready to deploy, update Netlify with the new Supabase credentials:

Go to: **Netlify Dashboard → Site settings → Environment variables**

Update these variables:

| Variable | New Value |
|----------|-----------|
| `VITE_SUPABASE_URL` | `https://uvxwbptgsisjqqxsjqab.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (from .env) |
| `VITE_SUPABASE_ANON_KEY` | (same as PUBLISHABLE_KEY) |
| `VITE_SUPABASE_PROJECT_ID` | `uvxwbptgsisjqqxsjqab` |
| `SUPABASE_URL` | `https://uvxwbptgsisjqqxsjqab.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | (same as VITE version) |
| `SUPABASE_PROJECT_ID` | `uvxwbptgsisjqqxsjqab` |

Then: **Trigger deploy** → **Clear cache and deploy site**

---

## Verification Checklist

- [ ] All 8 migration files run successfully
- [ ] All expected tables exist (user_roles, profiles, loan_applications, etc.)
- [ ] Staffcreditadmin user created and has admin role
- [ ] Staffadmin user created and has admin role  
- [ ] Russonray user created and has admin role
- [ ] Can login locally with all 3 admin accounts
- [ ] Netlify environment variables updated (when deploying)
- [ ] Production deployment tested

---

## Migration Files Location

All migration files are in:
```
supabase/migrations/
```

Run them in numerical order (by timestamp in filename).

---

## Troubleshooting

### "Table already exists" error
- Some migrations already run
- Check which tables exist: `\dt` or use VERIFY_NEW_SUPABASE.sql
- Run only the missing migrations

### "Function does not exist" error  
- Run migrations in order
- Some migrations depend on previous ones

### Login fails after creating admin user
- Verify admin role was assigned (run the verification SQL)
- Logout and login again to refresh session
- Check browser console for errors

### "Failed to fetch" error
- Clear browser cache and hard refresh
- Restart dev server
- Verify .env has correct new credentials

---

## Related Documentation

- `ALL_ADMIN_USERS_SUMMARY.md` - Admin user creation guide
- `VERIFY_NEW_SUPABASE.sql` - Database verification script
- `ADMIN_USERS_QUICK_REFERENCE.md` - Admin user quick reference
- `DEPLOYMENT_CHECKLIST.md` - Full deployment guide

---

## Dev Server

Currently running at: **http://localhost:8082/**

(Port 8080 and 8081 were in use, so it's on 8082)

---

## Summary

1. ✅ New Supabase credentials loaded
2. ⏳ Run database migrations (Step 1)
3. ⏳ Create admin users (Step 3)
4. ⏳ Test login (Step 4)
5. ⏳ Deploy to Netlify with new credentials (Step 5)

**Start with Step 1 - Run the database migrations!** 🚀
