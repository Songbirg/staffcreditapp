# Create Staffcreditadmin User

## Admin User Details
- **Username**: Staffcreditadmin
- **Email**: staffcreditadmin@staffcredit.com
- **Password**: Staffadmin@1
- **Role**: Admin

---

## Quick Setup (3 Steps)

### Step 1: Create the User in Supabase

1. Go to: https://supabase.com/dashboard/project/gpxdogiatewflgfzbdqh
2. Click: **Authentication** → **Users**
3. Click: **Add User** button
4. Fill in:
   - **Email**: `staffcreditadmin@staffcredit.com`
   - **Password**: `Staffadmin@1`
   - **Auto Confirm User**: ✅ **Check this box**
5. Click: **Create User**

### Step 2: Assign Admin Role

1. Go to: **SQL Editor** in Supabase Dashboard
2. Click: **New Query**
3. Copy and paste this SQL:

```sql
-- Add admin role to staffcreditadmin
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffcreditadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify it worked
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffcreditadmin@staffcredit.com';
```

4. Click: **Run** (or press `Ctrl+Enter`)

### Step 3: Test Login

1. Open: http://localhost:8080/auth (or your Netlify URL)
2. Enter:
   - Email: `staffcreditadmin@staffcredit.com`
   - Password: `Staffadmin@1`
3. Click: **Sign in**
4. Should redirect to dashboard ✅

---

## Verification

After creating, verify the user exists:

```sql
-- Check user and admin role
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  ur.role,
  u.created_at
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffcreditadmin@staffcredit.com';
```

Expected result:
- ✅ Email: staffcreditadmin@staffcredit.com
- ✅ Email Confirmed: (timestamp)
- ✅ Role: admin
- ✅ Created At: (timestamp)

---

## Login Details

**Local Development:**
- URL: http://localhost:8080/auth
- Email: `staffcreditadmin@staffcredit.com`
- Password: `Staffadmin@1`

**Production (after deployment):**
- URL: https://your-site.netlify.app/auth
- Email: `staffcreditadmin@staffcredit.com`
- Password: `Staffadmin@1`

---

## Troubleshooting

### "Invalid login credentials"
❌ User doesn't exist in Supabase yet

✅ **Fix**: Complete Step 1 above to create the user

### User can login but no admin access
❌ Admin role not assigned

✅ **Fix**: Run the SQL from Step 2 again

### "Email must be a valid email"
❌ Trying to use "Staffcreditadmin" without @domain

✅ **Fix**: Use full email: `staffcreditadmin@staffcredit.com`

### "Failed to fetch"
❌ Supabase credentials not configured

✅ **Fix**: Check `.env` file has correct VITE_SUPABASE_* values

---

## Security Recommendations

After first login:
- ✅ Change the password
- ✅ Use a password manager
- ✅ Don't share admin credentials
- ✅ Enable 2FA if available
- ✅ Rotate password regularly

---

## Related Files

- `CREATE_STAFFCREDITADMIN_USER.sql` - SQL script for user creation
- `ADMIN_USERS_QUICK_REFERENCE.md` - Overview of all admin users
- `CHECK_AND_FIX_LOGIN.sql` - Verify user setup

---

## All Admin Users

You now have multiple admin accounts:

| Email | Password | Status |
|-------|----------|--------|
| staffcreditadmin@staffcredit.com | Staffadmin@1 | ⏳ To create |
| staffadmin@staffcredit.com | Staffadmin@1 | ⏳ To create |
| russonray@yahoo.com | Institute@1 | ⏳ To create |

See `ADMIN_USERS_QUICK_REFERENCE.md` for complete list and setup instructions.
