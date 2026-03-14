import {
  createMockClient,
  deleteMockClient,
  getMockDb,
  updateMockClient,
} from "@/lib/mock-db";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { resolveAdvisorContext } from "@/services/advisor-context";
import type { Client } from "@/types/domain";

export async function listClients() {
  if (!isSupabaseConfigured()) {
    const db = await getMockDb();
    return db.clients;
  }

  const supabase = createSupabaseServerClient();
  const { advisorId } = await resolveAdvisorContext();

  const { data, error } = await supabase
    .from("clients")
    .select("*")
    .eq("advisor_id", advisorId)
    .order("created_at", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Client[];
}

export async function getClientById(clientId: string) {
  if (!isSupabaseConfigured()) {
    const db = await getMockDb();
    return db.clients.find((client) => client.id === clientId) ?? null;
  }

  const supabase = createSupabaseServerClient();
  const { data, error } = await supabase.from("clients").select("*").eq("id", clientId).single();

  if (error) return null;
  return data as Client;
}

export async function createClient(input: Pick<Client, "name" | "email" | "age">) {
  if (!isSupabaseConfigured()) {
    const { advisorId } = await resolveAdvisorContext();
    return createMockClient({
      ...input,
      advisor_id: advisorId,
    });
  }

  const { advisorId } = await resolveAdvisorContext();
  const supabase = createSupabaseAdminClient();
  const payload = {
    advisor_id: advisorId,
    ...input,
  };

  const { data, error } = await supabase.from("clients").insert(payload).select("*").single();

  if (error) throw error;
  return data as Client;
}

export async function editClient(clientId: string, input: Partial<Pick<Client, "name" | "email" | "age">>) {
  if (!isSupabaseConfigured()) {
    return updateMockClient(clientId, input);
  }

  const supabase = createSupabaseAdminClient();
  const { data, error } = await supabase
    .from("clients")
    .update(input)
    .eq("id", clientId)
    .select("*")
    .single();

  if (error) throw error;
  return data as Client;
}

export async function removeClient(clientId: string) {
  if (!isSupabaseConfigured()) {
    return deleteMockClient(clientId);
  }

  const supabase = createSupabaseAdminClient();
  const { error } = await supabase.from("clients").delete().eq("id", clientId);

  if (error) throw error;
  return true;
}
