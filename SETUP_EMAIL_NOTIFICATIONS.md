# Setup Email Notifications for Loan Applications

Follow these steps to receive email notifications at `ericmnisi856@gmail.com` when users submit loan applications.

## Prerequisites

- Supabase CLI installed: `npm install -g supabase`
- Resend account (free tier works fine)

---

## Step 1: Get a Resend API Key

1. Go to [Resend.com](https://resend.com) and sign up for free
2. In the dashboard, click **API Keys**
3. Click **Create API Key**
4. Give it a name like "Staff Credit Notifications"
5. Copy the API key (starts with `re_`)

---

## Step 2: Deploy the Edge Function

Open your terminal in the project folder and run:

```bash
# Link to your Supabase project
supabase link --project-ref nnmmccdlvifrptxdvzwu

# Set the Resend API key as a secret
supabase secrets set RESEND_API_KEY=re_your_api_key_here

# Deploy the edge function
supabase functions deploy send-loan-notification
```

---

## Step 3: Set Up Database Webhook

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu

2. Click **Database** → **Webhooks** in the left sidebar

3. Click **Create a new hook** or **Enable Webhooks**

4. Configure the webhook:
   - **Name**: `loan-application-notifications`
   - **Table**: `loan_applications`
   - **Events**: Check only **Insert**
   - **Type**: `HTTP Request`
   - **Method**: `POST`
   - **URL**: `https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-loan-notification`
   - **HTTP Headers**:
     - Key: `Authorization`
     - Value: `Bearer YOUR_SUPABASE_ANON_KEY` (get from .env file)
   - **HTTP Params**: Leave empty

5. Click **Create webhook**

---

## Step 4: Test It!

1. Submit a loan application through your app
2. Check `ericmnisi856@gmail.com` inbox (also check spam/junk folder)
3. You should receive a beautifully formatted email with all the applicant details!

---

## Troubleshooting

### Email not received?

**Check the edge function logs:**
```bash
supabase functions logs send-loan-notification
```

**Or in the Dashboard:**
1. Go to Edge Functions → send-loan-notification
2. Click on Logs tab
3. Look for any errors

### Common Issues:

1. **"Invalid API key"** - Your Resend API key is wrong or not set
   - Solution: Run `supabase secrets set RESEND_API_KEY=your_key` again

2. **"Domain not verified"** - Resend needs you to verify staffcredit.co.za
   - Solution: Either verify the domain in Resend, or change the `from` email in `index.ts` to use `onboarding@resend.dev` for testing

3. **"Webhook not firing"** - The webhook isn't configured correctly
   - Solution: Check webhook status in Database → Webhooks
   - Make sure the URL is correct
   - Check that Authorization header is set

4. **"Function not found"** - Edge function not deployed
   - Solution: Run `supabase functions deploy send-loan-notification` again

---

## Alternative: Using Your Own SMTP

If you prefer to use your own email server instead of Resend, you can modify the edge function to use nodemailer or any SMTP service.

---

## What the Email Contains

The notification email includes:
- ✅ Applicant full details (name, email, ID, employment)
- ✅ Loan details (amount, interest, fees, repayment date)
- ✅ Banking information
- ✅ Income details
- ✅ Contact information
- ✅ Note about documents being in admin dashboard

---

## Need Help?

Check the edge function README:
- File: `supabase/functions/send-loan-notification/README.md`
- Or ask for assistance!
