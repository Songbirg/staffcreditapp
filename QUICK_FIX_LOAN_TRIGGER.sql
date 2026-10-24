-- QUICK FIX: Disable the loan notification trigger that's causing the error
-- Copy this entire code and run it in your Supabase SQL Editor

-- Drop the trigger that's causing the "schema 'net' does not exist" error
DROP TRIGGER IF EXISTS trg_send_loan_notification ON public.loan_applications;

-- Drop the function
DROP FUNCTION IF EXISTS public.trigger_loan_notification();

-- Success! Your loan applications should now work without errors.
