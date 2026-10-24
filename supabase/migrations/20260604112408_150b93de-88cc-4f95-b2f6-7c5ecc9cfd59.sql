
ALTER TABLE public.loan_applications ADD COLUMN IF NOT EXISTS debicheck_link text;

CREATE OR REPLACE FUNCTION public.notify_loan_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  msg text;
BEGIN
  IF NEW.status IS DISTINCT FROM OLD.status OR NEW.debicheck_link IS DISTINCT FROM OLD.debicheck_link THEN
    msg := 'Your loan is now: ' || NEW.status;
    IF NEW.debicheck_link IS NOT NULL AND length(NEW.debicheck_link) > 0 THEN
      msg := msg || E'\nDebiCheck mandate: ' || NEW.debicheck_link;
    END IF;
    IF NEW.admin_notes IS NOT NULL AND length(NEW.admin_notes) > 0 THEN
      msg := msg || E'\nNote: ' || NEW.admin_notes;
    END IF;
    INSERT INTO public.notifications (user_id, title, body, loan_application_id)
    VALUES (NEW.user_id, 'Loan status: ' || NEW.status, msg, NEW.id);
  END IF;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_notify_loan_status_change ON public.loan_applications;
CREATE TRIGGER trg_notify_loan_status_change
  AFTER UPDATE ON public.loan_applications
  FOR EACH ROW EXECUTE FUNCTION public.notify_loan_status_change();

ALTER TABLE public.loan_applications REPLICA IDENTITY FULL;
ALTER TABLE public.notifications REPLICA IDENTITY FULL;

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='loan_applications') THEN
    EXECUTE 'ALTER PUBLICATION supabase_realtime ADD TABLE public.loan_applications';
  END IF;
  IF NOT EXISTS (SELECT 1 FROM pg_publication_tables WHERE pubname='supabase_realtime' AND schemaname='public' AND tablename='notifications') THEN
    EXECUTE 'ALTER PUBLICATION supabase_realtime ADD TABLE public.notifications';
  END IF;
END$$;
