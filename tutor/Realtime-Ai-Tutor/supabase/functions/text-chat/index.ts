import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const normalizeTextContent = (value: unknown): string => {
  if (typeof value === "string") {
    return value.trim();
  }

  if (Array.isArray(value)) {
    return value
      .map((item) => {
        if (typeof item === "string") return item;
        if (item && typeof item === "object") {
          const record = item as Record<string, unknown>;
          if (typeof record.text === "string") return record.text;
          if (typeof record.content === "string") return record.content;
        }
        return "";
      })
      .filter(Boolean)
      .join("\n")
      .trim();
  }

  if (value && typeof value === "object") {
    const record = value as Record<string, unknown>;
    if (typeof record.text === "string") return record.text.trim();
    if (typeof record.content === "string") return record.content.trim();
  }

  return "";
};

// Strip whiteboard markers from history messages to reduce payload size
const stripWhiteboardFromHistory = (content: string): string => {
  const wbStart = content.indexOf("[WHITEBOARD_START]");
  if (wbStart === -1) return content;
  const wbEnd = content.indexOf("[WHITEBOARD_END]");
  if (wbEnd === -1) return content.substring(0, wbStart).trim() + "\n[Whiteboard content was shown to student]";
  return (
    content.substring(0, wbStart).trim() +
    "\n[Whiteboard content was shown to student]" +
    content.substring(wbEnd + "[WHITEBOARD_END]".length).trim()
  );
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      console.error("LOVABLE_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "AI backend not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const { messages, systemPrompt } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return new Response(
        JSON.stringify({ error: "messages array is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.log("Text chat request:", {
      messageCount: messages.length,
      hasSystemPrompt: !!systemPrompt,
    });

    const openAIMessages: { role: string; content: string }[] = [];

    if (systemPrompt) {
      openAIMessages.push({ role: "system", content: systemPrompt });
    }

    for (const msg of messages) {
      const role = msg.role === "model" ? "assistant" : "user";
      let content = "";
      if (msg.parts && Array.isArray(msg.parts)) {
        content = msg.parts
          .filter((p: any) => typeof p.text === "string")
          .map((p: any) => p.text)
          .join("\n");
      } else if (typeof msg.content === "string") {
        content = msg.content;
      }
      if (content) {
        // Strip whiteboard content from prior assistant messages to reduce payload
        const cleaned = role === "assistant" ? stripWhiteboardFromHistory(content) : content;
        openAIMessages.push({ role, content: cleaned });
      }
    }

    const response = await fetch(
      "https://ai.gateway.lovable.dev/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${LOVABLE_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "google/gemini-3-flash-preview",
          messages: openAIMessages,
          max_tokens: 1200,
          temperature: 0.7,
        }),
      }
    );

    if (!response.ok) {
      const err = await response.text();
      console.error("AI gateway error:", response.status, err);

      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: "Rate limit exceeded. Please wait a moment and try again." }),
          { status: 429, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: "AI credits exhausted. Please add funds in Settings → Workspace → Usage." }),
          { status: 402, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }

      return new Response(
        JSON.stringify({ error: `AI error: ${response.status}` }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

     const data = await response.json();
     const text =
       normalizeTextContent(data?.choices?.[0]?.message?.content) ||
       normalizeTextContent(data?.choices?.[0]?.text) ||
       normalizeTextContent(data?.output_text) ||
       "I'm sorry, I couldn't generate a response.";

    console.log("AI response length:", text.length);

    return new Response(JSON.stringify({ text }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (error: unknown) {
    console.error("Text chat error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
