// Supabase configuration for live content and /admin authentication.
// 1. Create a Supabase project and run supabase/schema.sql in the SQL editor.
// 2. Create an admin user in Authentication -> Users (email + password).
// 3. Paste your Project URL and public anon key below, then run `npm run build`.
// Leave url/anonKey empty to use the built-in content and /admin local demo mode.
window.EE_SUPABASE = {
  url: "",
  anonKey: "",
  bucket: "site-assets",
  localPassphrase: "cet-ee-admin", // UI lock for local/demo mode only — not real security
};
