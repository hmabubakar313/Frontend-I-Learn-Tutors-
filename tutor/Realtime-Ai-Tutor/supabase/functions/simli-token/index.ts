import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const SIMLI_API_KEY = Deno.env.get("SIMLI_API_KEY");

    if (!SIMLI_API_KEY) {
      console.error("SIMLI_API_KEY is not configured");
      return new Response(
        JSON.stringify({ error: "SIMLI_API_KEY is not configured" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = req.method === "POST" ? await req.json().catch(() => ({})) : {};
    const {
      faceId,
      handleSilence = true,
      maxSessionLength = 3600,
      maxIdleTime = 600,
      model = "fasttalk",
    } = body ?? {};

    if (!faceId || typeof faceId !== "string") {
      return new Response(
        JSON.stringify({ error: "faceId is required" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const simliRes = await fetch("https://api.simli.ai/compose/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-simli-api-key": SIMLI_API_KEY,
      },
      body: JSON.stringify({
        faceId,
        handleSilence,
        maxSessionLength,
        maxIdleTime,
        model,
      }),
    });

    const responseText = await simliRes.text();
    if (!simliRes.ok) {
      console.error("Simli compose/token failed:", simliRes.status, responseText);
      return new Response(
        JSON.stringify({ error: "Failed to create avatar session", details: responseText }),
        { status: simliRes.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const data = JSON.parse(responseText);
    const sessionToken = data?.session_token;

    if (!sessionToken) {
      return new Response(
        JSON.stringify({ error: "No session_token returned" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return new Response(
      JSON.stringify({ sessionToken }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({ error: error instanceof Error ? error.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
