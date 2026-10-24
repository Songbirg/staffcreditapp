# Monthly Loan Cap Explained

## How It Works

**Staff Credit enforces a maximum borrowing limit of R1,000 per user per calendar month.**

This is automatically enforced by the database when a loan application is submitted.

## What Counts Toward the Cap?

All loans with the following statuses count toward your monthly cap:
- `new`
- `pending` 
- `approved`
- `unpaid`

Only loans with status `paid` or `declined` do NOT count toward the cap.

## Why Can't I Submit a Second Application?

If you successfully submitted a loan application and then try to submit another one in the same month, you'll see this error:

> **"You've reached your R1,000 monthly borrowing limit. Please try again next month."**

This is by design! Examples:

### Scenario 1: Two R500 loans
1. Submit R500 loan ✅ Success
2. Submit another R500 loan ❌ Error (R500 + R500 = R1,000 used)

### Scenario 2: One R1,000 loan
1. Submit R1,000 loan ✅ Success
2. Submit any amount ❌ Error (R1,000 already used)

### Scenario 3: Loan is declined
1. Submit R500 loan ✅ Success (status: pending)
2. Admin declines it (status: declined)
3. Submit R500 loan ✅ Success (previous loan doesn't count anymore)

## When Does the Cap Reset?

The cap resets at the **start of each calendar month** (1st of the month at 00:00).

For example:
- January 31, 2026: R1,000 used
- February 1, 2026: R0 used (cap resets)

## Testing During Development

If you need to test multiple submissions, you have two options:

### Option 1: Change loan status to "declined"
```sql
UPDATE public.loan_applications 
SET status = 'declined' 
WHERE user_id = 'your-user-id';
```

### Option 2: Delete test loans
```sql
DELETE FROM public.loan_applications 
WHERE user_id = 'your-user-id';
```

### Option 3: Temporarily disable the cap (dev only!)
```sql
-- DISABLE (for testing)
DROP TRIGGER IF EXISTS trg_monthly_cap ON public.loan_applications;

-- RE-ENABLE (when done testing)
CREATE TRIGGER trg_monthly_cap BEFORE INSERT ON public.loan_applications
  FOR EACH ROW EXECUTE FUNCTION public.enforce_monthly_loan_cap();
```

## Dashboard Shows Remaining Amount

On the dashboard (`/dashboard`), users can see:
- **Available this month**: How much they can still borrow
- **Used this month**: How much they've already borrowed

This helps users understand their remaining capacity before applying.
