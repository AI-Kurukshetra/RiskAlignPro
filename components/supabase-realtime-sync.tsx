"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useQueryClient } from "@tanstack/react-query";

import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";

export function SupabaseRealtimeSync() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const refreshTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured()) {
      return;
    }

    const supabase = createSupabaseBrowserClient();
    const channel = supabase
      .channel("riskalign-live-sync")
      .on(
        "postgres_changes",
        { event: "*", schema: "public" },
        () => {
          queryClient.invalidateQueries({ queryKey: ["clients"] });
          queryClient.invalidateQueries({ queryKey: ["portfolios"] });

          if (refreshTimerRef.current) {
            window.clearTimeout(refreshTimerRef.current);
          }

          refreshTimerRef.current = window.setTimeout(() => {
            router.refresh();
          }, 300);
        },
      )
      .subscribe();

    return () => {
      if (refreshTimerRef.current) {
        window.clearTimeout(refreshTimerRef.current);
      }

      void supabase.removeChannel(channel);
    };
  }, [queryClient, router]);

  return null;
}
