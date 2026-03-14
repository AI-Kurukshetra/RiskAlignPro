import { DEMO_ADVISOR_EMAIL, DEMO_ADVISOR_ID } from "@/lib/constants";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export type AdvisorContext = {
  advisorId: string;
  advisorEmail: string;
  authenticated: boolean;
};

export async function resolveAdvisorContext(): Promise<AdvisorContext> {
  if (!isSupabaseConfigured()) {
    return {
      advisorId: DEMO_ADVISOR_ID,
      advisorEmail: DEMO_ADVISOR_EMAIL,
      authenticated: false,
    };
  }

  const supabase = createSupabaseServerClient();
  const { data: authResult } = await supabase.auth.getUser();

  if (authResult.user?.id) {
    return {
      advisorId: authResult.user.id,
      advisorEmail: authResult.user.email ?? DEMO_ADVISOR_EMAIL,
      authenticated: true,
    };
  }

  const admin = createSupabaseAdminClient();
  const { data: firstAdvisor } = await admin
    .from("users")
    .select("id, email")
    .order("created_at", { ascending: true })
    .limit(1)
    .maybeSingle();

  if (firstAdvisor?.id) {
    return {
      advisorId: firstAdvisor.id,
      advisorEmail: firstAdvisor.email,
      authenticated: false,
    };
  }

  return {
    advisorId: DEMO_ADVISOR_ID,
    advisorEmail: DEMO_ADVISOR_EMAIL,
    authenticated: false,
  };
}
