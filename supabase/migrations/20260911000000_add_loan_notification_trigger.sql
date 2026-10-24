-- Create a trigger to send email notifications when a new loan application is submitted
-- This trigger will invoke the send-loan-notification edge function

CREATE OR REPLACE FUNCTION public.trigger_loan_notification()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  payload jsonb;
BEGIN
  -- Only trigger for new loan applications
  IF TG_OP = 'INSERT' THEN
    payload := jsonb_build_object(
      'record', to_jsonb(NEW)
    );
    
    -- Call the edge function asynchronously using pg_net or supabase_functions
    -- Note: This requires the pg_net extension or supabase.functions schema
    PERFORM
      net.http_post(
        url := current_setting('app.settings.supabase_url') || '/functions/v1/send-loan-notification',
        headers := jsonb_build_object(
          'Content-Type', 'application/json',
          'Authorization', 'Bearer ' || current_setting('app.settings.supabase_service_role_key')
        ),
        body := payload
      );
  END IF;
  
  RETURN NEW;
END;
$$;

-- Create trigger on loan_applications table
DROP TRIGGER IF EXISTS trg_send_loan_notification ON public.loan_applications;
CREATE TRIGGER trg_send_loan_notification
  AFTER INSERT ON public.loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_loan_notification();

-- Revoke execute permissions from public roles
REVOKE EXECUTE ON FUNCTION public.trigger_loan_notification() FROM PUBLIC, anon, authenticated;

-- Add comment for documentation
COMMENT ON FUNCTION public.trigger_loan_notification() IS 'Sends email notification to applications@staffcredit.co.za when a new loan application is created';
