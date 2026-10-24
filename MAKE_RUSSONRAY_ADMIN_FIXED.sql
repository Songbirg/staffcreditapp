-- Make russonray@gmail.com an admin
-- IMPORTANT: Run this in Supabase Dashboard → SQL Editor (not locally!)

-- Step 1: Check if user exists
SELECT id, email, created_at 
FROM auth.users 
WHERE email = 'russonray@gmail.com';

-- Step 2: Add admin role (only works if user exists)
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Step 3: Verify admin role was added
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added successfully!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@gmail.com';

-- If you get no results in Step 1, the user hasn't signed up yet.
-- Have them register at your app first, then run this again.
