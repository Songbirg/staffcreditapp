-- Debug authentication issue
-- Run this in Supabase SQL Editor to check everything

-- 1. Check if user exists
SELECT 
  'USER EXISTS:' as check_type,
  u.id,
  u.email,
  u.email_confirmed_at,
  u.encrypted_password IS NOT NULL as has_password,
  u.created_at
FROM auth.users u
WHERE u.email = 'ericmnisi856@gmail.com';

-- 2. Check if profile exists
SELECT 
  'PROFILE EXISTS:' as check_type,
  p.id,
  p.email,
  p.profile_completed
FROM public.profiles p
WHERE p.email = 'ericmnisi856@gmail.com';

-- 3. Check if admin role exists
SELECT 
  'ADMIN ROLE EXISTS:' as check_type,
  ur.user_id,
  ur.role
FROM public.user_roles ur
JOIN auth.users u ON ur.user_id = u.id
WHERE u.email = 'ericmnisi856@gmail.com';

-- 4. Check if auth is enabled
SELECT 
  'AUTH CONFIG:' as check_type,
  current_setting('app.settings.jwt_secret', true) as jwt_configured;

-- If any of the above return no results, that's the problem!
