# 📧 START HERE - Email Notifications Setup

## What You Need

✅ Resend API Key: `re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH`
✅ Email: `ericmnisi856@gmail.com`
✅ Code is ready (I already updated it!)

---

## Quick Setup

### Option A: Supabase Dashboard (Easiest)

1. **Go to Edge Functions**
   - Open: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/functions
   - Click **Create a new function** or **Deploy new function**

2. **Create Function**
   - Name: `send-loan-notification`
   - Click **Create**

3. **Add the Code**
   - Copy ALL content from: `supabase\functions\send-loan-notification\index.ts`
   - Paste into the code editor
   - Click **Deploy** or **Save**

4. **Add Secrets** (Important!)
   - In the function page, find **Secrets** or **Environment Variables**
   - Add these:
     - `RESEND_API_KEY` = `re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH`
     - `SUPABASE_URL` = `https://nnmmccdlvifrptxdvzwu.supabase.co`
     - `SUPABASE_SERVICE_ROLE_KEY` = (Get from: Project Settings → API → service_role key)

5. **Done!** Test it below ⬇️

---

### Option B: Using CLI

If you prefer command line:

```bash
# Login to Supabase
supabase login

# Link project
supabase link --project-ref nnmmccdlvifrptxdvzwu

# Set secret
supabase secrets set RESEND_API_KEY=re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH

# Deploy
supabase functions deploy send-loan-notification
```

If you get permission errors, use the dashboard method (Option A).

---

## Test It! 🧪

### Test 1: Simple Test via Browser

1. Open your app: http://localhost:8080
2. Press F12 (open Developer Tools)
3. Go to **Console** tab
4. Paste this code and press Enter:

```javascript
fetch('https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-loan-notification', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ubW1jY2RsdmlmcnB0eGR2end1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkxMTE2MTYsImV4cCI6MjEwNDY4NzYxNn0.-lq2Uknuu3ycSPBe-Mqp9-Qgb0KpvKV-u0mzsigGJOs'
  },
  body: JSON.stringify({
    record: {
      id: 'test-123',
      user_id: 'any-user-id-from-your-db',
      principal: 500,
      interest: 125,
      initiation_fee: 50,
      service_fee: 25,
      total_repayment: 700,
      term_days: 30,
      repayment_date: '2026-09-30',
      status: 'pending',
      created_at: new Date().toISOString()
    }
  })
})
.then(res => res.json())
.then(data => console.log('✅ Success!', data))
.catch(err => console.error('❌ Error:', err));
```

5. Check `ericmnisi856@gmail.com` (and spam folder!)

### Test 2: Real Application

1. Submit a real loan application through your app
2. Check your email
3. Done! 🎉

---

## What Changed in Your Code

I modified 3 files to automatically send emails:

1. ✅ `src/routes/apply.tsx` - Sends email after new user submits
2. ✅ `src/routes/apply.tsx` - Sends email after returning user submits
3. ✅ `src/routes/_authenticated/dashboard.tsx` - Sends email from dashboard quick apply

All three now call the edge function after saving the loan.

---

## Troubleshooting

### "Function not found"
- Function isn't deployed → Follow Option A or B above

### "Invalid API key" error
- Resend key not set → Add it in function secrets (step 4 of Option A)

### No email received
1. Check spam folder
2. Check function logs: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/functions/send-loan-notification/logs
3. Verify API key in Resend: https://resend.com/api-keys

### Email from wrong domain
- Already fixed! Using `onboarding@resend.dev` (test domain)
- Works without verifying your domain

---

## Email Contents

Each notification includes:
- 👤 Full applicant name, email, ID
- 💰 Loan amount, fees, repayment
- 🏦 Banking details
- 💵 Salary information
- 📍 Address and contact
- 📎 Document note

Beautiful HTML format!

---

## Next Steps

1. ✅ Deploy function (Option A recommended)
2. ✅ Add secrets (especially RESEND_API_KEY)
3. ✅ Test using browser console
4. ✅ Submit real application
5. ✅ Check email!

---

**Need Help?**
- Check `DEPLOY_EMAIL_FUNCTION.md` for detailed steps
- Check `EMAIL_NOTIFICATIONS_README.md` for complete guide
- Look at function logs in Supabase dashboard

**Let's get those emails working!** 🚀📧
