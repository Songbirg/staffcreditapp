-- Create admin user: Staffcreditadmin
-- IMPORTANT: Run this in Supabase Dashboard → SQL Editor

-- Note: Supabase requires email format for authentication
-- Using staffcreditadmin@staffcredit.com as the email
-- Password: Staffadmin@1

-- Step 1: Check if user exists
SELECT 
  'Checking for Staffcreditadmin user...' as step,
  CASE 
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = 'staffcreditadmin@staffcredit.com') 
    THEN '✅ User exists' 
    ELSE '❌ User NOT found - Create user in Dashboard first!' 
  END as status;

-- Step 2: If user doesn't exist, create via Supabase Dashboard:
-- Go to: Authentication → Users → Add User
-- Email: staffcreditadmin@staffcredit.com
-- Password: Staffadmin@1
-- Check: "Auto Confirm User"

-- Step 3: Add admin role (run this after creating the user above)
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffcreditadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Step 4: Verify admin role was added
SELECT 
  u.id,
  u.email,
  ur.role,
  u.email_confirmed_at,
  u.created_at,
  '✅ Admin user ready!' as status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffcreditadmin@staffcredit.com';

-- Summary of all admin users
SELECT 
  '=== All Admin Users ===' as info,
  u.email,
  ur.role,
  u.email_confirmed_at as confirmed,
  u.created_at
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE ur.role = 'admin'
ORDER BY u.created_at DESC;
