# 🚀 Run Database Migrations - Quick Guide

## Migration Files Location

Your 8 migration files are in:
```
c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main\supabase\migrations
```

## The 8 Migration Files (in order):

1. `20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql` (8.9 KB) - Core tables
2. `20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql` (977 bytes) - Security
3. `20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql` (711 bytes)
4. `20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql` (1.7 KB)
5. `20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql` (365 bytes)
6. `20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql` (767 bytes)
7. `20260911000000_add_loan_notification_trigger.sql` (1.7 KB)
8. `20260912000000_fix_loan_notification_trigger.sql` (2.2 KB)

---

## How to Run Them (Choose One Method)

### Method A: Supabase Dashboard (Easiest) ⭐

**Step 1**: Open each file in your code editor or VS Code

**Step 2**: Go to Supabase SQL Editor
- URL: https://supabase.com/dashboard/project/uvxwbptgsisjqqxsjqab/sql
- Click **SQL Editor** → **New Query**

**Step 3**: For each file (in order 1-8):
1. Open the file in VS Code or any text editor
2. Copy ALL the content (Ctrl+A, Ctrl+C)
3. Paste into Supabase SQL Editor
4. Click **Run** (or Ctrl+Enter)
5. Wait for "Success" message
6. Move to next file

**Important**: Run them in the order listed above!

---

### Method B: Open Files Directly in Explorer

1. Press `Windows Key + E` to open File Explorer
2. Navigate to:
   ```
   c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main\supabase\migrations
   ```
3. Double-click each .sql file (they'll open in your default text editor)
4. Copy the content and paste into Supabase SQL Editor

---

### Method C: Using VS Code (If Installed)

1. Open VS Code
2. File → Open Folder
3. Select: `staff-credit-loans-main`
4. Navigate to: `supabase/migrations`
5. Open each .sql file
6. Copy content → paste into Supabase SQL Editor → Run

---

## Quick Access Script

You can also run this PowerShell command to open the folder:

```powershell
explorer "c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main\supabase\migrations"
```

Or just double-click this batch file (I'll create it next).

---

## What Each Migration Does

**Migration 1** (Core tables):
- Creates: user_roles, profiles, loan_applications, documents, notifications
- Sets up: RLS policies, functions, triggers
- Enforces: Monthly R1000 loan cap per user

**Migration 2** (Security):
- Locks down security-sensitive functions

**Migrations 3-6**:
- Additional features and refinements

**Migrations 7-8** (Loan notifications):
- Email/SMS notification triggers for loan status changes

---

## Verification After Running

After running all 8 migrations, verify with:

```sql
-- Run this in Supabase SQL Editor
SELECT table_name 
FROM information_schema.tables
WHERE table_schema = 'public'
ORDER BY table_name;
```

Expected tables:
- ✅ documents
- ✅ loan_applications
- ✅ notifications
- ✅ profiles
- ✅ user_roles

---

## Troubleshooting

### "File not found"
- Check the path is correct
- Folder might be in a different location
- Search Windows for "staff-credit-loans-main"

### "Syntax error" in SQL
- Make sure you copied the ENTIRE file content
- Don't skip any lines
- Run migrations in order (1 through 8)

### "Table already exists"
- That migration already ran
- Skip to next migration file

### "Function does not exist"
- Migrations out of order
- Start over or run missing migrations

---

## After Migrations Complete

1. ✅ All tables created
2. ✅ All functions and triggers set up
3. ✅ Ready to create admin users!

Next: See `ALL_ADMIN_USERS_SUMMARY.md` to create your 3 admin accounts

---

## Need Help?

The migration files are SQL scripts that create your database structure. You just need to:
1. Open each file
2. Copy the content  
3. Paste in Supabase SQL Editor
4. Click Run
5. Repeat for all 8 files

**It takes about 5-10 minutes total!** ⏱️
