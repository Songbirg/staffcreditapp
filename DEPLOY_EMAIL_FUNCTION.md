# Deploy Email Notification Function

## Your Resend API Key
```
re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH
```

## Deployment Steps

### Method 1: Using Supabase CLI (Recommended)

**Step 1: Link Project**

Try this command:
```bash
supabase login
supabase link --project-ref nnmmccdlvifrptxdvzwu
```

If that doesn't work, you may need to use an access token. Get one from:
https://supabase.com/dashboard/account/tokens

Then:
```bash
supabase link --project-ref nnmmccdlvifrptxdvzwu --password YOUR_ACCESS_TOKEN
```

**Step 2: Set Secrets**
```bash
supabase secrets set RESEND_API_KEY=re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH
```

**Step 3: Deploy Function**
```bash
supabase functions deploy send-loan-notification
```

---

### Method 2: Manual Deploy via Supabase Dashboard

If CLI doesn't work, deploy manually:

**Step 1: Go to Edge Functions**
1. Open: https://supabase.com/dashboard/project/nnmmccdlvifrptxdvzwu/functions
2. Click **Deploy a new function**
3. Name it: `send-loan-notification`

**Step 2: Add the Code**

Copy the entire content from:
`supabase/functions/send-loan-notification/index.ts`

Paste it into the function editor.

**Step 3: Set Environment Variables**

In the function settings, add these secrets:
- `RESEND_API_KEY` = `re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH`
- `SUPABASE_URL` = `https://nnmmccdlvifrptxdvzwu.supabase.co`
- `SUPABASE_SERVICE_ROLE_KEY` = (get from Project Settings → API)

**Step 4: Deploy**

Click **Deploy** or **Save**

---

## Test After Deployment

### Quick Test via Browser Console

1. Open your app in browser
2. Open Developer Tools (F12)
3. Go to Console tab
4. Paste and run:

```javascript
fetch('https://nnmmccdlvifrptxdvzwu.supabase.co/functions/v1/send-loan-notification', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ubW1jY2RsdmlmcnB0eGR2end1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkxMTE2MTYsImV4cCI6MjEwNDY4NzYxNn0.-lq2Uknuu3ycSPBe-Mqp9-Qgb0KpvKV-u0mzsigGJOs'
  },
  body: JSON.stringify({
    record: {
      id: 'test-123',
      user_id: 'test-user',
      principal: 500,
      term_days: 30,
      initiation_fee: 50,
      service_fee: 25,
      interest: 125,
      total_repayment: 700,
      repayment_date: '2026-09-30',
      status: 'pending',
      created_at: new Date().toISOString()
    }
  })
})
.then(res => res.json())
.then(data => console.log('✅ Success:', data))
.catch(err => console.error('❌ Error:', err));
```

5. Check `ericmnisi856@gmail.com` for test email!

---

### Real Test

1. Submit a loan application through your app
2. Check email at `ericmnisi856@gmail.com`
3. Should receive detailed HTML email!

---

## Troubleshooting

### If you get "Function not found"

The function isn't deployed. Try Method 2 (manual deploy).

### If you get "Invalid API key"

The secret wasn't set properly. Re-set it:
```bash
supabase secrets set RESEND_API_KEY=re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH
```

### If emails don't arrive

1. Check function logs in dashboard
2. Check spam folder
3. Verify Resend API key is correct at https://resend.com/api-keys

---

## Next Steps

1. ✅ Deploy the function (Method 1 or 2)
2. ✅ Test it (browser console or real submission)
3. ✅ Check your email!

Good luck! 🚀
