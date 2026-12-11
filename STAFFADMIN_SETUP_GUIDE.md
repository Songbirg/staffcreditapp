# Create Staff Admin User

## Admin User Details
- **Username/Email**: staffadmin@staffcredit.com (or just "Staffadmin" if that's your email format)
- **Password**: Staffadmin@1
- **Role**: Admin

---

## Option 1: Using Supabase Dashboard (Recommended) ⭐

### Step 1: Create the User

1. Go to your Supabase Dashboard: https://supabase.com/dashboard/project/gpxdogiatewflgfzbdqh
2. Click on **Authentication** in the left sidebar
3. Click on **Users** tab
4. Click the **Add User** button (or **Invite**)
5. Fill in the form:
   - **Email**: `staffadmin@staffcredit.com` (or `Staffadmin` if you prefer)
   - **Password**: `Staffadmin@1`
   - **Auto Confirm User**: ✅ **Check this box** (important!)
6. Click **Create User** or **Send Invite**

### Step 2: Assign Admin Role

1. In the same Supabase Dashboard, go to **SQL Editor**
2. Click **New Query**
3. Copy and paste this SQL:

```sql
-- Add admin role to staffadmin user
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify it worked
SELECT 
  u.email,
  ur.role,
  u.created_at,
  '✅ Admin role added!' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffadmin@staffcredit.com';
```

4. Click **Run** (or press `Ctrl+Enter`)
5. You should see a success message with the user details

---

## Option 2: Using SQL Script Only (Advanced)

If you want to create the user entirely via SQL:

1. Go to **SQL Editor** in Supabase Dashboard
2. Open the file: `CREATE_STAFFADMIN_USER.sql`
3. Run the entire script
4. This will create the user and assign admin role

**Note**: Direct SQL user creation requires proper password hashing. The recommended approach is Option 1.

---

## Option 3: Using Supabase CLI (If Installed)

If you have Supabase CLI installed locally:

```bash
# Create user via API
npx supabase functions invoke create-admin-user --data '{
  "email": "staffadmin@staffcredit.com",
  "password": "Staffadmin@1"
}'
```

---

## Verification

After creating the user, verify it was created correctly:

### In Supabase Dashboard:

1. Go to **Authentication → Users**
2. Look for `staffadmin@staffcredit.com` in the list
3. Check that **Email Confirmed** shows a timestamp (not empty)

### Via SQL Query:

```sql
SELECT 
  u.id,
  u.email,
  u.email_confirmed_at,
  ur.role,
  u.created_at
FROM auth.users u
LEFT JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email = 'staffadmin@staffcredit.com';
```

Expected result:
- ✅ Email: staffadmin@staffcredit.com
- ✅ Email Confirmed: (timestamp)
- ✅ Role: admin
- ✅ Created At: (timestamp)

---

## Login Details

After creation, you can login to the application with:

- **Email**: staffadmin@staffcredit.com (or Staffadmin)
- **Password**: Staffadmin@1

**Login URL**:
- Local: http://localhost:8080/auth
- Production: https://your-netlify-site.netlify.app/auth

---

## Troubleshooting

### User can't login
❌ **Problem**: "Invalid login credentials" error

**Solutions**:
1. Verify user exists in Supabase Dashboard → Authentication → Users
2. Check that **Email Confirmed** is not empty
3. Try resetting the password in Supabase Dashboard

### User can login but doesn't see admin features
❌ **Problem**: User logged in but admin dashboard not accessible

**Solutions**:
1. Run the admin role SQL query again
2. Verify role in database:
```sql
SELECT u.email, ur.role 
FROM auth.users u 
JOIN public.user_roles ur ON u.id = ur.user_id 
WHERE u.email = 'staffadmin@staffcredit.com';
```
3. Logout and login again to refresh session

### "Email must be a valid email" error
❌ **Problem**: Supabase won't accept "Staffadmin" as email

**Solution**: Use proper email format: `staffadmin@staffcredit.com` or `staffadmin@example.com`

---

## Security Notes

⚠️ **Important**:
- Change the password after first login
- Use a strong, unique password
- Enable 2FA if available
- Don't share admin credentials
- Consider using a password manager

---

## Next Steps After Creating Admin

1. ✅ Login to the application
2. ✅ Verify admin dashboard access
3. ✅ Change password (recommended)
4. ✅ Create additional users if needed
5. ✅ Configure application settings

---

## Related Files

- `CREATE_STAFFADMIN_USER.sql` - SQL script for user creation
- `CREATE_ADMIN_INSTRUCTIONS.md` - General admin setup guide
- `DEPLOYMENT_CHECKLIST.md` - Full deployment checklist
