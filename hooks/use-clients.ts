"use client";

import { useQuery } from "@tanstack/react-query";

import type { Client } from "@/types/domain";

export function useClients(initialData: Client[]) {
  return useQuery({
    queryKey: ["clients"],
    queryFn: async () => {
      const response = await fetch("/api/clients");
      if (!response.ok) throw new Error("Failed to load clients");
      return (await response.json()) as Client[];
    },
    initialData,
  });
}
