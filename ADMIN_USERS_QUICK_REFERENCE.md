# Admin Users - Quick Reference

## 👥 Admin Users to Create

### 1. Staffcreditadmin (Primary Admin)
- **Email**: staffcreditadmin@staffcredit.com
- **Password**: Staffadmin@1
- **Status**: ⏳ Pending creation
- **Setup Guide**: See `STAFFCREDITADMIN_SETUP_GUIDE.md`

### 2. Staffadmin (Secondary Admin)
- **Email**: staffadmin@staffcredit.com
- **Password**: Staffadmin@1
- **Status**: ⏳ Pending creation
- **Setup Guide**: See `STAFFADMIN_SETUP_GUIDE.md`

### 3. Russonray (Additional Admin)
- **Email**: russonray@yahoo.com
- **Password**: Institute@1
- **Status**: ⏳ Pending creation
- **Setup Guide**: See `CREATE_ADMIN_INSTRUCTIONS.md`

---

## 🚀 Quick Create Steps

### For Both Users:

1. **Go to Supabase Dashboard**
   - URL: https://supabase.com/dashboard/project/gpxdogiatewflgfzbdqh
   - Navigate to: **Authentication → Users**

2. **Add Each User**
   - Click **Add User**
   - Enter email and password (from table above)
   - ✅ Check "Auto Confirm User"
   - Click **Create User**

3. **Assign Admin Roles**
   - Go to **SQL Editor**
   - Run this for ALL THREE users:

```sql
-- Add admin role to staffcreditadmin
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffcreditadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Add admin role to staffadmin
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'staffadmin@staffcredit.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Add admin role to russonray
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;

-- Verify all three users
SELECT 
  u.email,
  ur.role,
  u.email_confirmed_at,
  '✅ Admin role assigned' as status
FROM auth.users u
JOIN public.user_roles ur ON u.id = ur.user_id
WHERE u.email IN ('staffcreditadmin@staffcredit.com', 'staffadmin@staffcredit.com', 'russonray@yahoo.com')
ORDER BY u.email;
```

---

## ✅ Verification Checklist

After creating all three users, verify:

- [ ] staffcreditadmin@staffcredit.com exists in Supabase
- [ ] staffcreditadmin@staffcredit.com has admin role
- [ ] staffcreditadmin@staffcredit.com email is confirmed
- [ ] Can login with Staffadmin@1 password
- [ ] staffadmin@staffcredit.com exists in Supabase
- [ ] staffadmin@staffcredit.com has admin role
- [ ] staffadmin@staffcredit.com email is confirmed
- [ ] Can login with Staffadmin@1 password
- [ ] russonray@yahoo.com exists in Supabase
- [ ] russonray@yahoo.com has admin role
- [ ] russonray@yahoo.com email is confirmed
- [ ] Can login with Institute@1 password

---

## 🔐 Login URLs

**Local Development**:
- http://localhost:8080/auth

**Production** (after deployment):
- https://your-site.netlify.app/auth

---

## 📝 Notes

- Both users have equal admin privileges
- Change passwords after first login (recommended)
- Keep credentials secure
- Don't commit passwords to git
- Consider using environment variables for initial admin setup in production

---

## 🛠️ SQL Files Available

- `CREATE_STAFFCREDITADMIN_USER.sql` - For staffcreditadmin user
- `CREATE_STAFFADMIN_USER.sql` - For staffadmin user
- `CREATE_ADMIN_RUSSONRAY_YAHOO.sql` - For russonray user
- `CREATE_ADMIN_INSTRUCTIONS.md` - Detailed instructions for russonray
- `STAFFCREDITADMIN_SETUP_GUIDE.md` - Detailed instructions for staffcreditadmin
- `STAFFADMIN_SETUP_GUIDE.md` - Detailed instructions for staffadmin

---

## 🆘 Need Help?

If you encounter issues:
1. Check the specific setup guide for each user
2. Verify Supabase connection in `.env` file
3. Check Supabase Dashboard for user status
4. Review SQL query results for errors
5. Check browser console for authentication errors
