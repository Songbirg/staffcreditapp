-- Check and Fix Login Issues
-- Run this in Supabase Dashboard → SQL Editor

-- ============================================
-- STEP 1: Check if staffadmin user exists
-- ============================================
SELECT 
  'Checking for staffadmin user...' as step,
  CASE 
    WHEN EXISTS (SELECT 1 FROM auth.users WHERE email = 'staffadmin@staffcredit.com') 
    THEN '✅ User exists' 
    ELSE '❌ User NOT found - Create user in Dashboard first!' 
  END as status;

-- ============================================
-- STEP 2: Show all existing users
-- ============================================
SELECT 
  'All users in database:' as info,
  id,
  email,
  email_confirmed_at,
  created_at
FROM auth.users 
ORDER BY created_at DESC
LIMIT 10;

-- ============================================
-- STEP 3: Check admin roles
-- ============================================
SELECT 
  'Checking admin roles...' as step,
  u.email,
  ur.role,
  CASE 
    WHEN ur.role = 'admin' THEN '✅ Has admin role'
    ELSE '❌ No admin role'
  END as status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffadmin@staffcredit.com';

-- ============================================
-- STEP 4: If user exists but no admin role, add it
-- ============================================
-- Only runs if user exists
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- ============================================
-- STEP 5: Verify final state
-- ============================================
SELECT 
  'Final verification:' as info,
  u.id,
  u.email,
  u.email_confirmed_at as confirmed,
  ur.role,
  CASE 
    WHEN u.email_confirmed_at IS NOT NULL AND ur.role = 'admin' 
    THEN '✅ Ready to login!' 
    WHEN u.email_confirmed_at IS NULL 
    THEN '❌ Email not confirmed'
    WHEN ur.role IS NULL 
    THEN '❌ No admin role'
    ELSE '⚠️ Check configuration'
  END as login_status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffadmin@staffcredit.com';

-- ============================================
-- INSTRUCTIONS
-- ============================================
-- If you see "User NOT found":
--   1. Go to Authentication → Users in Supabase Dashboard
--   2. Click "Add User"
--   3. Email: staffadmin@staffcredit.com
--   4. Password: Staffadmin@1
--   5. Check "Auto Confirm User"
--   6. Click "Create User"
--   7. Run this script again
--
-- If you see "Email not confirmed":
--   1. Go to Authentication → Users
--   2. Find the user
--   3. Click the user
--   4. Click "Confirm email"
--
-- Once you see "✅ Ready to login!", you can test at:
-- http://localhost:8080/auth
