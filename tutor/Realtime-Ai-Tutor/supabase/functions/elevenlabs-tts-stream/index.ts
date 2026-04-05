import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Expose-Headers": "X-TTS-Provider",
};

const OPENAI_VOICE_BY_ELEVENLABS_VOICE: Record<string, string> = {
  EXAVITQu4vr4xnSDxMaL: "shimmer",
  Xb7hH8MSUJpSbSDYk0k2: "nova",
  JBFqnCBsd6RMkjVDRZzb: "echo",
  onwK4e9ZLuTAKqWW03F9: "onyx",
  FGY2WhTYpPnrIDTdsKH5: "alloy",
};

const OPENAI_VOICES = new Set([
  "alloy", "ash", "ballad", "coral", "echo", "fable",
  "nova", "onyx", "sage", "shimmer",
]);

const resolveFallbackVoice = (requestedVoiceId?: string, requestedVoice?: string) => {
  if (requestedVoice && OPENAI_VOICES.has(requestedVoice)) return requestedVoice;
  if (requestedVoiceId && OPENAI_VOICE_BY_ELEVENLABS_VOICE[requestedVoiceId]) {
    return OPENAI_VOICE_BY_ELEVENLABS_VOICE[requestedVoiceId];
  }
  return "alloy";
};

const streamResponse = (body: ReadableStream<Uint8Array> | null, provider: string) =>
  new Response(body, {
    headers: {
      ...corsHeaders,
      "Content-Type": "audio/pcm",
      "Transfer-Encoding": "chunked",
      "X-TTS-Provider": provider,
    },
  });

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { text, voiceId, fallbackVoice, preferProvider } = await req.json();
    const ELEVENLABS_API_KEY = Deno.env.get("ELEVENLABS_API_KEY");
    const OPENAI_API_KEY = Deno.env.get("OPENAI_API_KEY");

    if (!text || text.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: "No text provided" }),
        { status: 400, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const VOICE_ID = voiceId || "pFZP5JQG7iQjIQuC4Bku";
    const openAIVoice = resolveFallbackVoice(VOICE_ID, fallbackVoice);

    console.log("Streaming TTS request:", {
      elevenLabsVoiceId: VOICE_ID,
      fallbackVoice: openAIVoice,
      textLength: text.length,
      preferProvider: preferProvider || "none",
    });

    // If client has locked to openai, skip ElevenLabs entirely
    if (preferProvider === "openai") {
      if (!OPENAI_API_KEY) {
        return new Response(
          JSON.stringify({ error: "No TTS provider available" }),
          { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      console.log("Using locked provider: openai", { voice: openAIVoice });
      const openAIResponse = await fetch("https://api.openai.com/v1/audio/speech", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENAI_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini-tts",
          voice: openAIVoice,
          input: text,
          response_format: "pcm",
        }),
      });
      if (!openAIResponse.ok) {
        const errorText = await openAIResponse.text();
        console.error("OpenAI TTS error:", openAIResponse.status, errorText);
        return new Response(
          JSON.stringify({ error: `TTS error: ${openAIResponse.status}` }),
          { status: openAIResponse.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
        );
      }
      return streamResponse(openAIResponse.body, "openai");
    }

    // Try ElevenLabs first (unless locked to openai above)
    if (ELEVENLABS_API_KEY && preferProvider !== "openai") {
      const elevenLabsResponse = await fetch(
        `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}/stream?output_format=pcm_24000`,
        {
          method: "POST",
          headers: {
            "xi-api-key": ELEVENLABS_API_KEY,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            text,
            model_id: "eleven_turbo_v2_5",
            voice_settings: {
              stability: 0.5,
              similarity_boost: 0.75,
              style: 0.4,
              use_speaker_boost: true,
            },
          }),
        }
      );

      if (elevenLabsResponse.ok) {
        return streamResponse(elevenLabsResponse.body, "elevenlabs");
      }

      const errorText = await elevenLabsResponse.text();
      console.error("ElevenLabs API error:", elevenLabsResponse.status, errorText);
    } else if (!ELEVENLABS_API_KEY) {
      console.warn("ELEVENLABS_API_KEY is not configured; using fallback provider");
    }

    // Fallback to OpenAI
    if (!OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not configured for TTS fallback");
      return new Response(
        JSON.stringify({ error: "No TTS provider available" }),
        { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    console.warn("Falling back to OpenAI PCM TTS", { voice: openAIVoice });

    const openAIResponse = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice: openAIVoice,
        input: text,
        response_format: "pcm",
      }),
    });

    if (!openAIResponse.ok) {
      const errorText = await openAIResponse.text();
      console.error("OpenAI TTS fallback error:", openAIResponse.status, errorText);
      return new Response(
        JSON.stringify({ error: `Fallback TTS error: ${openAIResponse.status}` }),
        { status: openAIResponse.status, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    return streamResponse(openAIResponse.body, "openai");
  } catch (error: unknown) {
    console.error("TTS stream error:", error);
    const message = error instanceof Error ? error.message : "Unknown error";
    return new Response(
      JSON.stringify({ error: message }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
