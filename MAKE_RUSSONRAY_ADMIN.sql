-- Make russonray@gmail.com an admin
-- Run this in Supabase SQL Editor

-- Step 1: Add admin role
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Step 2: Verify it worked
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@gmail.com';

-- If the user doesn't exist yet, they need to sign up first at your app
-- Then come back and run this script
