# Migration Guide: Switch to New Supabase Project

You're migrating from project `nnmmccdlvifrptxdvzwu` to `gpxdogiatewflgfzbdqh`.

## Step 1: Get New API Keys

1. Go to https://supabase.com/dashboard
2. Select project: `gpxdogiatewflgfzbdqh`
3. Go to **Settings** → **API**
4. Copy these values:
   - **Project URL**: Should be `https://gpxdogiatewflgfzbdqh.supabase.co`
   - **anon/public key**: Copy the `anon` key
   - **service_role key**: Copy the `service_role` key (keep this secret!)

## Step 2: Update `.env` File

Replace `YOUR_NEW_ANON_KEY_HERE` in `.env` with your actual anon key from Step 1.

Your `.env` should look like:
```env
SUPABASE_PROJECT_ID="gpxdogiatewflgfzbdqh"
SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
SUPABASE_URL="https://gpxdogiatewflgfzbdqh.supabase.co"
VITE_SUPABASE_PROJECT_ID="gpxdogiatewflgfzbdqh"
VITE_SUPABASE_PUBLISHABLE_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
VITE_SUPABASE_URL="https://gpxdogiatewflgfzbdqh.supabase.co"
VITE_SUPABASE_ANON_KEY="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

## Step 3: Run Migrations in New Project

In Supabase Dashboard → SQL Editor, run all your migration files in order:

1. `20260604101451_e73d28eb-5f06-41c6-bed4-b2056397c10d.sql` (creates tables)
2. `20260604101511_fa9b65e9-3377-4921-9084-64846d604317.sql`
3. `20260604101540_65afb00d-460c-4ec7-8eb1-079293fc5f90.sql`
4. `20260604112408_150b93de-88cc-4f95-b2f6-7c5ecc9cfd59.sql`
5. `20260604112421_ee0bf3f6-9cb3-4fae-b9fa-c2caf60050f1.sql`
6. `20260604131032_8033609d-3a97-4253-be01-07c1e1cc0208.sql`
7. `20260912000000_fix_loan_notification_trigger.sql`

Or use the CLI:
```bash
cd "c:\Users\Patrick\OneDrive\Documents\Web Clients\staff-credit-loans-main\staff-credit-loans-main"
supabase link --project-ref gpxdogiatewflgfzbdqh
supabase db push
```

## Step 4: Export Data from Old Project (If you have access)

If you still have access to the old project:

1. Go to old project dashboard
2. **Database** → **Backups** → Download backup
3. Or export tables manually:
   - Go to **Table Editor**
   - Export each table (users, profiles, loan_applications, etc.)
   - Save as CSV

## Step 5: Import Data to New Project

### Option A: Via SQL (Recommended)

```sql
-- Example: Import profiles
INSERT INTO public.profiles (id, email, full_name, surname, ...)
VALUES 
  ('uuid-1', 'user1@example.com', 'John', 'Doe', ...),
  ('uuid-2', 'user2@example.com', 'Jane', 'Smith', ...);

-- Example: Import loan applications
INSERT INTO public.loan_applications (id, user_id, principal, status, ...)
VALUES 
  ('loan-uuid-1', 'user-uuid-1', 500, 'approved', ...);
```

### Option B: Via CSV Import

1. In new project: **Table Editor** → Select table → **Insert** → **Import from CSV**
2. Upload the CSV files you exported

## Step 6: Set Up Storage Buckets

1. Go to **Storage** in new project
2. Create bucket: `loan-documents`
3. Set up bucket policies (copy from old project or use these):

```sql
-- Allow authenticated users to upload their own documents
CREATE POLICY "Users can upload own documents"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'loan-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow users to view their own documents
CREATE POLICY "Users can view own documents"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'loan-documents' AND auth.uid()::text = (storage.foldername(name))[1]);

-- Allow admins to view all documents
CREATE POLICY "Admins can view all documents"
ON storage.objects FOR SELECT
TO authenticated
USING (bucket_id = 'loan-documents' AND public.has_role(auth.uid(), 'admin'));
```

## Step 7: Deploy Edge Functions (If using email/webhook notifications)

```bash
# Set secrets for new project
supabase secrets set MAILGUN_API_KEY=your_mailgun_key
supabase secrets set MAILGUN_DOMAIN=your_domain
supabase secrets set MAKE_WEBHOOK_URL=your_make_webhook_url

# Deploy functions
supabase functions deploy send-loan-notification
supabase functions deploy send-to-make-webhook
```

## Step 8: Create Admin Users

Run the SQL scripts to create admin users:
- `MAKE_ADMIN_NOW.sql` (for ericmnisi856@gmail.com)
- `CREATE_RUSSONRAY_YAHOO_ADMIN.sql` (for russonray@yahoo.com)

## Step 9: Test Your App

1. Restart your development server
2. Try logging in
3. Submit a test loan application
4. Check admin dashboard
5. Verify notifications work

## Step 10: Update Production Environment

If you're using Vercel/Netlify/etc:

1. Go to your hosting dashboard
2. Update environment variables with new Supabase credentials
3. Redeploy your app

## Troubleshooting

**App won't connect:**
- Make sure `.env` has correct anon key
- Restart your dev server

**Tables don't exist:**
- Run all migrations in correct order
- Check SQL Editor for errors

**Can't access old data:**
- If you lost access to old project, you'll need to start fresh
- Users will need to re-register

**Storage not working:**
- Create `loan-documents` bucket
- Set up storage policies (see Step 6)

## Rollback (If needed)

To go back to old project, restore old values in `.env`:
```env
SUPABASE_PROJECT_ID="nnmmccdlvifrptxdvzwu"
SUPABASE_URL="https://nnmmccdlvifrptxdvzwu.supabase.co"
# ... (old keys)
```
