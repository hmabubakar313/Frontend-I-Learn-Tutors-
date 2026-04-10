import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ThemeProvider } from "next-themes";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/pages/ai-tutor/AiTutorIndex";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, refetchOnWindowFocus: false },
  },
});

/**
 * Full Realtime AI Tutor session UI, embedded in the main app modal.
 */
export function RealtimeAiTutorApp() {
  return (
    <div className="ai-tutor-root flex h-[95vh] w-full max-w-[98vw] flex-col overflow-hidden rounded-xl border border-border shadow-2xl">
      <ThemeProvider
        attribute="class"
        defaultTheme="light"
        enableSystem={false}
        forcedTheme="light"
      >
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
