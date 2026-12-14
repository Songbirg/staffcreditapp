-- Run this in Supabase SQL Editor to check auth setup
-- https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql

-- Check 1: Verify tables exist
SELECT 'Tables in database:' as check_name, table_name
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- Check 2: Verify RLS is enabled
SELECT 
  'RLS Status:' as check_name,
  schemaname, 
  tablename, 
  rowsecurity as rls_enabled
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY tablename;

-- Check 3: Check if any users exist
SELECT 'Users count:' as check_name, count(*) as total_users
FROM auth.users;

-- Check 4: List all policies
SELECT 
  'Policies:' as check_name,
  schemaname,
  tablename,
  policyname
FROM pg_policies
WHERE schemaname = 'public'
ORDER BY tablename, policyname;

-- Check 5: Test has_role function
SELECT 
  'has_role function exists:' as check_name,
  routine_name,
  routine_type
FROM information_schema.routines
WHERE routine_schema = 'public' 
  AND routine_name = 'has_role';

-- Check 6: Verify handle_new_user trigger exists
SELECT 
  'Triggers:' as check_name,
  trigger_name,
  event_object_table as table_name,
  action_timing,
  event_manipulation
FROM information_schema.triggers
WHERE trigger_schema = 'public'
ORDER BY event_object_table, trigger_name;
