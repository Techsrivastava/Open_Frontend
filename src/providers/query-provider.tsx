import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { ReactQueryDevtools } from "@tanstack/react-query-devtools"

// Create a client with optimized defaults
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // 5 minutes
      gcTime: 10 * 60 * 1000, // 10 minutes (formerly cacheTime)
      refetchOnWindowFocus: false,
      refetchOnMount: false,
      retry: (failureCount, error) => {
        // Don't retry on 4xx errors
        if (
          typeof error === "object" &&
          error !== null &&
          "response" in error &&
          typeof (error as any).response?.status === "number" &&
          (error as any).response.status >= 400 &&
          (error as any).response.status < 500
        ) {
          return false
        }
        return failureCount < 2
      },
    },
  },
})

export const QueryProvider = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {import.meta.env.DEV && <ReactQueryDevtools initialIsOpen={false} />}
    </QueryClientProvider>
  )
}

export default QueryProvider

// Add the following declaration to fix the ImportMeta.env type error
declare global {
  interface ImportMetaEnv {
    readonly DEV: boolean
    // add other env variables here if needed
  }

  interface ImportMeta {
    readonly env: ImportMetaEnv
  }
}
