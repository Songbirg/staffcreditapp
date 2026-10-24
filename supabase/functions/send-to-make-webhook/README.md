# Make.com Webhook Integration

This Supabase Edge Function sends loan application data to your Make.com webhook when a new application is submitted.

## Setup Instructions

### 1. Create Your Make Scenario

1. Go to https://www.make.com and create a new scenario
2. Add a **Webhook** module (this will receive data from Supabase)
3. Configure the webhook URL with any path you want (e.g., `/loan-applications`)
4. Copy the generated webhook URL - you'll need it for the next step

### 2. Set Up Supabase Edge Function

```bash
# Link your project
supabase link --project-ref nnmmccdlvifrptxdvzwu

# Set your Make webhook URL as a secret
supabase secrets set MAKE_WEBHOOK_URL=your_make_webhook_url_here

# Set Supabase credentials
supabase secrets set SUPABASE_URL=https://nnmmccdlvifrptxdvzwu.supabase.co
supabase secrets set SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Deploy the function
supabase functions deploy send-to-make-webhook
```

### 3. Configure Database Trigger

Create a trigger that calls this function when a new loan application is inserted:

```sql
-- Enable pg_net extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Set Supabase credentials as database settings
ALTER DATABASE postgres SET app.settings.supabase_url = 'https://nnmmccdlvifrptxdvzwu.supabase.co';
ALTER DATABASE postgres SET app.settings.supabase_service_role_key = 'your_service_role_key';

-- Create the trigger function
CREATE OR REPLACE FUNCTION trigger_send_to_make_webhook()
RETURNS TRIGGER AS $$
DECLARE
  response_status INTEGER;
BEGIN
  -- Call the edge function via HTTP POST
  SELECT status INTO response_status
  FROM net.http_post(
    'https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-to-make-webhook',
    jsonb_build_object('record', NEW),
    jsonb_build_object(
      'Content-Type', 'application/json',
      'Authorization', current_setting('app.settings.supabase_service_role_key')
    ),
    10000
  );
  
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create the trigger
DROP TRIGGER IF EXISTS trg_send_to_make_webhook ON loan_applications;
CREATE TRIGGER trg_send_to_make_webhook
  AFTER INSERT ON loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION trigger_send_to_make_webhook();
```

### 4. Test

1. Submit a test loan application
2. Check your Make scenario logs to see the incoming data
3. The payload will include:
   - `event_type`: "insert"
   - `table`: "loan_applications"
   - `data`: The full loan application record
   - `timestamp`: When it was created

## Make Webhook Payload

When a new application is submitted, your Make webhook will receive:

```json
{
  "event_type": "insert",
  "table": "loan_applications",
  "data": {
    "id": "uuid",
    "user_id": "uuid",
    "principal": 500,
    "term_days": 30,
    "initiation_fee": 150,
    "service_fee": 50,
    "interest": 125,
    "total_repayment": 825,
    "repayment_date": "2026-09-30",
    "status": "pending",
    "created_at": "2026-09-14T..."
  },
  "timestamp": "2026-09-14T..."
}
```

You can now use this data in your Make scenario to:
- Send WhatsApp notifications
- Send email notifications
- Create Google Sheets entries
- Send to Slack/Discord
- And much more!

## Troubleshooting

- **Webhook not firing**: Check Supabase function logs: `supabase functions logs send-to-make-webhook`
- **Trigger not working**: Verify trigger exists: `SELECT * FROM pg_trigger WHERE tgname = 'trg_send_to_make_webhook';`
- **Connection errors**: Ensure `pg_net` is enabled and your webhook URL is correct

## Cost

This uses Supabase's `pg_net` extension for HTTP calls. Make.com has a free tier with limited monthly operations.
