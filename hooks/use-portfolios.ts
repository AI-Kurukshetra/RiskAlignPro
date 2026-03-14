"use client";

import { useQuery } from "@tanstack/react-query";

export function usePortfolios<T>(initialData: T) {
  return useQuery({
    queryKey: ["portfolios"],
    queryFn: async () => {
      const response = await fetch("/api/portfolios");
      if (!response.ok) throw new Error("Failed to load portfolios");
      return (await response.json()) as T;
    },
    initialData,
  });
}
