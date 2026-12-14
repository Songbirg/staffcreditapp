-- ============================================
-- COMBINED MIGRATIONS - Run this ONE file
-- For Project: uvxwbptgsisjqqxsjqab
-- ============================================

-- ============================================
-- MIGRATION 1: Core Tables and Functions
-- ============================================

-- ============ ROLES ============
CREATE TYPE public.app_role AS ENUM ('admin', 'client');

CREATE TABLE public.user_roles (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  role app_role NOT NULL DEFAULT 'client',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (user_id, role)
);
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.user_roles TO service_role;
ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE SQL STABLE SECURITY DEFINER SET search_path = public
AS $$
  SELECT EXISTS (SELECT 1 FROM public.user_roles WHERE user_id = _user_id AND role = _role)
$$;

CREATE POLICY "Users can view their own roles" ON public.user_roles
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins can view all roles" ON public.user_roles
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins can manage roles" ON public.user_roles
  FOR ALL TO authenticated USING (public.has_role(auth.uid(), 'admin'))
  WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- ============ PROFILES ============
CREATE TABLE public.profiles (
  id UUID NOT NULL PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT,
  full_name TEXT,
  surname TEXT,
  sa_id_number TEXT,
  phone TEXT,
  marital_status TEXT,
  spouse_consent BOOLEAN DEFAULT FALSE,
  street TEXT,
  suburb TEXT,
  city TEXT,
  postal_code TEXT,
  employment_status TEXT,
  employer_name TEXT,
  employer_contact TEXT,
  gross_salary NUMERIC(12,2),
  net_salary NUMERIC(12,2),
  next_pay_date DATE,
  bank_name TEXT,
  account_number TEXT,
  account_type TEXT,
  profile_completed BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users view own profile" ON public.profiles
  FOR SELECT TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users update own profile" ON public.profiles
  FOR UPDATE TO authenticated USING (auth.uid() = id);
CREATE POLICY "Users insert own profile" ON public.profiles
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = id);
CREATE POLICY "Admins view all profiles" ON public.profiles
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update all profiles" ON public.profiles
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- ============ LOAN APPLICATIONS ============
CREATE TYPE public.loan_status AS ENUM ('new','pending','approved','declined','paid','unpaid');

CREATE TABLE public.loan_applications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  principal NUMERIC(10,2) NOT NULL,
  term_days INT NOT NULL,
  initiation_fee NUMERIC(10,2) NOT NULL DEFAULT 0,
  service_fee NUMERIC(10,2) NOT NULL DEFAULT 0,
  interest NUMERIC(10,2) NOT NULL DEFAULT 0,
  total_repayment NUMERIC(10,2) NOT NULL,
  repayment_date DATE,
  status loan_status NOT NULL DEFAULT 'new',
  admin_notes TEXT,
  decided_by UUID REFERENCES auth.users(id),
  decided_at TIMESTAMPTZ,
  paid_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  debicheck_link TEXT
);
GRANT SELECT, INSERT, UPDATE ON public.loan_applications TO authenticated;
GRANT ALL ON public.loan_applications TO service_role;
ALTER TABLE public.loan_applications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Clients view own loans" ON public.loan_applications
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Clients create own loans" ON public.loan_applications
  FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins view all loans" ON public.loan_applications
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));
CREATE POLICY "Admins update loans" ON public.loan_applications
  FOR UPDATE TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- Enforce R1000/month per client cap
CREATE OR REPLACE FUNCTION public.enforce_monthly_loan_cap()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE
  monthly_total NUMERIC;
BEGIN
  SELECT COALESCE(SUM(principal),0) INTO monthly_total
  FROM public.loan_applications
  WHERE user_id = NEW.user_id
    AND status IN ('new','pending','approved','unpaid')
    AND created_at >= date_trunc('month', now());
  IF (monthly_total + NEW.principal) > 1000 THEN
    RAISE EXCEPTION 'Monthly borrowing cap of R1000 exceeded. Already used: R%', monthly_total;
  END IF;
  IF NEW.principal < 100 OR NEW.principal > 1000 THEN
    RAISE EXCEPTION 'Loan amount must be between R100 and R1000';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER trg_monthly_cap BEFORE INSERT ON public.loan_applications
  FOR EACH ROW EXECUTE FUNCTION public.enforce_monthly_loan_cap();

-- ============ DOCUMENTS ============
CREATE TABLE public.documents (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  loan_application_id UUID REFERENCES public.loan_applications(id) ON DELETE CASCADE,
  doc_type TEXT NOT NULL,
  storage_path TEXT NOT NULL,
  file_name TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, DELETE ON public.documents TO authenticated;
GRANT ALL ON public.documents TO service_role;
ALTER TABLE public.documents ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users manage own docs" ON public.documents
  FOR ALL TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Admins view all docs" ON public.documents
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- ============ NOTIFICATIONS ============
CREATE TABLE public.notifications (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  body TEXT,
  loan_application_id UUID REFERENCES public.loan_applications(id) ON DELETE CASCADE,
  read BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
GRANT SELECT, UPDATE ON public.notifications TO authenticated;
GRANT ALL ON public.notifications TO service_role;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users see own notifications" ON public.notifications
  FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users update own notifications" ON public.notifications
  FOR UPDATE TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Admins view all notifications" ON public.notifications
  FOR SELECT TO authenticated USING (public.has_role(auth.uid(), 'admin'));

-- ============ AUTO-CREATE PROFILE + ADMIN SEED ============
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email) VALUES (NEW.id, NEW.email);
  IF lower(NEW.email) = 'ericmnisi856@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
      ON CONFLICT DO NOTHING;
  ELSE
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'client')
      ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Notify client on loan status change
