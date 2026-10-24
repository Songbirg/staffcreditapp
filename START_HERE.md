# 🚀 START HERE - Login Not Working?

## The Problem

You're trying to login with:
- **Email**: ericmnisi856@gmail.com
- **Password**: banele@12345654321

But it's not working because **your database is empty** in the new Supabase project.

---

## The Solution (2 Steps)

### Step 1: Set Up Database (5 minutes)

**Using Supabase Dashboard:**

1. Go to: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/sql

2. Click **SQL Editor** → **New query**

3. Go to your project folder:
   `supabase/migrations/20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql`

4. Copy ALL the SQL content from that file

5. Paste into SQL Editor and click **Run**

6. Repeat steps 3-5 for these files IN ORDER:
   - `20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql`
   - `20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql`
   - `20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql`
   - `20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql`
   - `20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql`

7. Create storage bucket:
   - Click **Storage** → **New bucket**
   - Name: `loan-documents`
   - Make it **Private**
   - Click **Create**

### Step 2: Create Admin User (2 minutes)

1. Stay in **SQL Editor**

2. Click **New query**

3. Copy this SQL:

```sql
DO $$
DECLARE
  new_user_id uuid;
BEGIN
  INSERT INTO auth.users (
    id, instance_id, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, aud, role, created_at, updated_at,
    confirmation_token, recovery_token, email_change_token_new, email_change
  )
  VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000000',
    'ericmnisi856@gmail.com',
    crypt('banele@12345654321', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{}'::jsonb,
    'authenticated',
    'authenticated',
    now(),
    now(),
    '', '', '', ''
  )
  ON CONFLICT (email) 
  DO UPDATE SET 
    encrypted_password = crypt('banele@12345654321', gen_salt('bf')),
    updated_at = now()
  RETURNING id INTO new_user_id;

  IF new_user_id IS NULL THEN
    SELECT id INTO new_user_id FROM auth.users WHERE email = 'ericmnisi856@gmail.com';
  END IF;

  INSERT INTO public.profiles (id, email, profile_completed)
  VALUES (new_user_id, 'ericmnisi856@gmail.com', false)
  ON CONFLICT (id) DO NOTHING;

  INSERT INTO public.user_roles (user_id, role)
  VALUES (new_user_id, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;

  RAISE NOTICE 'Admin user ready: %', new_user_id;
END $$;
```

4. Click **Run**

5. You should see: "Admin user ready: [some-id]"

---

## Step 3: Test Login

1. Go to: http://localhost:8080

2. Click **LOGIN**

3. Enter:
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`

4. Click **Login**

5. ✅ **It should work now!**

6. Go to: http://localhost:8080/admin to see admin dashboard

---

## ✅ Done!

Now you can:
- Login as admin
- Access admin dashboard
- Test loan applications
- Manage everything

---

## 🆘 Still Having Issues?

**See detailed guides:**
- [FIX_LOGIN_NOW.md](./FIX_LOGIN_NOW.md) - Detailed troubleshooting
- [QUICK_START.md](./QUICK_START.md) - Complete setup guide
- [NEW_SUPABASE_SETUP.md](./NEW_SUPABASE_SETUP.md) - Database setup

**Or try the CLI method:**
```bash
supabase link --project-ref nnmmccdlvifrptxdvzwu
supabase db push
```

---

**Your app is running at:** http://localhost:8080 🎉
