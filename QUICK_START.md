# Quick Start Guide

## 🚨 LOGIN NOT WORKING? READ THIS FIRST!

**If the admin login (ericmnisi856@gmail.com) doesn't work:**

👉 **Your database is empty and needs to be set up first!**

**Quick Fix:** Read [FIX_LOGIN_NOW.md](./FIX_LOGIN_NOW.md) for step-by-step instructions.

**Summary:**
1. Your Supabase database needs tables (run migrations)
2. Admin user needs to be created
3. Takes 5-10 minutes total

---

## ✅ What's Already Done

- ✅ Supabase credentials updated in `.env`
- ✅ Dev server running on http://localhost:8080
- ✅ Email notifications configured to send to `ericmnisi856@gmail.com`
- ✅ Admin user email configured: `ericmnisi856@gmail.com`

## 🚀 Next Steps (In Order)

### 1. Set Up Database (Required - 5 minutes)

Your new Supabase project needs the database schema:

```bash
supabase link --project-ref nnmmccdlvifrptxdvzwu
supabase db push
```

**Detailed guide:** [NEW_SUPABASE_SETUP.md](./NEW_SUPABASE_SETUP.md)

### 2. Create Admin User (Required - 2 minutes)

Create your admin account to access the admin dashboard:

**Option A - Via Application:**
1. Go to http://localhost:8080/apply
2. Register with:
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`

**Option B - Via Supabase Dashboard:**
Follow instructions in [CREATE_ADMIN_USER.md](./CREATE_ADMIN_USER.md)

### 3. Set Up Email Notifications (Optional - 10 minutes)

Get email alerts for every loan application:

**Quick steps:**
1. Sign up at [Resend.com](https://resend.com) (free)
2. Get API key
3. Deploy edge function:
   ```bash
   supabase secrets set RESEND_API_KEY=your_key
   supabase functions deploy send-loan-notification
   ```
4. Set up webhook in Supabase Dashboard

**Detailed guide:** [EMAIL_SETUP_CHECKLIST.md](./EMAIL_SETUP_CHECKLIST.md)

## 🎯 Key Information

### Admin Access
- **Email**: ericmnisi856@gmail.com
- **Password**: banele@12345654321
- **Dashboard**: http://localhost:8080/admin

### Email Notifications
- **Notification Email**: ericmnisi856@gmail.com
- All loan applications will be sent here

### Application URLs
- **Home**: http://localhost:8080
- **Apply**: http://localhost:8080/apply
- **Dashboard**: http://localhost:8080/dashboard
- **Admin**: http://localhost:8080/admin

### Supabase Project
- **Project ID**: nnmmccdlvifrptxdvzwu
- **URL**: https://nnmmccdlvifrptxdvzwu.supabase.co
- **Dashboard**: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu

## 📋 Complete Setup Checklist

- [ ] Database migrations applied (`supabase db push`)
- [ ] Admin user created (ericmnisi856@gmail.com)
- [ ] Can log in at http://localhost:8080
- [ ] Can access admin dashboard at http://localhost:8080/admin
- [ ] Test loan application submitted
- [ ] Email notifications deployed (optional)
- [ ] Receiving email notifications (optional)

## 🧪 Test the Application

1. **Register a test user:**
   - Go to http://localhost:8080/apply
   - Complete the 4-step application form
   - Upload test documents (any PDF/image files)
   - Submit

2. **Check admin dashboard:**
   - Log in as admin (ericmnisi856@gmail.com)
   - Go to http://localhost:8080/admin
   - See the application you just submitted
   - Try approving/declining it

3. **Test email notifications:**
   - Submit another application
   - Check ericmnisi856@gmail.com inbox
   - Should receive detailed email with all application info

## 📚 Documentation Index

| Document | Purpose |
|----------|---------|
| [NEW_SUPABASE_SETUP.md](./NEW_SUPABASE_SETUP.md) | Complete database setup guide |
| [CREATE_ADMIN_USER.md](./CREATE_ADMIN_USER.md) | Admin user creation instructions |
| [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md) | Email notifications full guide |
| [EMAIL_SETUP_CHECKLIST.md](./EMAIL_SETUP_CHECKLIST.md) | Email setup quick checklist |
| [README.md](./README.md) | Project overview |

## 🆘 Troubleshooting

### Server won't start
```bash
# Stop any running process
npm run dev
```

### Database errors
- Make sure migrations are applied: `supabase db push`
- Check Supabase dashboard for errors

### Can't access admin dashboard
- Verify admin user exists in Supabase → Authentication
- Check user has 'admin' role in `user_roles` table
- Log out and log back in

### Email notifications not working
- Check edge function is deployed
- Verify Resend API key is set
- Confirm webhook is active
- Check spam folder

## 🎉 You're Ready!

Once you complete steps 1 & 2, your application will be fully functional:
- Users can register and apply for loans
- Admin can review and manage applications
- All data is stored in your Supabase database

Email notifications are optional but recommended for production use.

---

**Current Status:** Dev server running ✅  
**Next Action:** Run database migrations (Step 1 above)
