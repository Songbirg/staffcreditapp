# 📧 Simple Email Setup (No Webhooks Needed!)

Get email notifications at `ericmnisi856@gmail.com` when users submit loan applications.

## Setup (2 Steps Only!)

### Step 1: Get Resend API Key

1. Go to https://resend.com and sign up (free)
2. Click **API Keys** → **Create API Key**
3. Name it "Staff Credit" and copy the key (starts with `re_`)

### Step 2: Deploy Edge Function

Open terminal in your project folder:

```bash
# Link to Supabase (only needed first time)
supabase link --project-ref nnmmccdlvifrptxdvzwu

# Set your Resend API key
supabase secrets set RESEND_API_KEY=re_your_key_here

# Deploy the function
supabase functions deploy send-loan-notification
```

### Step 3: Fix Email Domain (Optional but Recommended)

If emails aren't sending, it's likely because `staffcredit.co.za` isn't verified in Resend.

**Quick Fix:** Use Resend's test domain

1. Open: `supabase\functions\send-loan-notification\index.ts`
2. Find line ~140 that says:
   ```typescript
   from: "Staff Credit <noreply@staffcredit.co.za>",
   ```
3. Change it to:
   ```typescript
   from: "Staff Credit <onboarding@resend.dev>",
   ```
4. Save and redeploy:
   ```bash
   supabase functions deploy send-loan-notification
   ```

---

## That's It! 🎉

Now when anyone submits a loan application:
1. ✅ Application saves to database
2. ✅ Frontend calls the edge function
3. ✅ Edge function sends email to `ericmnisi856@gmail.com`
4. ✅ You get a beautiful HTML email with all details!

---

## Test It

1. Submit a loan application through your app
2. Check `ericmnisi856@gmail.com` (also check spam folder)
3. You should see a detailed email with applicant info!

---

## Troubleshooting

### Not receiving emails?

**Check the function logs:**
```bash
supabase functions logs send-loan-notification
```

**Common issues:**

1. **"Invalid API key"** → Wrong Resend key
   ```bash
   supabase secrets set RESEND_API_KEY=re_correct_key_here
   ```

2. **"Domain not verified"** → Use test domain (see Step 3 above)

3. **"Function not deployed"** → Deploy again
   ```bash
   supabase functions deploy send-loan-notification
   ```

4. **Check browser console** → Look for fetch errors

---

## What Changed?

I modified these files to call the email function after successful submission:
- ✅ `src/routes/apply.tsx` (both submit functions)
- ✅ `src/routes/_authenticated/dashboard.tsx` (quick apply)

The email is sent **after** the loan is saved, so if the email fails, the loan application still succeeds!

---

## Email Contents

Each notification includes:
- 👤 Full applicant details
- 💰 Loan amount and repayment info
- 🏦 Banking details
- 💵 Income information
- 📍 Contact & address
- 📎 Note about documents in admin dashboard

---

## Want to Change the Recipient?

Edit `supabase/functions/send-loan-notification/index.ts` line 6:

```typescript
const NOTIFICATION_EMAIL = "ericmnisi856@gmail.com";
```

Change to any email you want, then redeploy.

---

**Questions?** Check the function logs or test with the test script!
