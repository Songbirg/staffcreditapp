-- ============================================
-- CREATE ADMIN USER DIRECTLY IN SUPABASE
-- ============================================
-- Run this SQL in your Supabase SQL Editor
-- Dashboard: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/sql
--
-- This will create the admin user with:
-- Email: ericmnisi856@gmail.com
-- Password: banele@12345654321
-- ============================================

-- Step 1: First make sure all required tables exist
-- If these fail, you need to run migrations first (see below)

-- Step 2: Create the user in auth.users
-- Note: Supabase will hash the password automatically
DO $$
DECLARE
  new_user_id uuid;
BEGIN
  -- Insert user into auth.users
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
    crypt('banele@12345654321', gen_salt('bf')), -- Hash the password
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
  ON CONFLICT (email) DO NOTHING
  RETURNING id INTO new_user_id;

  -- If user was created, set up profile and admin role
  IF new_user_id IS NOT NULL THEN
    -- Create profile
    INSERT INTO public.profiles (id, email, profile_completed)
    VALUES (new_user_id, 'ericmnisi856@gmail.com', false)
    ON CONFLICT (id) DO NOTHING;

    -- Assign admin role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;

    RAISE NOTICE 'Admin user created successfully with ID: %', new_user_id;
  ELSE
    RAISE NOTICE 'User already exists. Ensuring admin role...';
    
    -- Get existing user ID
    SELECT id INTO new_user_id FROM auth.users WHERE email = 'ericmnisi856@gmail.com';
    
    -- Make sure they have admin role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
    
    -- Update their password
    UPDATE auth.users 
    SET encrypted_password = crypt('banele@12345654321', gen_salt('bf')),
        updated_at = now()
    WHERE email = 'ericmnisi856@gmail.com';
    
    RAISE NOTICE 'Password updated and admin role ensured for user: %', new_user_id;
  END IF;
END $$;

-- Step 3: Verify the user was created
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  u.created_at,
  ur.role
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'ericmnisi856@gmail.com';

-- ============================================
-- ALTERNATIVE: If migrations haven't been run yet
-- ============================================
-- If the above fails because tables don't exist,
-- you need to run migrations first.
--
-- Option 1: Using CLI (recommended)
-- Run these commands in your terminal:
--   supabase link --project-ref nnmmccdlvifrptxdvzwu
--   supabase db push
--
-- Option 2: Manual migration
-- Copy and run each SQL file from supabase/migrations/
-- in this order:
--   1. 20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql
--   2. 20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql
--   3. 20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql
--   4. 20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql
--   5. 20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql
--   6. 20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql
--   7. 20260911000000_add_loan_notification_trigger.sql
--
-- Then run this script again.
