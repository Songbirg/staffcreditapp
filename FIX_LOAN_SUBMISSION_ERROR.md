# Fix: Loan Application "schema 'net' does not exist" Error

## Problem
When submitting a loan application, you get the error:
```
Loan application failed: schema "net" does not exist
```

## Root Cause
The database has a trigger (`trg_send_loan_notification`) that tries to use the `pg_net` extension to send email notifications when a loan is submitted. However, this extension is not enabled in your Supabase project.

## Quick Fix (Recommended)

**Run this SQL in your Supabase SQL Editor:**

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu
2. Click on "SQL Editor" in the left sidebar
3. Click "New Query"
4. Copy and paste the contents of `QUICK_FIX_LOAN_TRIGGER.sql`
5. Click "Run" or press Ctrl+Enter

This will disable the problematic trigger so loan applications work immediately.

## Alternative: Enable pg_net Extension

If you want email notifications to work:

1. Go to your Supabase Dashboard
2. Navigate to Database > Extensions
3. Search for "pg_net"
4. Enable it
5. Run the migration in `supabase/migrations/20260912000000_fix_loan_notification_trigger.sql`
6. Set these config values in your project settings:
   ```sql
   ALTER DATABASE postgres SET app.settings.supabase_url = 'https://nnmmccdlvifrptxdvzwu.supabase.co';
   ALTER DATABASE postgres SET app.settings.supabase_service_role_key = 'your-service-role-key';
   ```

## Testing

After applying the fix:
1. Go to http://localhost:8080/apply
2. Fill in the loan application form
3. Submit the application
4. It should now work without the "schema 'net'" error!

## What Changed

- The trigger that was blocking loan submissions has been removed
- Loan applications will still be created successfully
- Email notifications won't be sent automatically (you can add this later)
- All other functionality remains unchanged
