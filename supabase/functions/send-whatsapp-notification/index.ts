import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const WHATSAPP_API_URL = "https://graph.facebook.com/v18.0";
const WHATSAPP_ACCESS_TOKEN = Deno.env.get("WHATSAPP_ACCESS_TOKEN");
const WHATSAPP_PHONE_NUMBER_ID = Deno.env.get("WHATSAPP_PHONE_NUMBER_ID");
const ADMIN_PHONE_NUMBER = "27621651746"; // Admin's WhatsApp number

serve(async (req) => {
  try {
    const { record } = await req.json();

    // Fetch user profile for personalization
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
    const formatZAR = (amount: number) => `R${amount.toLocaleString("en-ZA", { minimumFractionDigits: 2 })}`;

    // Build simple WhatsApp message
    const message = `🎯 *NEW APPLICATION*

Client: ${profile?.full_name || ""} ${profile?.surname || ""}
Amount: ${formatZAR(record.principal)}
Term: ${record.term_days} days
Repayment: ${formatZAR(record.total_repayment)}
Date: ${new Date(record.repayment_date).toLocaleDateString("en-ZA")}

View in dashboard to review.`;

    // Send WhatsApp message via Facebook Graph API
    const response = await fetch(`${WHATSAPP_API_URL}/${WHATSAPP_PHONE_NUMBER_ID}/messages`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${WHATSAPP_ACCESS_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to: ADMIN_PHONE_NUMBER,
        type: "text",
        text: {
          body: message,
        },
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`WhatsApp API error: ${error}`);
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { "Content-Type": "application/json" },
      status: 200,
    });
  } catch (error) {
    console.error("Error sending WhatsApp notification:", error);
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { "Content-Type": "application/json" },
      status: 500,
    });
  }
});
