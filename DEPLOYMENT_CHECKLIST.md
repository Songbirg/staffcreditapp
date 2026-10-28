# 🚀 Deployment Checklist - Staff Credit Loans

## ✅ Completed: Deployment Configuration Fixed

### What Was Fixed:
1. ✅ Changed build command from `bun` to `npm ci --legacy-peer-deps && npm run build`
2. ✅ Added `.nvmrc` file to ensure Node 22 is used
3. ✅ Created `nitro.config.ts` for explicit Netlify configuration
4. ✅ Updated `netlify.toml` with proper settings
5. ✅ Created admin user SQL scripts for russonray@yahoo.com
6. ✅ All changes committed to git

---

## 📋 Next Steps to Deploy

### 1️⃣ Push to GitHub
**Status**: ⏳ Pending

**Instructions**: See `PUSH_TO_GITHUB.md`

**Quick commands**:
```bash
# If you don't have a remote configured:
git remote add origin https://github.com/YOUR_USERNAME/staff-credit-loans.git
git push -u origin main
```

---

### 2️⃣ Configure Netlify Environment Variables
**Status**: ⏳ Pending

Go to: **Netlify Dashboard → Your Site → Site settings → Environment variables**

Click **Add a variable** for each of these:

#### Required Variables (from your .env file):

| Variable Name | Value |
|---------------|-------|
| `VITE_SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (from .env) |
| `VITE_SUPABASE_ANON_KEY` | `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...` (from .env) |
| `VITE_SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` |
| `SUPABASE_URL` | `https://gpxdogiatewflgfzbdqh.supabase.co` |
| `SUPABASE_PUBLISHABLE_KEY` | (same as VITE_SUPABASE_PUBLISHABLE_KEY) |
| `SUPABASE_PROJECT_ID` | `gpxdogiatewflgfzbdqh` |

**Important**: Set these for **ALL** scopes:
- ✅ Production
- ✅ Deploy Previews  
- ✅ Branch deploys

---

### 3️⃣ Trigger Deployment
**Status**: ⏳ Pending

After pushing to GitHub:

1. Go to Netlify Dashboard → Your Site → **Deploys**
2. Click **Trigger deploy** → **Clear cache and deploy site**
3. Watch the build log

**Expected outcome**:
- ✅ Initializing: Complete
- ✅ Building: Complete
- ✅ Deploying: Complete
- ✅ Post-processing: Complete

---

### 4️⃣ Create Admin User
**Status**: ⏳ Pending

**Option A - Supabase Dashboard (Recommended)**:
1. Go to https://supabase.com/dashboard/project/gpxdogiatewflgfzbdqh
2. Navigate to **Authentication → Users → Add User**
3. Email: `russonray@yahoo.com`
4. Password: `Institute@1`
5. ✅ Check "Auto Confirm User"
6. Click **Create User**
7. Then go to **SQL Editor** and run:
```sql
INSERT INTO public.user_roles (user_id, role)
SELECT id, 'admin' FROM auth.users 
WHERE email = 'russonray@yahoo.com'
ON CONFLICT (user_id, role) DO NOTHING;
```

**Option B - SQL Script**:
See `CREATE_ADMIN_INSTRUCTIONS.md` for detailed steps

---

## 🔍 Verification

### After Deployment:

1. **Test the site**: Visit your Netlify URL
2. **Test login**: Try logging in with any existing user
3. **Test admin**: Login with russonray@yahoo.com / Institute@1
4. **Check admin access**: Verify admin dashboard is accessible
5. **Test loan application**: Submit a test loan application
6. **Check notifications**: Verify email/SMS notifications work

---

## 🐛 Troubleshooting

### Build fails at "Initializing"
- ❌ Environment variables not set in Netlify
- ❌ Node version mismatch
- **Solution**: Check Netlify build log for specific error, verify all env vars are set

### Build succeeds but app shows errors
- ❌ Supabase credentials incorrect
- ❌ Missing environment variables
- **Solution**: Check Netlify Function logs, verify SUPABASE_URL and keys

### Admin user can't login
- ❌ User not created in Supabase
- ❌ Admin role not assigned
- **Solution**: Run SQL from CREATE_ADMIN_INSTRUCTIONS.md

---

## 📚 Documentation References

- `DEPLOYMENT_FIX_SUMMARY.md` - What was changed and why
- `PUSH_TO_GITHUB.md` - How to push code to GitHub
- `NETLIFY_DEPLOYMENT.md` - Complete Netlify deployment guide
- `CREATE_ADMIN_INSTRUCTIONS.md` - Admin user creation steps
- `CREATE_ADMIN_RUSSONRAY_YAHOO.sql` - SQL script for admin user

---

## 🎯 Current Status

- ✅ Code fixes complete
- ✅ Git commits ready
- ⏳ Awaiting GitHub push
- ⏳ Awaiting Netlify env var configuration
- ⏳ Awaiting deployment trigger
- ⏳ Awaiting admin user creation

**Next action**: Follow steps in `PUSH_TO_GITHUB.md` to push your code!
