# Fix Admin Login - Step by Step

The login isn't working because your new Supabase database is empty. Follow these steps to fix it:

## 🚨 Quick Fix (Choose One Method)

### Method 1: Using Supabase Dashboard (Easiest - 5 minutes)

1. **Go to your Supabase Project:**
   https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu

2. **Check if tables exist:**
   - Click **Table Editor** in the left sidebar
   - Look for tables: `profiles`, `loan_applications`, `user_roles`
   - **If tables DON'T exist**, skip to Step 3
   - **If tables DO exist**, skip to Step 4

3. **Create Database Tables (if they don't exist):**
   - Click **SQL Editor** in the left sidebar
   - Click **New query**
   - Open each migration file from `supabase/migrations/` folder
   - Copy the entire SQL content and paste into SQL Editor
   - Click **Run** for each file in this order:
     1. `20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql`
     2. `20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql`
     3. `20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql`
     4. `20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql`
     5. `20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql`
     6. `20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql`
   - After all migrations, proceed to Step 4

4. **Create Admin User:**
   - In **SQL Editor**, click **New query**
   - Copy the content from `CREATE_ADMIN_NOW.sql` file
   - Paste into SQL Editor
   - Click **Run**
   - You should see: "Admin user created successfully"

5. **Create Storage Bucket:**
   - Click **Storage** in the left sidebar
   - Click **New bucket**
   - Name: `loan-documents`
   - Set to **Private**
   - Click **Create bucket**

6. **Test Login:**
   - Go to http://localhost:8080
   - Click **LOGIN**
   - Use credentials:
     - Email: `ericmnisi856@gmail.com`
     - Password: `banele@12345654321`
   - ✅ Should work now!

---

### Method 2: Using CLI (Faster - 2 minutes)

1. **Open Terminal/Command Prompt**

2. **Navigate to project:**
   ```bash
   cd "c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main"
   ```

3. **Link Supabase project:**
   ```bash
   supabase link --project-ref nnmmccdlvifrptxdvzwu
   ```
   (You may need to log in with: `supabase login`)

4. **Push all migrations:**
   ```bash
   supabase db push
   ```
   This creates all tables, functions, and triggers automatically.

5. **Create admin user:**
   - Go to Supabase Dashboard → SQL Editor
   - Run the SQL from `CREATE_ADMIN_NOW.sql`
   
   OR create via Dashboard:
   - Authentication → Users → Add user
   - Email: `ericmnisi856@gmail.com`
   - Password: `banele@12345654321`
   - Check "Auto Confirm User"
   - Click Create
   
   Then run this SQL to add admin role:
   ```sql
   INSERT INTO public.user_roles (user_id, role)
   SELECT id, 'admin' FROM auth.users 
   WHERE email = 'ericmnisi856@gmail.com'
   ON CONFLICT DO NOTHING;
   ```

6. **Test Login:**
   - Go to http://localhost:8080
   - Login with ericmnisi856@gmail.com / banele@12345654321
   - ✅ Should work!

---

## 🔍 Verification Checklist

After running the steps above, verify:

- [ ] Tables exist in Supabase Dashboard → Table Editor
- [ ] User exists in Authentication → Users (ericmnisi856@gmail.com)
- [ ] User has 'admin' role (check with this SQL):
  ```sql
  SELECT u.email, ur.role 
  FROM auth.users u
  LEFT JOIN public.user_roles ur ON u.id = ur.user_id
  WHERE u.email = 'ericmnisi856@gmail.com';
  ```
- [ ] Storage bucket `loan-documents` exists
- [ ] Can login at http://localhost:8080
- [ ] Can access http://localhost:8080/admin

---

## 🆘 Still Not Working?

### Error: "Invalid login credentials"
- **Cause:** User doesn't exist or password is wrong
- **Fix:** Run `CREATE_ADMIN_NOW.sql` again in SQL Editor

### Error: "Missing tables" when running SQL
- **Cause:** Migrations haven't been applied
- **Fix:** Run migrations first (Method 1 Step 3 or Method 2 Step 4)

### Can login but can't access /admin
- **Cause:** User doesn't have admin role
- **Fix:** Run this SQL:
  ```sql
  INSERT INTO public.user_roles (user_id, role)
  SELECT id, 'admin' FROM auth.users 
  WHERE email = 'ericmnisi856@gmail.com'
  ON CONFLICT DO NOTHING;
  ```

### Tables won't create
- **Cause:** Syntax error in migration
- **Fix:** Copy migrations one at a time, check for errors in output

---

## 📞 Quick Help

**Current Status:**
- ✅ Dev server running: http://localhost:8080
- ✅ Supabase project: nnmmccdlvifrptxdvzwu
- ❌ Database empty (needs migrations)
- ❌ Admin user doesn't exist

**What you need to do:**
1. Run migrations (create tables)
2. Create admin user
3. Test login

**Estimated time:** 5-10 minutes

Choose Method 1 (Dashboard) if you prefer clicking buttons.
Choose Method 2 (CLI) if you're comfortable with terminal commands.

---

**Once complete, you can:**
- ✅ Login as admin
- ✅ Access admin dashboard
- ✅ Test loan applications
- ✅ Manage all applications
