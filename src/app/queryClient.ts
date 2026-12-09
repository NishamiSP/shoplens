// One QueryClient for the whole app: it owns the cache of server data.
import { QueryClient } from '@tanstack/react-query';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // Data counts as fresh for 30 seconds. Within that window, revisiting a
      // page or reopening a product reads from the cache with no request.
      // After it, the cache is still shown instantly and refreshed in the
      // background (on mount, window focus or reconnect).
      staleTime: 30_000,
      // Left at the library defaults on purpose (they are what the checklist
      // measures): retry: 3, refetchOnWindowFocus: true, refetchOnReconnect: true.
    },
  },
});
