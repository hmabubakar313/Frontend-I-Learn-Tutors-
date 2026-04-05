import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const GEMINI_MODEL = "gemini-3.1-flash-live-preview";
const GEMINI_WS_URL =
  "wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1beta.GenerativeService.BidiGenerateContent";

// Map OpenAI voice names → Gemini voice names
const VOICE_MAP: Record<string, string> = {
  shimmer: "Kore",
  alloy: "Aoede",
  echo: "Puck",
  ash: "Charon",
  ballad: "Fenrir",
  coral: "Kore",
  sage: "Aoede",
  verse: "Puck",
};

serve(async (req) => {
  const upgrade = req.headers.get("upgrade") || "";
  if (upgrade.toLowerCase() !== "websocket") {
    return new Response("Expected WebSocket upgrade", { status: 426 });
  }

  const apiKey = (Deno.env.get("GEMINI_API_KEY") ?? "").trim();
  if (!apiKey) {
    console.error("GEMINI_API_KEY is not configured");
    return new Response("Server configuration error", { status: 500 });
  }

  console.log("Gemini Live proxy starting", { keyLength: apiKey.length });

  const { socket: clientSocket, response } = Deno.upgradeWebSocket(req);

  let geminiSocket: WebSocket | null = null;
  let geminiConnected = false;
  let isGenerating = false;
  let currentResponseId: string | null = null;
  let currentItemId: string | null = null;
  let accumulatedTranscript = "";
  let proxyConnectedSent = false;

  // Buffer conversation items until response.create arrives
  let pendingItems: any[] = [];
  let pendingTimer: number | null = null;

  const sendToClient = (data: any) => {
    if (clientSocket.readyState === WebSocket.OPEN) {
      clientSocket.send(JSON.stringify(data));
    }
  };

  const sendProxyConnected = () => {
    if (proxyConnectedSent) return;
    proxyConnectedSent = true;
    sendToClient({ type: "proxy.openai_connected" });
  };

  const extractParts = (items: any[]): any[] => {
    const parts: any[] = [];
    for (const item of items) {
      if (item.item?.content) {
        for (const c of item.item.content) {
          if (c.type === "input_text" && c.text) {
            parts.push({ text: c.text });
          }
          if (c.type === "input_image" && c.image) {
            parts.push({
              inlineData: {
                mimeType: c.mimeType || "image/jpeg",
                data: c.image,
              },
            });
          }
        }
      }
    }
    return parts;
  };

  const connectToGemini = (config: any) => {
    if (geminiSocket && (geminiSocket.readyState === WebSocket.OPEN || geminiSocket.readyState === WebSocket.CONNECTING)) {
      console.log("Gemini socket already active, skipping duplicate connect");
      return;
    }

    const voice = config?.session?.voice || "shimmer";
    const instructions =
      config?.session?.instructions ||
      "You are a helpful AI teacher. Answer educational questions clearly and concisely.";
    const geminiVoice = VOICE_MAP[voice] || "Puck";

    console.log("Connecting to Gemini...", { voice, geminiVoice, model: GEMINI_MODEL });

    const wsUrl = `${GEMINI_WS_URL}?key=${apiKey}`;
    geminiSocket = new WebSocket(wsUrl);

    geminiSocket.onopen = () => {
      geminiConnected = true;
      console.log("Connected to Gemini, sending setup...");
      sendProxyConnected();

      const setup = {
        setup: {
          model: `models/${GEMINI_MODEL}`,
          generationConfig: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName: geminiVoice,
                },
              },
            },
          },
          systemInstruction: {
            parts: [{ text: instructions }],
          },
        },
      };

      geminiSocket!.send(JSON.stringify(setup));
    };

    geminiSocket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);

        // setupComplete → session.updated
        if (data.setupComplete !== undefined) {
          console.log("Gemini setup complete");
          sendProxyConnected();
          sendToClient({
            type: "session.created",
            session: { id: crypto.randomUUID() },
          });
          sendToClient({ type: "session.updated" });
          return;
        }

        // serverContent → response events
        if (data.serverContent) {
          const sc = data.serverContent;

          // Handle interruption
          if (sc.interrupted) {
            console.log("Gemini: user interrupted");
            if (isGenerating) {
              isGenerating = false;
              sendToClient({
                type: "response.done",
                response: { id: currentResponseId },
              });
              currentResponseId = null;
              currentItemId = null;
              accumulatedTranscript = "";
            }
            return;
          }

          // Model turn parts (audio + text)
          if (sc.modelTurn?.parts) {
            if (!isGenerating) {
              isGenerating = true;
              currentResponseId = crypto.randomUUID();
              currentItemId = crypto.randomUUID();
              accumulatedTranscript = "";
              sendToClient({
                type: "response.created",
                response: { id: currentResponseId },
              });
              sendToClient({
                type: "response.output_item.added",
                item: {
                  id: currentItemId,
                  type: "message",
                  role: "assistant",
                },
              });
            }

            for (const part of sc.modelTurn.parts) {
              // Audio chunk
              if (part.inlineData?.data) {
                sendToClient({
                  type: "response.audio.delta",
                  delta: part.inlineData.data,
                  item_id: currentItemId,
                  response_id: currentResponseId,
                });
              }
              // Text chunk (transcript alongside audio)
              if (typeof part.text === "string") {
                accumulatedTranscript += part.text;
                sendToClient({
                  type: "response.audio_transcript.delta",
                  delta: part.text,
                  item_id: currentItemId,
                  response_id: currentResponseId,
                });
              }
            }
          }

          // Turn complete
          if (sc.turnComplete) {
            console.log("Gemini: turn complete");
            if (isGenerating) {
              if (accumulatedTranscript) {
                sendToClient({
                  type: "response.audio_transcript.done",
                  transcript: accumulatedTranscript,
                  item_id: currentItemId,
                  response_id: currentResponseId,
                });
              }
              sendToClient({
                type: "response.audio.done",
                item_id: currentItemId,
              });
              sendToClient({
                type: "response.output_item.done",
                item: { id: currentItemId },
              });
              sendToClient({
                type: "response.done",
                response: { id: currentResponseId },
              });
              isGenerating = false;
              currentResponseId = null;
              currentItemId = null;
              accumulatedTranscript = "";
            }
          }
        }

        if (data.toolCallCancellation) {
          return;
        }

        // goAway → session expiry
        if (data.goAway) {
          console.log("Gemini goAway:", data.goAway);
          sendToClient({
            type: "proxy.openai_closed",
            code: 1000,
            reason: "Session expiring, reconnect needed",
          });
        }
      } catch (e) {
        console.error("Error processing Gemini message:", e);
      }
    };

    geminiSocket.onerror = (error) => {
      console.error("Gemini WebSocket error:", error);
      sendToClient({
        type: "proxy.error",
        message: "Gemini connection error",
      });
    };

    geminiSocket.onclose = (event) => {
      geminiConnected = false;
      console.log("Gemini connection closed:", event.code, event.reason);
      sendToClient({
        type: "proxy.openai_closed",
        code: event.code,
        reason: event.reason,
      });
      if (clientSocket.readyState === WebSocket.OPEN) {
        clientSocket.close();
      }
    };
  };

  clientSocket.onopen = () => {
    console.log("Client connected");
    sendToClient({
      type: "session.created",
      session: { id: crypto.randomUUID() },
    });
  };

  clientSocket.onmessage = (event) => {
    try {
      const data = JSON.parse(event.data);

      switch (data.type) {
        case "session.update": {
          console.log("Received session config, connecting to Gemini...");
          connectToGemini(data);
          break;
        }

        case "input_audio_buffer.append": {
          // Forward PCM16 audio to Gemini
          if (geminiSocket?.readyState === WebSocket.OPEN && geminiConnected && data.audio) {
            geminiSocket.send(
              JSON.stringify({
                realtimeInput: {
                  mediaChunks: [
                    {
                      mimeType: "audio/pcm;rate=24000",
                      data: data.audio,
                    },
                  ],
                },
              })
            );
          }
          break;
        }

        case "conversation.item.create": {
          // Buffer items - send on response.create or after timeout
          pendingItems.push(data);
          sendToClient({
            type: "conversation.item.created",
            item: data.item,
          });

          // Set timeout: if no response.create in 500ms, send as context only
          if (pendingTimer) clearTimeout(pendingTimer);
          pendingTimer = setTimeout(() => {
            if (
              pendingItems.length > 0 &&
              geminiSocket?.readyState === WebSocket.OPEN
            ) {
              const parts = extractParts(pendingItems);
              if (parts.length > 0) {
                geminiSocket.send(
                  JSON.stringify({
                    clientContent: {
                      turns: [{ role: "user", parts }],
                      turnComplete: false,
                    },
                  })
                );
              }
              pendingItems = [];
            }
            pendingTimer = null;
          }, 500);
          break;
        }

        case "response.create": {
          // Send buffered items with turnComplete to trigger response
          if (pendingTimer) {
            clearTimeout(pendingTimer);
            pendingTimer = null;
          }
          if (
            pendingItems.length > 0 &&
            geminiSocket?.readyState === WebSocket.OPEN
          ) {
            const parts = extractParts(pendingItems);
            if (parts.length > 0) {
              geminiSocket.send(
                JSON.stringify({
                  clientContent: {
                    turns: [{ role: "user", parts }],
                    turnComplete: true,
                  },
                })
              );
            }
            pendingItems = [];
          }
          break;
        }

        default:
          // Ignore unknown message types
          break;
      }
    } catch (e) {
      console.error("Error processing client message:", e);
    }
  };

  clientSocket.onerror = (error) => {
    console.error("Client WebSocket error:", error);
  };

  clientSocket.onclose = () => {
    console.log("Client disconnected");
    if (pendingTimer) {
      clearTimeout(pendingTimer);
      pendingTimer = null;
    }
    if (geminiSocket) {
      geminiSocket.close();
      geminiSocket = null;
    }
  };

  return response;
});
