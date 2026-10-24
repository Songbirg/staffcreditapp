/**
 * Test script for email notification edge function
 * 
 * Usage:
 * 1. Make sure your edge function is deployed
 * 2. Get your SUPABASE_ANON_KEY from .env file
 * 3. Run: node test-email-notification.js
 */

const SUPABASE_URL = "https://nnmmccdlvifrptxdvzwu.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_ANON_KEY_HERE"; // Replace with your actual key from .env

const testPayload = {
  record: {
    id: "test-123",
    user_id: "test-user-456",
    principal: 500,
    term_days: 30,
    initiation_fee: 50,
    service_fee: 25,
    interest: 125,
    total_repayment: 700,
    repayment_date: "2026-09-30",
    status: "pending",
    created_at: new Date().toISOString(),
  }
};

async function testEmailNotification() {
  console.log("🧪 Testing email notification...\n");
  
  try {
    const response = await fetch(`${SUPABASE_URL}/functions/v1/send-loan-notification`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify(testPayload),
    });

    console.log("Response status:", response.status);
    
    const data = await response.json();
    console.log("Response data:", JSON.stringify(data, null, 2));

    if (response.ok) {
      console.log("\n✅ SUCCESS! Check ericmnisi856@gmail.com for the test email.");
    } else {
      console.log("\n❌ FAILED! Check the response above for errors.");
    }
  } catch (error) {
    console.error("❌ Error:", error.message);
  }
}

// Run the test
testEmailNotification();
