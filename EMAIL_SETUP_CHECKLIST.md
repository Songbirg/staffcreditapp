# Email Notifications Setup Checklist

Use this checklist to set up loan application email notifications to `ericmnisi856@gmail.com`

## ✅ Setup Checklist

### 1. Prerequisites
- [ ] Supabase CLI installed (`npm install -g supabase`)
- [ ] Project linked (`supabase link --project-ref YOUR_PROJECT_REF`)
- [ ] Resend account created at [resend.com](https://resend.com)

### 2. Get Resend API Key
- [ ] Sign up at [Resend.com](https://resend.com)
- [ ] Verify domain `staffcredit.co.za` (or use testing email)
- [ ] Create API key from dashboard
- [ ] Copy API key for next step

### 3. Deploy Edge Function
- [ ] Set Resend API key: `supabase secrets set RESEND_API_KEY=your_key_here`
- [ ] Deploy function: `supabase functions deploy send-loan-notification`
- [ ] Verify deployment successful

### 4. Choose Setup Method

#### Option A: Database Webhook (Easier - Recommended)
- [ ] Go to Supabase Dashboard → Database → Webhooks
- [ ] Click "Create a new hook"
- [ ] Set name: `loan-application-notification`
- [ ] Set table: `loan_applications`
- [ ] Check event: `INSERT` only
- [ ] Set URL: `https://YOUR_PROJECT_REF.supabase.co/functions/v1/send-loan-notification`
- [ ] Add header: `Authorization` = `Bearer YOUR_SERVICE_ROLE_KEY`
- [ ] Click "Create webhook"
- [ ] ✅ **Setup complete!**

#### Option B: Database Trigger (Advanced)
- [ ] Enable pg_net: Run `CREATE EXTENSION IF NOT EXISTS pg_net;` in SQL Editor
- [ ] Configure database settings (see SETUP_EMAIL_NOTIFICATIONS.md)
- [ ] Run migration: `supabase db push`
- [ ] ✅ **Setup complete!**

### 5. Testing
- [ ] Submit a test loan application from `/apply`
- [ ] Check `ericmnisi856@gmail.com` inbox
- [ ] Verify email contains all required information
- [ ] Check function logs: `supabase functions logs send-loan-notification`

### 6. Troubleshooting (If emails not arriving)
- [ ] Check function logs for errors
- [ ] Verify webhook is active (Option A)
- [ ] Verify trigger exists (Option B)
- [ ] Confirm Resend API key is correct
- [ ] Check spam/junk folder
- [ ] Verify domain is properly set up in Resend

---

## 🎯 What You'll Get

Once set up, every loan application will automatically send a professional email to `ericmnisi856@gmail.com` with:

- ✅ Applicant personal details
- ✅ Loan amount and repayment details
- ✅ Banking information
- ✅ Income and employment details
- ✅ Contact information
- ✅ Note about uploaded documents

---

## 📚 Documentation

- **Full Setup Guide**: [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md)
- **Function README**: [supabase/functions/send-loan-notification/README.md](./supabase/functions/send-loan-notification/README.md)
- **Supabase Edge Functions**: https://supabase.com/docs/guides/functions
- **Resend Docs**: https://resend.com/docs

---

## 🆘 Need Help?

If you're stuck:
1. Read the detailed guide: [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md)
2. Check function logs: `supabase functions logs send-loan-notification --tail`
3. Test function locally: `supabase functions serve send-loan-notification`
4. Review Supabase webhook logs (if using Option A)

---

**Estimated Setup Time**: 10-15 minutes

Good luck! 🚀
