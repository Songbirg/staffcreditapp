# Remix of Remix of Remix of Staff Credit Hub

give me a lovable prompt for an e-commerce web application called Staff Credit. its a loan management application. Make the application very dynamic and modern with smooth animations, dynamic pop up step forms that send enquiries to WhatsApp and the form must include all services. Make the application very eye catching with parallax scrolling animations and have a dynamic header and menu. make it responsive to any device. Add a floating WhatsApp. Add smooth slide / scroll in and out effects. Every section on all pages must have a different and fixed AI generated Ultra realistic image background with parallax effects and animation. add "Why us", A short company description and FAQs. make the application 100% compatible with netlify Please focus on highlighting services and products and make it easy for people to book services. add a dynamic smooth carousal on the hero section with animations. make the services section very dynamic and great to view using animated icons and images. include all social media platforms with animated icons. add smooth looping animation to elements. Please use AI generated images for backgrounds and and display and make them very utlra realistic and high quality. use Netlify’s official TanStack Start adapter, make the application 100% compatible to netlify deployment i dont want to use lovable hosting I WANT TO USE NETLIFY DEPLOYMENT!. Netlify compatibility by switching to Netlify’s official TanStack Start adapter, removing the old Nitro/Lovable deploy path. do not make it a one pager but multiple dadicated pages use the following information:

how it works :

Clients need to be registered in order to apply for a loan.

Clients only register once and complete their professional profile which is compulsory. 

Only once the client's profile is completed they will be able to apply for a loan. 

The registration form should have the following sections:

Build a dynamic, multi-step South African Payday Loan Application Form that feels modern, trustworthy, and premium. The UI should be clean and secure, similar to a high-end fintech application.

The form must include the following sections and implement strict dynamic/conditional logic:

### STEP 1: Loan Calculator & Account Creation

- A visual loan slider allowing users to select an amount from R500 to R8,000 (increments of R100).

- A second slider for days to repay (up to 30 days).

- A dynamic "Cost Breakdown" box that updates instantly based on the sliders. Use realistic South African micro-loan structures (Initiation fee, monthly service fee, and interest calculated daily capped at NCR limits). Display: Principal Amount, Initiation Fee, Service Fee, Interest, and total "Repayment Amount on Your Payday".

- Fields to continue: Email and Password to create an account.

### STEP 2: Personal & Identity Details (With Conditional Logic)

- Full Name and Surname.

- SA ID Number field (validate that it is exactly 13 digits and numeric).

- Marital Status dropdown: [Single, Married In Community of Property, Married Out of Community of Property, Divorced/Widowed].

- CONDITIONAL LOGIC: If "Married In Community of Property" is selected, dynamically reveal a mandatory checkbox: "I confirm I have my spouse's written consent to enter into this credit agreement as legally required."

- Physical Address fields (Street, Suburb, City, Postal Code).

### STEP 3: Employment & Income Details (With Conditional Logic)

- Employment Status dropdown: [Employed Full-Time, Employed Part-Time, Contract, Self-Employed, Unemployed].

- CONDITIONAL LOGIC: If "Unemployed" is selected, immediately halt the progression and display a polite, styled notification: "We apologize, but under National Credit Regulator guidelines, we require a steady income source to process a short-term payday loan." Hide the "Next" button.

- Employer Name and Employer Contact Number.

- Gross Monthly Salary (numeric input).

- Net Monthly Salary (numeric input).

- Next Pay Date (Date picker component).

### STEP 4: Banking & Secure Verification

- Bank Name dropdown (Major SA banks: Standard Bank, FNB, Absa, Nedbank, Capitec, TymeBank, Discovery Bank).

- Account Number and Account Type dropdown [Savings, Cheque, Current].

- Document Upload Area: Create mock drag-and-drop file upload zones for:

  1. ID Document/Card

  2. 3 Months Latest Bank Statements

  3. Latest Payslip

- DebiCheck Mandate Checkbox: A prominent checkbox with text: "I authorises this lender to register a DebiCheck debit order against my account for the repayment amount on my specified pay date."

### UX Requirements & Behavior:

- Progress Bar: Show a multi-step progress bar at the top (e.g., 1. Loan Info -> 2. Personal -> 3. Employment -> 4. Bank Verification).

- Validation: Prevent moving to the next step unless all visible, required fields on the current step are filled out and validated.

- Final State: When the form is submitted, show a beautifully styled "Application Pending Review" success state. It should state that an automated credit check is being performed and a DebiCheck authorization link has been sent to their phone.

- Use a professional, clean color palette (like deep blues or emerald greens for financial trust) with responsive design optimized for mobile screens.

Once registered successfully the user must be redirected to the user dashboard page. 

I want to create a South African Payday Loan Application with a modern, dynamic, and clean UI that builds on the structural concept from image, but tailored for the specific data and regulatory fields required for a payday loan in South Africa.

The page should have a header with a deep blue-to-emerald gradient inspired by image that includes a navigation bar with 'Home' and 'Compare Loans' on the left, and a prominent 'LOGIN' button on the right. Below the nav is the main title 'Apply for a Payday Loan' and a short, encouraging subtitle.

