# WhatsApp Notification Function

This Supabase Edge Function sends WhatsApp messages to admin when a new loan application is submitted.

## Prerequisites

1. **WhatsApp Business Account** - You need a Meta (Facebook) developer account with a WhatsApp Business App
2. **WhatsApp Business Phone Number** - Linked to your business account

## Setup Steps

### 1. Create a WhatsApp Business App

1. Go to https://developers.facebook.com/apps/
2. Create a new app → Choose "Business" type
3. Add WhatsApp product to your app
4. Configure WhatsApp → Getting Started → Follow the setup wizard

### 2. Get Your Credentials

In your WhatsApp app dashboard, you'll need:
- **Access Token** (from WhatsApp → API Settings)
- **Phone Number ID** (from WhatsApp → Phone Numbers)

### 3. Deploy the Edge Function

```bash
# Link your project
supabase link --project-ref YOUR_PROJECT_REF

# Set environment variables
supabase secrets set WHATSAPP_ACCESS_TOKEN=your_access_token_here
supabase secrets set WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id_here

# Deploy the function
supabase functions deploy send-whatsapp-notification
```

### 4. Configure Database Trigger

Create a trigger that calls this function when a new loan application is inserted:

```sql
-- Enable pg_net extension (if not already enabled)
CREATE EXTENSION IF NOT EXISTS pg_net;

-- Set Supabase credentials as secrets
ALTER DATABASE postgres SET app.settings.supabase_url = 'https://nnmmccdlvifrptxdvzwu.supabase.co';
ALTER DATABASE postgres SET app.settings.supabase_service_role_key = 'your_service_role_key';

-- Create the trigger function
CREATE OR REPLACE FUNCTION trigger_send_whatsapp_notification()
RETURNS TRIGGER AS $$
DECLARE
  response_status INTEGER;
BEGIN
  -- Call the edge function via HTTP POST
  SELECT status INTO response_status
  FROM net.http_post(
    'https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-whatsapp-notification',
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
DROP TRIGGER IF EXISTS trg_send_whatsapp_notification ON loan_applications;
CREATE TRIGGER trg_send_whatsapp_notification
  AFTER INSERT ON loan_applications
  FOR EACH ROW
  EXECUTE FUNCTION trigger_send_whatsapp_notification();
```

### 5. Test

Insert a test loan application and check your WhatsApp for the notification.

## Message Content

The WhatsApp message includes:
- Client name
- Loan amount
- Term (days)
- Total repayment amount
- Repayment date

## Troubleshooting

- **No message received**: Check WhatsApp Business Account status and phone number is verified
- **API errors**: Verify your access token is valid and hasn't expired
- **Trigger not firing**: Check Supabase function logs and database trigger exists

## Cost

WhatsApp Business API is free for the first 1,000 messages per month. After that, Meta charges per conversation.
