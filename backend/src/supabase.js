const { createClient } = require("@supabase/supabase-js");
const url = process.env.SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Supabase is not configured. Set backend/.env with SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.");
  process.exit(1);
}
if (!url.startsWith("https://") || !url.includes(".supabase.co")) {
  console.error("Invalid SUPABASE_URL. Use https://YOUR_PROJECT_ID.supabase.co (not your local API URL).");
  process.exit(1);
}
const supabase = createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } });
module.exports = supabase;