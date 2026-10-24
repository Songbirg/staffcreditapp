# Loan Application Email Notification Function

This Supabase Edge Function sends email notifications to `applications@staffcredit.co.za` whenever a new loan application is submitted.

## Setup Instructions

### 1. Install Supabase CLI

If you haven't already, install the Supabase CLI:

```bash
npm install -g supabase
```

### 2. Link Your Project

```bash
supabase link --project-ref YOUR_PROJECT_REF
```

### 3. Set Up Environment Variables

You need to set up the following secrets for the edge function:

```bash
supabase secrets set RESEND_API_KEY=your_resend_api_key_here
```

### 4. Get Resend API Key

1. Sign up for a free account at [Resend](https://resend.com)
2. Verify your domain `staffcredit.co.za` or use their testing domain
3. Create an API key from the dashboard
4. Use the API key in the command above

### 5. Deploy the Edge Function

```bash
supabase functions deploy send-loan-notification
```

### 6. Run the Migration

Apply the database trigger migration:

```bash
supabase db push
```

Or if using the Supabase dashboard, run the SQL from the migration file manually.

### 7. Enable pg_net Extension (if not already enabled)

The trigger uses `pg_net` to call the edge function. Enable it in your Supabase project:

```sql
CREATE EXTENSION IF NOT EXISTS pg_net;
```

### 8. Configure Settings

Add these settings to your Supabase project (via SQL editor):

```sql
-- Set your Supabase URL
ALTER DATABASE postgres SET app.settings.supabase_url = 'https://YOUR_PROJECT_REF.supabase.co';

-- Set your service role key (this is sensitive!)
ALTER DATABASE postgres SET app.settings.supabase_service_role_key = 'your_service_role_key_here';
```

## Email Content

The notification email includes:

- **Applicant Details**: Name, email, ID number, employment, employer
- **Loan Details**: Principal, interest, fees, total repayment, term, repayment date
- **Banking Details**: Bank name, account number, account type
- **Income Details**: Gross/net salary, next pay date
- **Contact Information**: Full address and employer contact
- **Notification**: Supporting documents available in admin dashboard

## Testing

To test the function locally:

```bash
supabase functions serve send-loan-notification
```

Then send a test request:

```bash
curl -i --location --request POST 'http://localhost:54321/functions/v1/send-loan-notification' \
  --header 'Authorization: Bearer YOUR_ANON_KEY' \
  --header 'Content-Type: application/json' \
  --data '{"record": {"id": "test-id", "user_id": "test-user-id", "principal": 500, ...}}'
```

## Alternative: Using Database Webhooks

If you prefer not to use `pg_net`, you can also set up a Database Webhook in the Supabase Dashboard:

1. Go to Database → Webhooks
2. Create a new webhook
3. Set the table to `loan_applications`
4. Set the event to `INSERT`
5. Set the URL to your edge function URL
6. Add the `Authorization` header with your service role key

## Troubleshooting

- **Emails not sending**: Check the Supabase function logs: `supabase functions logs send-loan-notification`
- **Trigger not firing**: Verify the trigger exists: `SELECT * FROM pg_trigger WHERE tgname = 'trg_send_loan_notification';`
- **pg_net errors**: Ensure the extension is enabled and you have the correct permissions

## Email Service Alternatives

If you prefer a different email service, you can modify the edge function to use:

- **SendGrid**: https://sendgrid.com
- **Mailgun**: https://www.mailgun.com
- **Amazon SES**: https://aws.amazon.com/ses/
- **SMTP**: Use `nodemailer` or similar libraries
