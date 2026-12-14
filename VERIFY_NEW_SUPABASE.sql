-- Verify New Supabase Configuration
-- Run this in Supabase Dashboard → SQL Editor
-- Project: uvxwbptgsisjqqxsjqab

-- ============================================
-- STEP 1: Check if user_roles table exists
-- ============================================
SELECT 
  'Checking user_roles table...' as step,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'user_roles'
    ) 
    THEN '✅ user_roles table exists' 
    ELSE '❌ user_roles table MISSING - Need to run migrations!' 
  END as status;

-- ============================================
-- STEP 2: Check if loans table exists
-- ============================================
SELECT 
  'Checking loans table...' as step,
  CASE 
    WHEN EXISTS (
      SELECT 1 FROM information_schema.tables 
      WHERE table_schema = 'public' 
      AND table_name = 'loans'
    ) 
    THEN '✅ loans table exists' 
    ELSE '❌ loans table MISSING - Need to run migrations!' 
  END as status;

-- ============================================
-- STEP 3: List all tables in public schema
-- ============================================
SELECT 
  'All tables in database:' as info,
  table_name,
  table_type
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;

-- ============================================
-- STEP 4: Check for any existing users
-- ============================================
SELECT 
  'Checking auth.users...' as step,
  COUNT(*) as user_count,
  CASE 
    WHEN COUNT(*) = 0 THEN '⚠️ No users yet - Ready to create admin users'
    ELSE '✅ Users exist'
  END as status
FROM auth.users;

-- ============================================
-- STEP 5: List existing users (if any)
-- ============================================
SELECT 
  'Existing users:' as info,
  id,
  email,
  email_confirmed_at,
  created_at
FROM auth.users
ORDER BY created_at DESC
LIMIT 10;

-- ============================================
-- INSTRUCTIONS
-- ============================================

-- If user_roles or loans tables are MISSING:
-- You need to run the migration files from the supabase/migrations folder

-- To create admin users, follow these guides:
-- 1. ALL_ADMIN_USERS_SUMMARY.md - Complete guide for all 3 admin users
-- 2. ADMIN_USERS_QUICK_REFERENCE.md - Quick reference

-- New Supabase Project Details:
-- Project ID: uvxwbptgsisjqqxsjqab
-- URL: https://uvxwbptgsisjqqxsjqab.supabase.co
-- Dashboard: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab
