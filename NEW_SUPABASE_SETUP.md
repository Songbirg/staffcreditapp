# Setting Up Your New Supabase Database

✅ **Your `.env` file has been updated with the new Supabase credentials!**

Now you need to set up the database schema in your new Supabase project.

## 🗄️ Database Setup

### Option 1: Using Supabase CLI (Recommended)

1. **Link your new project:**
   ```bash
   supabase link --project-ref nnmmccdlvifrptxdvzwu
   ```

2. **Push all migrations:**
   ```bash
   supabase db push
   ```

   This will run all the migration files in `supabase/migrations/` and set up:
   - All database tables (profiles, loan_applications, documents, etc.)
   - Row Level Security (RLS) policies
   - Database functions and triggers
   - Storage buckets

### Option 2: Manual Setup via Dashboard

If you prefer to use the Supabase Dashboard:

1. Go to https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu
2. Navigate to **SQL Editor**
3. Run each migration file in order:

   **Run these files in order:**
   - `supabase/migrations/20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql`
   - `supabase/migrations/20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql`
   - `supabase/migrations/20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql`
   - `supabase/migrations/20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql`
   - `supabase/migrations/20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql`
   - `supabase/migrations/20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql`
   - `supabase/migrations/20260911000000_add_loan_notification_trigger.sql` (for email notifications)

4. After running migrations, verify the tables exist:
   - Go to **Table Editor**
   - You should see: `profiles`, `loan_applications`, `documents`, `user_roles`, `admin_actions`

## 🔐 Storage Setup

Your app uses Supabase Storage for document uploads. Set up the storage bucket:

1. Go to **Storage** in your Supabase Dashboard
2. Create a new bucket called **`loan-documents`**
3. Set it to **Private** (not public)
4. RLS policies will be automatically applied by the migrations

## 🔑 Admin User Setup

The admin user is configured to be automatically created:

**Admin Credentials:**
- **Email**: `ericmnisi856@gmail.com`
- **Password**: `banele@12345654321`

**To create the admin user, see:** [CREATE_ADMIN_USER.md](./CREATE_ADMIN_USER.md)

The system automatically assigns admin role to this email address when the account is created.

## 📧 Email Notifications Setup

Your email notification function is ready to deploy. Follow these steps:

1. **Deploy the edge function:**
   ```bash
   supabase functions deploy send-loan-notification
   ```

2. **Set up Resend API key:**
   ```bash
   supabase secrets set RESEND_API_KEY=your_resend_api_key
   ```

3. **Set up webhook or trigger:**
   - See [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md) for detailed instructions

## ✅ Verification Checklist

After setup, verify everything works:

- [ ] Dev server is running (http://localhost:8080)
- [ ] Tables exist in Supabase Dashboard → Table Editor
- [ ] Storage bucket `loan-documents` exists
- [ ] You can register a new user at `/apply`
- [ ] User profile is created automatically after registration
- [ ] You can see the user in Authentication → Users
- [ ] Admin email has the `admin` role in `user_roles` table

## 🧪 Test the Application

1. **Test Registration:**
   - Go to http://localhost:8080/apply
   - Fill out Step 1 with email and password
   - Verify account is created in Supabase → Authentication

2. **Test Loan Application:**
   - Complete all 4 steps of the application form
   - Upload test documents
   - Submit the application
   - Check that the loan appears in `loan_applications` table

3. **Test Admin Dashboard:**
   - Sign in with your admin email
   - Go to http://localhost:8080/admin
   - Verify you can see and manage loan applications

## 🆘 Troubleshooting

### "Missing Supabase environment variable(s)" Error
- Make sure you restarted the dev server after updating `.env`
- Check that `.env` has all the required variables

### Tables Not Created
- Run migrations in order using SQL Editor
- Check for errors in the SQL output
- Verify you're connected to the correct project

### Storage Upload Fails
- Verify `loan-documents` bucket exists
- Check bucket is set to Private
- Verify RLS policies are in place

### Can't Access Admin Dashboard
- Verify your user has `admin` role in `user_roles` table
- Update the `handle_new_user()` function with your email

## 📚 Resources

- **Supabase Dashboard**: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu
- **Supabase Docs**: https://supabase.com/docs
- **Email Setup Guide**: [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md)
- **Email Checklist**: [EMAIL_SETUP_CHECKLIST.md](./EMAIL_SETUP_CHECKLIST.md)

---

**Your new Supabase project is now configured! 🎉**

The dev server is restarting with the new credentials. Once it's ready, you can test the application.
