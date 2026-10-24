# Create Admin User

Follow these steps to create the admin user in your new Supabase project.

## Admin User Details

- **Email**: `ericmnisi856@gmail.com`
- **Password**: `banele@12345654321`
- **Role**: Admin (full access to admin dashboard)

## Setup Steps

### Step 1: Run Database Migrations First

Before creating the admin user, make sure your database is set up:

```bash
supabase link --project-ref nnmmccdlvifrptxdvzwu
supabase db push
```

This will create all tables including `user_roles` which is needed for admin access.

### Step 2: Create the Admin User

You have two options:

#### Option A: Via Application (Easiest)

1. Go to http://localhost:8080/apply
2. In Step 1, use these credentials:
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`
3. Complete all steps and submit
4. The system will automatically:
   - Create the user account
   - Assign admin role (configured in database trigger)
   - Allow access to admin dashboard

#### Option B: Via Supabase Dashboard

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu
2. Navigate to **Authentication** → **Users**
3. Click **Add user** → **Create new user**
4. Enter:
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`
   - Confirm email: ✅ (check this)
5. Click **Create user**

6. Now assign admin role:
   - Go to **SQL Editor**
   - Run this query:
   ```sql
   -- Get the user ID first
   SELECT id, email FROM auth.users WHERE email = 'ericmnisi856@gmail.com';
   
   -- Then insert admin role (replace USER_ID with actual ID from above)
   INSERT INTO public.user_roles (user_id, role)
   VALUES ('USER_ID', 'admin')
   ON CONFLICT (user_id, role) DO NOTHING;
   ```

### Step 3: Verify Admin Access

1. Go to http://localhost:8080
2. Click **LOGIN**
3. Sign in with:
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`
4. After login, navigate to http://localhost:8080/admin
5. You should see the admin dashboard with:
   - All loan applications
   - Approve/Decline actions
   - User management
   - Analytics

## How Admin User Auto-Creation Works

The database migration includes a trigger function that automatically assigns the admin role to `ericmnisi856@gmail.com`:

```sql
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  INSERT INTO public.profiles (id, email) VALUES (NEW.id, NEW.email);
  IF lower(NEW.email) = 'ericmnisi856@gmail.com' THEN
    INSERT INTO public.user_roles (user_id, role) VALUES (NEW.id, 'admin')
      ON CONFLICT DO NOTHING;
  END IF;
  RETURN NEW;
END;
$$;
```

This means whenever a user with email `ericmnisi856@gmail.com` registers, they automatically get admin privileges.

## Email Notifications

All loan applications will now be sent to: **ericmnisi856@gmail.com**

Once you set up the email notification function (see [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md)), you'll receive:
- Email alerts for every new loan application
- Complete application details
- Links to review in admin dashboard

## Troubleshooting

### Can't Access Admin Dashboard

If you can't access `/admin` after logging in:

1. **Verify admin role exists:**
   ```sql
   SELECT u.email, ur.role 
   FROM auth.users u
   LEFT JOIN public.user_roles ur ON u.id = ur.user_id
   WHERE u.email = 'ericmnisi856@gmail.com';
   ```

2. **If no role found, add it manually:**
   ```sql
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin' FROM auth.users WHERE email = 'ericmnisi856@gmail.com'
   ON CONFLICT DO NOTHING;
   ```

3. **Log out and log back in** for the changes to take effect

### User Already Exists

If the email is already registered:
1. Reset password via Supabase Dashboard → Authentication → Users
2. Or use the "Forgot Password" feature on the login page

### Can't Receive Email Notifications

Make sure you:
1. Deploy the edge function: `supabase functions deploy send-loan-notification`
2. Set up Resend API key: `supabase secrets set RESEND_API_KEY=your_key`
3. Configure webhook or trigger (see [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md))
4. Check your spam/junk folder

## Security Notes

⚠️ **Important**:
- This password is now stored in this file. Consider changing it after first login.
- Use a strong, unique password for production.
- Enable 2FA if available.
- Never commit passwords to git (this file is for setup only).

## Next Steps

After creating the admin user:
1. ✅ Test login at http://localhost:8080
2. ✅ Access admin dashboard at http://localhost:8080/admin
3. ✅ Set up email notifications ([SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md))
4. ✅ Test the full application flow
5. 🔐 Consider changing the password for security

---

**Admin user email**: ericmnisi856@gmail.com  
**Notification email**: ericmnisi856@gmail.com