CREATE OR REPLACE FUNCTION public.notify_loan_status_change()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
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

DROP TRIGGER IF EXISTS trg_loan_status_notify ON public.loan_applications;
CREATE TRIGGER trg_loan_status_notify
  AFTER UPDATE ON public.loan_applications
  FOR EACH ROW EXECUTE FUNCTION public.notify_loan_status_change();

-- updated_at helper
CREATE OR REPLACE FUNCTION public.touch_updated_at()
RETURNS TRIGGER LANGUAGE plpgsql SET search_path = public AS $$
BEGIN NEW.updated_at = now(); RETURN NEW; END;
$$;
CREATE TRIGGER trg_profiles_touch BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();
CREATE TRIGGER trg_loans_touch BEFORE UPDATE ON public.loan_applications
  FOR EACH ROW EXECUTE FUNCTION public.touch_updated_at();

-- ============================================
-- MIGRATION 2: Security Lockdown
-- ============================================

REVOKE EXECUTE ON FUNCTION public.handle_new_user() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.enforce_monthly_loan_cap() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.notify_loan_status_change() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.touch_updated_at() FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.has_role(uuid, app_role) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.has_role(uuid, app_role) TO authenticated;

-- ============================================
-- MIGRATION 3: Storage Policies (Skip if storage bucket not created)
-- ============================================

DO $$
BEGIN
  IF EXISTS (SELECT 1 FROM storage.buckets WHERE name = 'loan-documents') THEN
    EXECUTE '
    CREATE POLICY "Users upload own docs" ON storage.objects
      FOR INSERT TO authenticated
      WITH CHECK (bucket_id = ''loan-documents'' AND (storage.foldername(name))[1] = auth.uid()::text);
    CREATE POLICY "Users view own docs" ON storage.objects
      FOR SELECT TO authenticated
      USING (bucket_id = ''loan-documents'' AND (storage.foldername(name))[1] = auth.uid()::text);
    CREATE POLICY "Users delete own docs" ON storage.objects
      FOR DELETE TO authenticated
      USING (bucket_id = ''loan-documents'' AND (storage.foldername(name))[1] = auth.uid()::text);
    CREATE POLICY "Admins view all docs" ON storage.objects
      FOR SELECT TO authenticated
      USING (bucket_id = ''loan-documents'' AND public.has_role(auth.uid(), ''admin''));
    ';
  END IF;
END $$;

-- ============================================
-- MIGRATION 4: Realtime and Replica Identity
-- ============================================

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

-- ============================================
-- MIGRATION 5: Audit Logs
-- ============================================

CREATE TABLE public.audit_logs (
  id uuid NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  admin_id uuid NOT NULL,
  admin_email text,
  action text NOT NULL,
  loan_application_id uuid,
  target_user_id uuid,
  details text,
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

GRANT SELECT, INSERT ON public.audit_logs TO authenticated;
GRANT ALL ON public.audit_logs TO service_role;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins view audit logs" ON public.audit_logs
FOR SELECT TO authenticated
USING (has_role(auth.uid(), 'admin'::app_role));

CREATE POLICY "Admins insert audit logs" ON public.audit_logs
FOR INSERT TO authenticated
WITH CHECK (has_role(auth.uid(), 'admin'::app_role) AND admin_id = auth.uid());

-- ============================================
-- MIGRATION 6: Loan Notification Trigger (Optional - requires pg_net extension)
-- ============================================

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
  IF TG_OP = 'INSERT' THEN
    SELECT EXISTS (
      SELECT 1 FROM pg_extension WHERE extname = 'pg_net'
    ) INTO has_pgnet;
    
    IF has_pgnet THEN
      payload := jsonb_build_object(
        'record', to_jsonb(NEW)
      );
      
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
          RAISE WARNING 'Failed to send loan notification: %', SQLERRM;
      END;
    END IF;
  END IF;
  
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_send_loan_notification ON public.loan_applications;
CREATE TRIGGER trg_send_loan_notification
  AFTER INSERT ON public.loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION public.trigger_loan_notification();

REVOKE EXECUTE ON FUNCTION public.trigger_loan_notification() FROM PUBLIC, anon, authenticated;

COMMENT ON FUNCTION public.trigger_loan_notification() IS 'Sends email notification when a new loan application is created (requires pg_net extension)';

-- ============================================
-- DONE! Database setup complete
-- ============================================

SELECT 'Database setup complete! Tables created: ' || count(*)::text 
FROM information_schema.tables 
WHERE table_schema = 'public';
