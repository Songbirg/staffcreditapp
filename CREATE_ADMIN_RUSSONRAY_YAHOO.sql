-- Create admin user: russonray@yahoo.com
-- IMPORTANT: Run this in Supabase Dashboard → SQL Editor

-- Step 1: Create the user in auth.users
-- Note: Supabase requires users to sign up through the application or use the Supabase API
-- This SQL creates a user with a hashed password

-- First, let's check if user already exists
DO $$
DECLARE
  user_exists boolean;
  new_user_id uuid;
BEGIN
  -- Check if user exists
  SELECT EXISTS(SELECT 1 FROM auth.users WHERE email = 'russonray@yahoo.com') INTO user_exists;
  
  IF NOT user_exists THEN
    -- Create new user
    -- Note: Password 'Institute@1' needs to be hashed with bcrypt
    -- The proper way is to use Supabase Auth API, but if needed directly:
    INSERT INTO auth.users (
      instance_id,
      id,
      aud,
      role,
      email,
      encrypted_password,
      email_confirmed_at,
      invited_at,
      confirmation_token,
      confirmation_sent_at,
      recovery_token,
      recovery_sent_at,
      email_change_token_new,
      email_change,
      email_change_sent_at,
      last_sign_in_at,
      raw_app_meta_data,
      raw_user_meta_data,
      is_super_admin,
      created_at,
      updated_at,
      phone,
      phone_confirmed_at,
      phone_change,
      phone_change_token,
      phone_change_sent_at,
      email_change_token_current,
      email_change_confirm_status,
      banned_until,
      reauthentication_token,
      reauthentication_sent_at,
      is_sso_user,
      deleted_at
    )
    VALUES (
      '00000000-0000-0000-0000-000000000000',
      gen_random_uuid(),
      'authenticated',
      'authenticated',
      'russonray@yahoo.com',
      crypt('Institute@1', gen_salt('bf')), -- Bcrypt hash of password
      NOW(),
      NULL,
      '',
      NULL,
      '',
      NULL,
      '',
      '',
      NULL,
      NULL,
      '{"provider":"email","providers":["email"]}',
      '{}',
      FALSE,
      NOW(),
      NOW(),
      NULL,
      NULL,
      '',
      '',
      NULL,
      '',
      0,
      NULL,
      '',
      NULL,
      FALSE,
      NULL
    )
    RETURNING id INTO new_user_id;
    
    -- Add admin role
    INSERT INTO public.user_roles (user_id, role)
    VALUES (new_user_id, 'admin')
    ON CONFLICT (user_id, role) DO NOTHING;
    
    RAISE NOTICE 'User created successfully with ID: %', new_user_id;
  ELSE
    -- User exists, just add admin role
    INSERT INTO public.user_roles (user_id, role)
    SELECT id, 'admin' FROM auth.users 
    WHERE email = 'russonray@yahoo.com'
    ON CONFLICT (user_id, role) DO NOTHING;
    
    RAISE NOTICE 'User already exists, admin role added';
  END IF;
END $$;

-- Step 2: Verify the user and admin role
SELECT 
  u.id,
  u.email,
  ur.role,
  u.email_confirmed_at,
  u.created_at,
  '✅ Admin user created/updated successfully!' as status
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'russonray@yahoo.com';
