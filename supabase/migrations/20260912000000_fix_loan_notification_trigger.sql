-- Fix the loan notification trigger to handle missing pg_net extension
-- Drop the problematic trigger first
DROP TRIGGER IF EXISTS trg_send_loan_notification ON public.loan_applications;
DROP FUNCTION IF EXISTS public.trigger_loan_notification();

-- Create a new version that checks if pg_net exists
CREATE OR REPLACE FUNCTION public.trigger_loan_notification()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  payload jsonb;
  has_pgnet boolean;
BEGIN
  -- Only trigger for new loan applications
  IF TG_OP = 'INSERT' THEN
    -- Check if pg_net extension exists
    SELECT EXISTS (
      SELECT 1 FROM pg_extension WHERE extname = 'pg_net'
    ) INTO has_pgnet;
    
    -- Only try to send notification if pg_net is available
    IF has_pgnet THEN
      payload := jsonb_build_object(
        'record', to_jsonb(NEW)
      );
      
      -- Call the edge function asynchronously using pg_net
      BEGIN
        PERFORM
          net.http_post(
            url := current_setting('app.settings.supabase_url', true) || '/functions/v1/send-loan-notification',
            headers := jsonb_build_object(
              'Content-Type', 'application/json',
              'Authorization', 'Bearer ' || current_setting('app.settings.supabase_service_role_key', true)
            ),
            body := payload
          );
      EXCEPTION
        WHEN OTHERS THEN
          -- Silently fail if pg_net call fails - don't block the insert
          RAISE WARNING 'Failed to send loan notification: %', SQLERRM;
      END;
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;

-- Recreate trigger
CREATE TRIGGER trg_send_loan_notification
  AFTER INSERT ON public.loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_loan_notification();

-- Revoke execute permissions from public roles
REVOKE EXECUTE ON FUNCTION public.trigger_loan_notification() FROM PUBLIC, anon, authenticated;

-- Add comment for documentation
COMMENT ON FUNCTION public.trigger_loan_notification() IS 'Sends email notification when a new loan application is created (requires pg_net extension)';
