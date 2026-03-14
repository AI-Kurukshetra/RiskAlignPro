export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "",
  serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY ?? "",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
};

function hasRealValue(value: string) {
  return Boolean(
    value &&
      !value.includes("your-project") &&
      !value.includes("your-anon-key") &&
      !value.includes("your-service-role-key"),
  );
}

export function isSupabaseConfigured() {
  return hasRealValue(env.supabaseUrl) && hasRealValue(env.supabaseAnonKey);
}
