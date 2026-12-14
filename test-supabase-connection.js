// Test Supabase Connection
// Run this with: node test-supabase-connection.js

const SUPABASE_URL = "https://uvxwbptgsisjqqxsjqab.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InV2eHdicHRnc2lzanFxeHNqcWFiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTcyMzUxOTQsImV4cCI6MjExMjgxMTE5NH0.HiCzBzqFNY7iD0wpqck4sFr99swRn6Qh0kwTsp3aoo4";

console.log("Testing Supabase connection...\n");
console.log("URL:", SUPABASE_URL);
console.log("Key:", SUPABASE_KEY.substring(0, 20) + "...\n");

// Test 1: Check if URL is reachable
fetch(SUPABASE_URL + "/rest/v1/", {
  headers: {
    'apikey': SUPABASE_KEY,
    'Authorization': `Bearer ${SUPABASE_KEY}`
  }
})
.then(response => {
  console.log("✅ Connection successful!");
  console.log("Status:", response.status);
  console.log("Status Text:", response.statusText);
  return response.text();
})
.then(data => {
  console.log("\nResponse:", data);
  
  // Test 2: Try to query user_roles table
  console.log("\n\nTesting database query...");
  return fetch(SUPABASE_URL + "/rest/v1/user_roles?select=*&limit=1", {
    headers: {
      'apikey': SUPABASE_KEY,
      'Authorization': `Bearer ${SUPABASE_KEY}`
    }
  });
})
.then(response => {
  console.log("Query Status:", response.status);
  return response.json();
})
.then(data => {
  console.log("Query Result:", data);
  console.log("\n✅ Database is accessible!");
})
.catch(error => {
  console.error("\n❌ ERROR:", error.message);
  console.error("\nPossible issues:");
  console.error("1. Supabase project is paused or deleted");
  console.error("2. API key is incorrect");
  console.error("3. Network/firewall blocking connection");
  console.error("4. CORS issues (check browser console)");
});
