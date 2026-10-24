# 📧 Email Notifications - Quick Start

Get email notifications at `ericmnisi856@gmail.com` when users submit loan applications.

## Quick Setup (3 Steps)

### 1️⃣ Get Resend API Key

```bash
# Go to https://resend.com and sign up
# Create an API key and copy it (starts with re_)
```

### 2️⃣ Deploy Edge Function

```bash
# In your project terminal:
supabase link --project-ref nnmmccdlvifrptxdvzwu
supabase secrets set RESEND_API_KEY=re_your_key_here
supabase functions deploy send-loan-notification
```

### 3️⃣ Create Database Webhook

Go to: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/database/webhooks

Click **Create a new hook** and fill in:

```
Name: loan-application-notifications
Table: loan_applications
Events: ✓ Insert only
Type: HTTP Request
Method: POST
URL: https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-loan-notification

HTTP Headers:
  Authorization: Bearer YOUR_ANON_KEY_FROM_ENV_FILE
```

Click **Confirm** and you're done!

---

## Test It

1. Submit a loan application
2. Check `ericmnisi856@gmail.com`
3. Email received! 🎉

---

## Didn't Work?

### Check Logs

```bash
supabase functions logs send-loan-notification
```

### Common Fixes

**"Invalid API key"**
```bash
supabase secrets set RESEND_API_KEY=re_your_correct_key
```

**"Domain not verified"** - In `supabase/functions/send-loan-notification/index.ts`, change line 140:

```typescript
// FROM:
from: "Staff Credit <noreply@staffcredit.co.za>",

// TO (for testing):
from: "Staff Credit <onboarding@resend.dev>",
```

Then redeploy:
```bash
supabase functions deploy send-loan-notification
```

---

## Full Documentation

See `SETUP_EMAIL_NOTIFICATIONS.md` for detailed steps and troubleshooting.

---

## What's in the Email?

✅ Applicant name, email, ID, employment  
✅ Loan amount, fees, repayment date  
✅ Banking details  
✅ Income information  
✅ Address and contact info  
✅ Beautiful HTML formatting  

---

**Need help?** Check the edge function logs or the full setup guide!
