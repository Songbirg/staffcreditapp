-- ============================================
-- CREATE ADMIN USER ONLY
-- ============================================
-- This assumes tables already exist
-- Just creates the admin user
-- ============================================

DO $$
DECLARE
  new_user_id uuid;
BEGIN
  -- Create or update admin user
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
    email_change
  )
  VALUES (
    gen_random_uuid(),
    '00000000-0000-0000-0000-000000000000',
    'ericmnisi856@gmail.com',
    crypt('banele@12345654321', gen_salt('bf')),
    now(),
    '{"provider":"email","providers":["email"]}'::jsonb,
    '{}'::jsonb,
    'authenticated',
    'authenticated',
    now(),
    now(),
    '',
    '',
    '',
    ''
  )
  ON CONFLICT (email) 
  DO UPDATE SET 
    encrypted_password = crypt('banele@12345654321', gen_salt('bf')),
    email_confirmed_at = now(),
    updated_at = now()
  RETURNING id INTO new_user_id;

  -- Get user ID if already existed
  IF new_user_id IS NULL THEN
    SELECT id INTO new_user_id FROM auth.users WHERE email = 'ericmnisi856@gmail.com';
  END IF;

  -- Create profile
  INSERT INTO public.profiles (id, email, profile_completed)
  VALUES (new_user_id, 'ericmnisi856@gmail.com', false)
  ON CONFLICT (id) DO NOTHING;

  -- Assign admin role
  INSERT INTO public.user_roles (user_id, role)
  VALUES (new_user_id, 'admin')
  ON CONFLICT (user_id, role) DO NOTHING;

  RAISE NOTICE '✅ Admin user created successfully!';
  RAISE NOTICE 'User ID: %', new_user_id;
  RAISE NOTICE 'Email: ericmnisi856@gmail.com';
  RAISE NOTICE 'Password: banele@12345654321';
END $$;

-- Verify the user was created
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at as email_confirmed,
  ur.role,
  '✅ Login should work now!' as status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'ericmnisi856@gmail.com';
