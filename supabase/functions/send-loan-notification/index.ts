import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const MAILGUN_API_KEY = Deno.env.get("MAILGUN_API_KEY");
const MAILGUN_DOMAIN = Deno.env.get("MAILGUN_DOMAIN");
const NOTIFICATION_EMAIL = "ericmnisi856@gmail.com";
const SENDER_EMAIL = `applications@${MAILGUN_DOMAIN}`;

serve(async (req) => {
  try {
    const { record } = await req.json();

    // Fetch user profile details
    const supabaseUrl = Deno.env.get("SUPABASE_URL")!;
    const supabaseServiceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const profileResponse = await fetch(`${supabaseUrl}/rest/v1/profiles?id=eq.${record.user_id}`, {
      headers: {
        apikey: supabaseServiceKey,
        Authorization: `Bearer ${supabaseServiceKey}`,
      },
    });

    const profiles = await profileResponse.json();
    const profile = profiles[0];

    // Format currency
    const formatZAR = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    // Compose email
    const emailHtml = `
<!DOCTYPE html>
<html>
<head>
  <style>
    body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
    .container { max-width: 600px; margin: 0 auto; padding: 20px; }
    .header { background: linear-gradient(135deg, #0f766e, #059669); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
    .content { background: #f9fafb; padding: 30px; border-radius: 0 0 10px 10px; }
    .info-box { background: white; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #10b981; }
    .info-row { display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid #e5e7eb; }
    .info-row:last-child { border-bottom: none; }
    .label { font-weight: bold; color: #6b7280; }
    .value { color: #111827; }
    .footer { text-align: center; padding: 20px; color: #6b7280; font-size: 12px; }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>New Loan Application</h1>
      <p>Application ID: ${record.id}</p>
    </div>
    <div class="content">
      <h2>Applicant Details</h2>
      <div class="info-box">
        <div class="info-row">
          <span class="label">Full Name:</span>
          <span class="value">${profile?.full_name || "N/A"} ${profile?.surname || ""}</span>
        </div>
        <div class="info-row">
          <span class="label">Email:</span>
          <span class="value">${profile?.email || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">ID Number:</span>
          <span class="value">${profile?.sa_id_number || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Employment:</span>
          <span class="value">${profile?.employment_status || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Employer:</span>
          <span class="value">${profile?.employer_name || "N/A"}</span>
        </div>
      </div>

      <h2>Loan Details</h2>
      <div class="info-box">
        <div class="info-row">
          <span class="label">Principal Amount:</span>
          <span class="value">${formatZAR(record.principal)}</span>
        </div>
        <div class="info-row">
          <span class="label">Interest:</span>
          <span class="value">${formatZAR(record.interest)}</span>
        </div>
        <div class="info-row">
          <span class="label">Initiation Fee:</span>
          <span class="value">${formatZAR(record.initiation_fee)}</span>
        </div>
        <div class="info-row">
          <span class="label">Service Fee:</span>
          <span class="value">${formatZAR(record.service_fee)}</span>
        </div>
        <div class="info-row">
          <span class="label"><strong>Total Repayment:</strong></span>
          <span class="value"><strong>${formatZAR(record.total_repayment)}</strong></span>
        </div>
        <div class="info-row">
          <span class="label">Term:</span>
          <span class="value">${record.term_days} days</span>
        </div>
        <div class="info-row">
          <span class="label">Repayment Date:</span>
          <span class="value">${new Date(record.repayment_date).toLocaleDateString("en-ZA")}</span>
        </div>
        <div class="info-row">
          <span class="label">Status:</span>
          <span class="value">${record.status.toUpperCase()}</span>
        </div>
      </div>

      <h2>Banking Details</h2>
      <div class="info-box">
        <div class="info-row">
          <span class="label">Bank:</span>
          <span class="value">${profile?.bank_name || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Account Number:</span>
          <span class="value">${profile?.account_number || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Account Type:</span>
          <span class="value">${profile?.account_type || "N/A"}</span>
        </div>
      </div>

      <h2>Income Details</h2>
      <div class="info-box">
        <div class="info-row">
          <span class="label">Gross Salary:</span>
          <span class="value">${profile?.gross_salary ? formatZAR(profile.gross_salary) : "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Net Salary:</span>
          <span class="value">${profile?.net_salary ? formatZAR(profile.net_salary) : "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Next Pay Date:</span>
          <span class="value">${profile?.next_pay_date ? new Date(profile.next_pay_date).toLocaleDateString("en-ZA") : "N/A"}</span>
        </div>
      </div>

      <h2>Contact Information</h2>
      <div class="info-box">
        <div class="info-row">
          <span class="label">Street:</span>
          <span class="value">${profile?.street || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Suburb:</span>
          <span class="value">${profile?.suburb || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">City:</span>
          <span class="value">${profile?.city || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Postal Code:</span>
          <span class="value">${profile?.postal_code || "N/A"}</span>
        </div>
        <div class="info-row">
          <span class="label">Employer Contact:</span>
          <span class="value">${profile?.employer_contact || "N/A"}</span>
        </div>
      </div>

      <p style="margin-top: 30px; padding: 15px; background: #fef3c7; border-radius: 8px; border-left: 4px solid #f59e0b;">
        <strong>Note:</strong> Supporting documents (ID, payslip, bank statement) have been uploaded to the system and can be accessed through the admin dashboard.
      </p>
    </div>
    <div class="footer">
      <p>This is an automated notification from Staff Credit Loan Management System</p>
      <p>Application received at ${new Date(record.created_at).toLocaleString("en-ZA")}</p>
    </div>
  </div>
</body>
</html>
    `;

    // Send email using Mailgun
    const emailResponse = await fetch(`https://api.mailgun.net/v3/${MAILGUN_DOMAIN}/messages`, {
      method: "POST",
      headers: {
        "Authorization": `Basic ${btoa(`api:${MAILGUN_API_KEY}`)}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        from: `Staff Credit <${SENDER_EMAIL}>`,
        to: NOTIFICATION_EMAIL,
        subject: `New Loan Application: ${formatZAR(record.principal)} - ${profile?.full_name || "Unknown"} ${profile?.surname || ""}`,
        html: emailHtml,
      }),
    });

    if (!emailResponse.ok) {
      const error = await emailResponse.text();
      throw new Error(`Mailgun API error: ${error}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error sending notification:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
});
