// Follow this setup guide to integrate the Deno language server with your editor:
// https://deno.land/manual/getting_started/setup_your_environment
// This enables autocomplete, go to definition, etc.

// Setup type definitions for built-in Supabase Runtime APIs
import "jsr:@supabase/functions-js/edge-runtime.d.ts"

const MAKE_WEBHOOK_URL = Deno.env.get("MAKE_WEBHOOK_URL")!;

Deno.serve(async (req) => {
  try {
    const { record } = await req.json();

    // Forward the loan application data to your Make webhook
    const response = await fetch(MAKE_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        event_type: "insert",
        table: "loan_applications",
        data: record,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Make webhook error: ${error}`);
    }

    return new Response(
      JSON.stringify({ success: true, message: "Webhook sent to Make" }),
      { headers: { "Content-Type": "application/json" } },
    );
  } catch (error) {
    console.error("Error sending to Make webhook:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { "Content-Type": "application/json" }, status: 500 },
    );
  }
});

/* To invoke locally:

  1. Run `supabase start` (see: https://supabase.com/docs/reference/cli/supabase-start)
  2. Set your Make webhook URL as an environment variable
  3. Make an HTTP request:

  curl -i --location --request POST 'http://127.0.0.1:54321/functions/v1/send-to-make-webhook' \
    --header 'Authorization: Bearer YOUR_ANON_KEY' \
    --header 'Content-Type: application/json' \
    --data '{"record":{"id":"test","user_id":"test_user","principal":500}}'

*/
