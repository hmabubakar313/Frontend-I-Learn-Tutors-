/**
 * AI Tutor Page – wraps the realtime-ai-tutor feature inside the main app.
 *
 * The realtime-ai-tutor module needs:
 *  • TooltipProvider (Radix)
 *  • Toaster (shadcn/ui toast)
 *  • Sonner toaster
 *
 * We provide them here so the main App layout is not affected.
 */

import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "@/pages/ai-tutor/AiTutorIndex";

export default function AiTutorPage() {
  return (
    <TooltipProvider>
      <Toaster />
      <Sonner />
      {/* Full-screen container that isolates the AI tutor from the main app layout */}
      <div className="ai-tutor-root h-screen w-screen overflow-hidden">
        <Index />
      </div>
    </TooltipProvider>
  );
}

// React Router v6 lazy() requires a named `Component` export
export { AiTutorPage as Component };
