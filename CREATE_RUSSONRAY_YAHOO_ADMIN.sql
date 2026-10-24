-- Create admin account for russonray@yahoo.com
-- This requires TWO steps:

-- ====================================
-- STEP 1: User Registration
-- ====================================
-- The user MUST first sign up at your app:
-- 1. Go to: https://your-app-url.com/auth
-- 2. Register with:
--    Email: russonray@yahoo.com
--    Password: Institute@1
-- 
-- OR you can create the user via Supabase Dashboard:
-- 1. Go to Authentication → Users
-- 2. Click "Add User"
-- 3. Enter email: russonray@yahoo.com
-- 4. Enter password: Institute@1
-- 5. Click "Create User"

-- ====================================
-- STEP 2: Add Admin Role (Run this SQL)
-- ====================================
-- After the user is created, run this in Supabase SQL Editor:

-- First, verify user exists
SELECT id, email, created_at, email_confirmed_at
FROM auth.users 
WHERE email = 'russonray@yahoo.com';

-- If user exists, add admin role
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify admin role was added
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added successfully!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@yahoo.com';

-- If you get no results, the user doesn't exist yet - complete STEP 1 first!
