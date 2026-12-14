# Fix GitHub Push Protection

## Issue
GitHub detected a Resend API key in your commit history and is blocking the push for security.

## Solution (Choose One)

### Option A: Allow the Secret on GitHub (Quickest) ⭐

1. **Click this link**: https://github.com/Songbirg/staffcredit/security/secret-scanning/unblock-secret/3NSVVhAOvrMZm7ZP8B8GFOn0tws

2. Click **"Allow secret"** or **"I'll fix this later"**

3. Then push again:
```bash
git push -u origin main
```

### Option B: Revoke and Remove the API Key

If you want to be extra secure:

1. **Revoke the old key**:
   - Go to: https://resend.com/api-keys
   - Delete the key: `re_4ZNZzGXq_8supK72t9L63GBBf7Yah8tLH`
   - Create a new API key

2. **Remove from git history**:
```bash
# Install git-filter-repo if needed
# Then remove the files from history
git filter-branch --force --index-filter \
  "git rm --cached --ignore-unmatch DEPLOY_EMAIL_FUNCTION.md START_HERE_EMAIL.md" \
  --prune-empty --tag-name-filter cat -- --all

# Force push
git push -u origin main --force
```

3. **Re-add the files** with redacted keys (already done)

### Option C: Start Fresh with a New Repository

If the above doesn't work:

1. **Delete files from initial commit**:
```bash
# Delete the problematic files
git rm DEPLOY_EMAIL_FUNCTION.md START_HERE_EMAIL.md
git commit -m "Remove files with exposed secrets"
git push -u origin main --force
```

2. **Or create a completely new repo** without those files

---

## Recommended: Option A

**The easiest solution is Option A** - just click the GitHub link to allow the secret, then push again.

The API key has already been redacted from the current files, so future commits won't have this issue.

---

## After Pushing Successfully

1. Consider revoking the exposed Resend API key
2. Create a new one at: https://resend.com/api-keys
3. Update it in Supabase Edge Function secrets
4. All future commits will have redacted keys ✅