The primary interaction will be a dynamic, multi-panel calculator card, based on the layout of image. This card is split into two sections:

The left section (the interactive 'input' area) will use a light white background.

It has two tabs: 'SHORT TERM LOANS' (selected by default).

Below the tabs, the text 'Use the slider to calculate your loan' is present.

There are four key detailed sliders/controls, each with a range and current value display inspired by attached:

'Loan Amount': R100 to R1 000 (R50 increments). Current value displayed dynamically with a dropdown.

'Term': 1 day to 30 days. Current value display with a dynamic dropdown. It also has a 'DAYS' / 'MONTH' toggle switch. but because it a pay day loan, the client must pay in the same month meaning that its only up one  month to repay the loan. 

'Repayment Frequency': Radio buttons (Monthly).

The right section (the dynamic 'summary' panel) is a dark blue-to-emerald gradient panel that has high contrast and clean text, copying the style from image. It must show:

Title 'Total Repayment'

Large dynamic numeric amount display (the calculated final payment).

List of calculated dynamic items (each with a dynamic R value):

'Initiation Fee'

'Service Fee'

'Interest'

A prominent, neon-green 'CONTINUE' button.

When the 'CONTINUE' button is clicked, the calculator panel transitions (perhaps by sliding out and a new card sliding in) into a comprehensive multi-step application form with dynamic/conditional logic:

Step 2: Personal & Identity Details (with Conditional Logic)

Dynamic fields: Full Name, SA ID Number (validate for 13 numeric digits).

Marital Status dropdown: 'Single', 'Married In Community of Property', 'Married Out of Community of Property', 'Divorced/Widowed'.

CONDITIONAL LOGIC: If 'Married In Community of Property' is selected, a new mandatory checkbox is revealed with the text: 'I confirm I have my spouse’s written consent to enter into this credit agreement as legally required.'

Input fields: Physical Address (Street, Suburb, City, Postal Code).

Step 3: Employment & Income Details (with Conditional Logic)

Employment Status dropdown: 'Employed Full-Time', 'Employed Part-Time', 'Contract', 'Self-Employed', 'Unemployed'.

CONDITIONAL LOGIC: If 'Unemployed' is selected, the form immediately prevents progression, displaying a professional styled message: 'We apologize, but under National Credit Regulator guidelines, we require a steady income source to process a short-term payday loan.'

Input fields: Employer Name, Employer Contact Number.

Gross and Net Monthly Salary (numeric inputs).

Next Pay Date (Date picker component).

Step 4: Banking & Secure Verification (with Multi-Document Upload)

Bank Name dropdown (major SA banks like Standard Bank, FNB, Absa, Nedbank, Capitec, TymeBank).

Account Number and Account Type dropdown ('Savings', 'Cheque', 'Current').

Three secure document upload zones (drag-and-drop format) for:

A copy of your SA ID document.

3 latest consecutive months’ bank statements.

Your latest payslip.

A mandatory checkbox for DebiCheck authorization: 'I authorise this lender to register a DebiCheck debit order against my account for the repayment amount on my specified pay date.'

A progress bar should track the user through the four steps at the top of the form area (Loan calculator -> Personal Info -> Employment Details -> Bank Verification). The final state, after submission, should be a clean, positive 'Application Pending Review' success screen that lets them know an automated credit check is being performed and a DebiCheck link has been sent to their phone."

Create a tap on the dashboard called my loans, it must have the user's current and pasted loans. so its going to be your new, pending, approved/decline status, paid and unpaid loan history. 

the rules are:

clients can only borrow up to R1000. a client can only borrow up to the mentioned per month meaning that they can apply multiple times as long as it does not exceed R1000 new loan for the current month. remember that its a pay day loan that is paid at the end of the same month so make the forms make sense. the interest rate of the loan is 25%.

i want the dashboard to allow the user to easily apply for loans once registered so after the client uses the slide to calculate the loan the must be a apply now button that will pop up a short form to confirm the loan. the form must ask for the client to confirm the registered information and upload the latest payslip and bank Statement and confirm the banking details, the form must allow the client to easiliy apply and get notified in real time on their dashboard of their loan status.

there must be an admin dashboard where admin controls everything like approving and declining loans so please create a very comprehensive admin dashboard. the client dashboard must also be very comprehensive.

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://staff-credit-loans.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4356e87d-12d5-4151-9293-5935f31417a2).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## 📧 Email Notifications

**All loan applications are automatically sent to: ericmnisi856@gmail.com**

The email notification includes:
- Complete applicant details (name, ID, contact info)
- Loan details (amount, interest, fees, repayment date)
- Banking and income information
- Employment details
- Note about uploaded documents

**Setup Required**: To enable email notifications, follow the complete guide in [SETUP_EMAIL_NOTIFICATIONS.md](./SETUP_EMAIL_NOTIFICATIONS.md)

**Quick Setup Summary**:
1. Deploy the Supabase Edge Function
2. Get a Resend API key (free tier available)
3. Set up a Database Webhook in Supabase Dashboard

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
