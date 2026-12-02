(() => {
  const config = window.APP_CONFIG || {};
  if (!window.supabase || !config.SUPABASE_URL || !config.SUPABASE_ANON_KEY ||
      config.SUPABASE_URL.includes("YOUR_PROJECT") || config.SUPABASE_ANON_KEY.includes("YOUR_")) {
    document.addEventListener("DOMContentLoaded", () => {
      const msg = document.getElementById("authMessage");
      if (msg) { msg.textContent = "Set your Supabase URL and Publishable/anon key in frontend/config.js first."; msg.classList.add("error"); }
    });
    return;
  }
  const client = window.supabase.createClient(config.SUPABASE_URL, config.SUPABASE_ANON_KEY);
  window.supabaseClient = client;
  const page = location.pathname.endsWith("login.html") || location.pathname === "/";
  if (!page) return;

  const form = document.getElementById("authForm");
  const title = document.getElementById("authTitle");
  const subtitle = document.getElementById("authSubtitle");
  const nameField = document.getElementById("nameField");
  const nameInput = document.getElementById("name");
  const password = document.getElementById("password");
  const submit = document.getElementById("submitBtn");
  const message = document.getElementById("authMessage");
  const switchBtn = document.getElementById("switchMode");
  const switchText = document.getElementById("switchText");
  let mode = "login";

  client.auth.getSession().then(({data}) => {
    if (data.session && page) location.replace("index.html");
  });

  switchBtn.addEventListener("click", () => {
    mode = mode === "login" ? "signup" : "login";
    const signup = mode === "signup";
    title.textContent = signup ? "Create account" : "Welcome back";
    subtitle.textContent = signup ? "Sign up to start shopping." : "Log in to continue shopping.";
    nameField.classList.toggle("hidden", !signup);
    nameInput.required = signup;
    password.autocomplete = signup ? "new-password" : "current-password";
    submit.textContent = signup ? "Create account" : "Log in";
    switchText.textContent = signup ? "Already have an account?" : "New to FreshCart?";
    switchBtn.textContent = signup ? "Log in" : "Create an account";
    message.textContent = "";
    message.classList.remove("error");
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submit.disabled = true;
    message.classList.remove("error");
    message.textContent = mode === "signup" ? "Creating your account..." : "Logging in...";
    const email = document.getElementById("email").value.trim();
    const pass = password.value;
    try {
      if (mode === "signup") {
        const {data,error} = await client.auth.signUp({
          email, password: pass,
          options: { data: { full_name: nameInput.value.trim() }, emailRedirectTo: location.origin + "/login.html" }
        });
        if (error) throw error;
        if (data.session) location.replace("index.html");
        else message.textContent = "Account created. Check your email to confirm your address, then log in.";
      } else {
        const {error} = await client.auth.signInWithPassword({email,password:pass});
        if (error) throw error;
        location.replace("index.html");
      }
    } catch (error) {
      message.textContent = error.message || "Authentication failed.";
      message.classList.add("error");
    } finally { submit.disabled = false; }
  });
})();