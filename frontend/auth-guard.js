(async () => {
  const config = window.APP_CONFIG || {};
  if (!window.supabase || !config.SUPABASE_URL || !config.SUPABASE_ANON_KEY ||
      config.SUPABASE_URL.includes("YOUR_PROJECT") || config.SUPABASE_ANON_KEY.includes("YOUR_")) {
    document.body.innerHTML = '<main style="padding:40px;font-family:Arial"><h2>Supabase setup required</h2><p>Copy config.js.example to config.js and add your Supabase Project URL and Publishable/anon key.</p></main>';
    return;
  }
  const client = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  window.supabaseClient = client;
  const {data,error} = await client.auth.getSession();
  if (error || !data.session) { location.replace("login.html"); return; }
  window.currentSession = data.session;
  const userLabel = document.getElementById("signedInAs");
  if (userLabel) userLabel.textContent = data.session.user.email || "";
  document.getElementById("logoutBtn")?.addEventListener("click", async () => {
    const {error: logoutError} = await client.auth.signOut();
    if (logoutError) { alert(logoutError.message); return; }
    location.replace("login.html");
  });
  window.authReady = true;
  window.dispatchEvent(new Event("freshcart-auth-ready"));
})();