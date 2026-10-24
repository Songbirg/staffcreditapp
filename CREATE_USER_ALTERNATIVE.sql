-- ============================================
-- ALTERNATIVE METHOD - Create Admin User
-- ============================================
-- This uses a different approach that's more compatible
-- ============================================

-- First, let's clean up any existing user
DELETE FROM auth.users WHERE email = 'ericmnisi856@gmail.com';

-- Now create fresh
DO $$
DECLARE
  new_user_id uuid := gen_random_uuid();
BEGIN
  -- Insert into auth.users with proper structure
  INSERT INTO auth.users (
    id,
    instance_id,
    email,
    encrypted_password,
    email_confirmed_at,
    raw_app_meta_data,
    raw_user_meta_data,
    aud,
    role,
    created_at,
    updated_at,
    confirmation_token,
    recovery_token,
    email_change_token_new,
    email_change,
    is_sso_user,
    deleted_at
  )
  VALUES (
    new_user_id,
    '00000000-0000-0000-0000-000000000000',
    'ericmnisi856@gmail.com',
    crypt('banele@12345654321', gen_salt('bf')),
    now(),
    jsonb_build_object('provider', 'email', 'providers', jsonb_build_array('email')),
    '{}'::jsonb,
    'authenticated',
    'authenticated',
    now(),
    now(),
    '',
    '',
    '',
    '',
    false,
    NULL
  );

  -- Insert profile
  INSERT INTO public.profiles (id, email, profile_completed)
  VALUES (new_user_id, 'ericmnisi856@gmail.com', false);

  -- Insert admin role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new_user_id, 'admin');

  RAISE NOTICE '✅ User created with ID: %', new_user_id;
END $$;

-- Verify
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  ur.role,
  '✅ Ready to login!' as status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'ericmnisi856@gmail.com';
