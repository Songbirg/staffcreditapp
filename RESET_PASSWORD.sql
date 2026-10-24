-- Delete the existing user and recreate with a simpler password
-- Run this in Supabase SQL Editor

-- First, delete the old user
DELETE FROM auth.users WHERE email = 'ericmnisi856@gmail.com';

-- Wait 5 seconds, then go to Supabase Dashboard > Auth > Users
-- Click "Add user" button
-- Email: ericmnisi856@gmail.com
-- Password: Admin123456
-- CHECK "Auto Confirm User"
-- Click Create

-- THEN run this to add admin role:
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'ericmnisi856@gmail.com'
ON CONFLICT (user_id, role) DO NOTHING;
