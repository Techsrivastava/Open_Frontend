"use client"

import { useEffect } from "react"
import { useQueryClient } from "@tanstack/react-query"
// Ensure the correct path and export for packageSections
import { packageSections } from "../services/fapi"

// Hook to prefetch featured packages data
export const usePrefetchPackages = () => {
  const queryClient = useQueryClient()

  useEffect(() => {
    // Prefetch featured packages on app load
    queryClient.prefetchQuery({
      queryKey: ["featured-packages"],
      queryFn: async () => {
        const res = await packageSections.getFeatured()
        return res.data || []
      },
      staleTime: 5 * 60 * 1000,
    })
  }, [queryClient])
}
