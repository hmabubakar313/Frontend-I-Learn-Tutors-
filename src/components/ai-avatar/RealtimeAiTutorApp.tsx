import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@rai/components/ui/tooltip";
import { Toaster } from "@rai/components/ui/toaster";
import { Toaster as Sonner } from "@rai/components/ui/sonner";
import Index from "@rai/pages/Index";

import "@/realtime-ai-tutor/embed.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

/**
 * Full Realtime AI Tutor session UI (from tutor/Realtime-Ai-Tutor), embedded in the main app modal.
 */
export function RealtimeAiTutorApp() {
  return (
    <div className="realtime-ai-tutor-scope flex h-[min(85vh,900px)] w-full max-w-6xl flex-col overflow-hidden rounded-xl border border-border shadow-2xl">
      <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} forcedTheme="light">
        <QueryClientProvider client={queryClient}>
          <TooltipProvider>
            <Toaster />
            <Sonner />
            <div className="min-h-0 min-w-0 flex-1 overflow-auto">
              <Index />
            </div>
          </TooltipProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </div>
  );
}
