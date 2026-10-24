# 📧 Email Notifications - Complete Guide

## What Was Done

Since your Supabase dashboard doesn't have webhooks available, I've implemented a **simpler solution** that works without them!

### How It Works Now

```
User submits loan → Loan saved to DB → Frontend calls edge function → Email sent ✉️
```

The email is sent **after** the loan is successfully saved, so even if the email fails, the loan application still goes through.

---

## Quick Setup (2 Steps)

### 1️⃣ Get Resend API Key

- Go to https://resend.com
- Sign up (free tier is fine)
- Create an API key
- Copy it (starts with `re_`)

### 2️⃣ Deploy the Edge Function

```bash
# Link your Supabase project (first time only)
supabase link --project-ref nnmmccdlvifrptxdvzwu

# Set your Resend API key
supabase secrets set RESEND_API_KEY=re_your_key_here

# Deploy
supabase functions deploy send-loan-notification
```

---

## ⚠️ Important: Email Domain Issue

The edge function uses `noreply@staffcredit.co.za` as the sender. This domain needs to be verified in Resend.

### Option 1: Verify Domain (Production)
1. Go to Resend Dashboard → Domains
2. Add `staffcredit.co.za`
3. Add the DNS records they provide
4. Wait for verification

### Option 2: Use Test Domain (Quick Testing)
1. Edit `supabase/functions/send-loan-notification/index.ts`
2. Line 140, change:
   ```typescript
   from: "Staff Credit <noreply@staffcredit.co.za>",
   ```
   to:
   ```typescript
   from: "Staff Credit <onboarding@resend.dev>",
   ```
3. Redeploy:
   ```bash
   supabase functions deploy send-loan-notification
   ```

---

## Testing

### Test Method 1: Submit a Real Application
1. Go to your app
2. Submit a loan application
3. Check `ericmnisi856@gmail.com`

### Test Method 2: Use Test Script
1. Edit `test-email-notification.js`
2. Replace `YOUR_ANON_KEY_HERE` with your key from `.env`
3. Run: `node test-email-notification.js`

---

## What Gets Emailed

Every submission sends a beautifully formatted HTML email with:

✅ **Applicant Details**
- Full name, email, ID number
- Employment status and employer

✅ **Loan Information**
- Principal amount
- Interest, fees
- Total repayment
- Repayment date

✅ **Banking Details**
- Bank name
- Account number
- Account type

✅ **Income Information**
- Gross & net salary
- Next pay date

✅ **Contact Information**
- Full address
- Employer contact

✅ **Documents Note**
- Reminder that documents are in admin dashboard

---

## Files Modified

I updated these files to send emails:

1. ✅ `src/routes/apply.tsx`
   - `submit()` function (new users)
   - `submitQuick()` function (returning users)

2. ✅ `src/routes/_authenticated/dashboard.tsx`
   - `quickApply()` function

All three now call the edge function after successful submission.

---

## Troubleshooting

### Emails Not Arriving?

**Check function logs:**
```bash
supabase functions logs send-loan-notification
```

**Common Issues:**

| Problem | Solution |
|---------|----------|
| Invalid API key | Run `supabase secrets set RESEND_API_KEY=correct_key` |
| Domain not verified | Use test domain `onboarding@resend.dev` (see above) |
| Function not deployed | Run `supabase functions deploy send-loan-notification` |
| Nothing in logs | Check browser console for fetch errors |

### Check Environment Variables

Make sure these are in your `.env`:
- `VITE_SUPABASE_URL` ✅
- `VITE_SUPABASE_ANON_KEY` ✅

(They're already there, verified!)

---

## Change Email Recipient

To send to a different email address:

1. Edit `supabase/functions/send-loan-notification/index.ts`
2. Line 6:
   ```typescript
   const NOTIFICATION_EMAIL = "ericmnisi856@gmail.com";
   ```
3. Change to your desired email
4. Redeploy:
   ```bash
   supabase functions deploy send-loan-notification
   ```

---

## Architecture

### Before (Broken)
```
Loan Insert → pg_net trigger → ❌ Error: schema 'net' does not exist
```

### After (Working)
```
Loan Insert → DB ✅
           ↓
Frontend → Edge Function → Resend → Email ✉️ ✅
```

---

## Next Steps

1. ✅ Get Resend API key
2. ✅ Deploy edge function
3. ✅ Fix domain issue (use test domain or verify real domain)
4. ✅ Test it!
5. ✅ Check email at `ericmnisi856@gmail.com`

---

**Need help?** 
- Check `SIMPLE_EMAIL_SETUP.md` for quick start
- Run function logs to debug issues
- Test with `test-email-notification.js`

Happy coding! 🚀
