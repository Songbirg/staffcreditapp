# 📱 WhatsApp Notifications - Simple Setup

Get WhatsApp notifications at **062 165 1746** when loan applications are submitted!

## Super Simple Setup (3 Steps)

### Step 1: Add CallMeBot to WhatsApp

1. **Save this number** to your phone: **+34 644 44 89 81**
2. **Send a WhatsApp message** to that number with the text:
   ```
   I allow callmebot to send me messages
   ```
3. **Wait for reply** - You'll get a message with your API key

Example reply:
```
API Activated for your phone number.
Your APIKEY is: 123456
```

Copy your API key!

---

### Step 2: Add Your API Key to Code

Open these 3 files and replace `YOUR_CALLMEBOT_API_KEY` with your actual API key:

**File 1:** `src/routes/apply.tsx` (Line ~233)
```typescript
const apiKey = 'YOUR_CALLMEBOT_API_KEY'; // Replace with: 123456
```

**File 2:** `src/routes/apply.tsx` (Line ~260)
```typescript
const apiKey = 'YOUR_CALLMEBOT_API_KEY'; // Replace with: 123456
```

**File 3:** `src/routes/_authenticated/dashboard.tsx` (Line ~135)
```typescript
const apiKey = 'YOUR_CALLMEBOT_API_KEY'; // Replace with: 123456
```

---

### Step 3: Test It!

1. Submit a loan application
2. Check WhatsApp on **062 165 1746**
3. You'll get: "🎯 Staff Credit: You have a new loan application!"

---

## That's It! ✅

Every time someone submits a loan:
1. ✅ Loan saves to database
2. ✅ WhatsApp message sent to 062 165 1746
3. ✅ Admin gets instant notification!

---

## What Changed

I updated 3 files to send WhatsApp messages:

1. ✅ `src/routes/apply.tsx` - submit() function (new users)
2. ✅ `src/routes/apply.tsx` - submitQuick() function (returning users)  
3. ✅ `src/routes/_authenticated/dashboard.tsx` - quickApply() function

All three now send WhatsApp after successful submission.

---

## Troubleshooting

### Not receiving messages?

**Problem: API key not activated**
- Solution: Send "I allow callmebot to send me messages" to **+34 644 44 89 81**

**Problem: Wrong API key**
- Solution: Check the WhatsApp message you received from CallMeBot

**Problem: Number format wrong**
- The code uses: `+27621651746` (correct South African format)

**Problem: Messages delayed**
- CallMeBot is free, so sometimes there's a small delay (usually instant)

---

## Example

When someone submits a R500 loan, you'll get:

```
🎯 Staff Credit: You have a new loan application!
```

Simple! No complex setup, no APIs to deploy, just works!

---

## Want to Change the Message?

Edit the message in all 3 files. Find this line:

```typescript
const message = encodeURIComponent('🎯 Staff Credit: You have a new loan application!');
```

Change to whatever you want:
```typescript
const message = encodeURIComponent('New loan request received!');
```

---

## Cost

- **FREE!** ✅
- No credit card needed
- No monthly fees
- Works forever

---

**Ready?** Follow Step 1 to get your API key! 🚀
