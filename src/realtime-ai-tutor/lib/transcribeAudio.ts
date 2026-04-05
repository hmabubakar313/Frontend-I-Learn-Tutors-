import { supabase } from "@rai/integrations/supabase/client";

/**
 * Sends recorded audio to ElevenLabs STT via Supabase (bypasses Chrome Web Speech / Google).
 */
export async function transcribeAudioBlob(blob: Blob): Promise<string> {
  const buffer = await blob.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]!);
  }
  const audioBase64 = btoa(binary);

  const { data, error } = await supabase.functions.invoke<{
    text?: string;
    error?: string;
  }>("transcribe-audio", {
    body: { audioBase64, mimeType: blob.type || "audio/webm" },
  });

  if (error) {
    throw new Error(error.message || "Transcription request failed");
  }
  if (data && typeof data === "object" && "error" in data && data.error) {
    throw new Error(String(data.error));
  }
  const text =
    data && typeof data === "object" && typeof data.text === "string"
      ? data.text
      : "";
  return text.trim();
}
