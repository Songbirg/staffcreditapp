-- Create admin user: staffadmin@staffcredit.com (or use Staffadmin as email)
-- IMPORTANT: Run this in Supabase Dashboard → SQL Editor

-- Note: Supabase requires email format for authentication
-- Using staffadmin@staffcredit.com as the email
-- Password: Staffadmin@1

-- Step 1: Check if user exists
SELECT id, email, created_at 
FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com';

-- Step 2: If user doesn't exist, you need to create it via Supabase Dashboard first
-- Go to: Authentication → Users → Add User
-- Email: staffadmin@staffcredit.com
-- Password: Staffadmin@1
-- Check: "Auto Confirm User"

-- Step 3: Add admin role (run this after creating the user above)
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Step 4: Verify admin role was added
SELECT 
  u.id,
  u.email,
  ur.role,
  u.email_confirmed_at,
  u.created_at,
  '✅ Admin user created successfully!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffadmin@staffcredit.com';

-- Alternative: If you want to use just "Staffadmin" as email (not recommended)
-- Uncomment the following lines and comment out the ones above:

/*
-- For email: Staffadmin
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'Staffadmin'
ON CONFLICT (user_id, role) DO NOTHING;

SELECT 
  u.id,
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'Staffadmin';
*/
