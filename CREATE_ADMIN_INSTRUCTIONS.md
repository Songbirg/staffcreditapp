# Create Admin User: russonray@yahoo.com

## Option 1: Using Supabase Dashboard (Recommended)

### Step 1: Create the User
1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/gpxdogiatewflgfzbdqh
2. Navigate to **Authentication** → **Users**
3. Click **Add User** button
4. Fill in:
   - Email: `russonray@yahoo.com`
   - Password: `Institute@1`
   - Auto Confirm User: **Yes** (check this box)
5. Click **Create User**

### Step 2: Make User Admin
1. In the Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste this SQL:

```sql
-- Add admin role to russonray@yahoo.com
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify it worked
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@yahoo.com';
```

4. Click **Run** to execute
5. Check the results to confirm admin role was added

---

## Option 2: Using SQL Script (Advanced)

If you prefer to run everything via SQL:

1. Go to **SQL Editor** in Supabase Dashboard
2. Open the file `CREATE_ADMIN_RUSSONRAY_YAHOO.sql`
3. Run the entire script
4. This will create the user and assign admin role automatically

---

## Login Details

After creation, the user can login with:
- **Email**: russonray@yahoo.com
- **Password**: Institute@1

---

## Verification

To verify the admin user was created correctly:

```sql
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  ur.role,
  u.created_at
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@yahoo.com';
```

You should see:
- Email: russonray@yahoo.com
- Role: admin
- Email confirmed: timestamp (not null)
