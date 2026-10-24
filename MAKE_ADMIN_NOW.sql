-- Add admin role to ericmnisi856@gmail.com
-- Copy this and run in Supabase SQL Editor

INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'ericmnisi856@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify it worked
SELECT 
  u.email,
  ur.role,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'ericmnisi856@gmail.com';
