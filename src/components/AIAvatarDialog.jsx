import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Mic, MicOff, Phone, Loader2, MessageSquare, X } from 'lucide-react';
import { DIDClient } from '../utils/DIDClient';
import { RealtimeChat } from '../utils/RealtimeAudio';

// D-ID Agent ID
const DID_AGENT_ID = 'v2_agt_2QQ7Tert';

const AIAvatarDialog = ({ isOpen, onClose }) => {
    const [isMuted, setIsMuted] = useState(false);
    const [status, setStatus] = useState('disconnected');
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [messages, setMessages] = useState([]);
    const [inputText, setInputText] = useState('');
    const [isListening, setIsListening] = useState(false);

    const didRef = useRef(null);
    const realtimeChatRef = useRef(null);
    const isMutedRef = useRef(false);
    const lastAgentTextRef = useRef('');
    const messageIdRef = useRef(0);
    const videoRef = useRef(null);
    const currentTranscriptRef = useRef('');

    useEffect(() => {
        isMutedRef.current = isMuted;
    }, [isMuted]);

    const startConversation = useCallback(async () => {
        try {
            setStatus('connecting');

            if (!videoRef.current) {
                throw new Error('Video element not found');
            }

            console.log('Initializing D-ID avatar...');

            didRef.current = new DIDClient(DID_AGENT_ID, {
                onConnected: async () => {
                    console.log('D-ID avatar connected, now starting OpenAI Realtime...');

                    try {
                        realtimeChatRef.current = new RealtimeChat({
                            onStatusChange: (s) => {
                                if (s === 'connected') {
                                    setStatus('connected');
                                    setIsListening(true);

                                    setTimeout(async () => {
                                        const greeting = "Hello! I'm Aria, your friendly AI tutor. How can I help you today?";
                                        setMessages([{ id: ++messageIdRef.current, sender: 'agent', text: greeting }]);
                                        await didRef.current?.speak(greeting);
                                    }, 500);
                                } else if (s === 'disconnected') {
                                    setIsListening(false);
                                    setStatus('disconnected');
                                }
                            },
                            onSpeakingChange: (speaking) => {
                                setIsSpeaking(speaking);
                            },
                            onTranscript: (text, role) => {
                                if (role === 'assistant') {
                                    currentTranscriptRef.current += text;
                                }
                            },
                            onMessage: async (event) => {
                                const speakAgentText = async (rawText) => {
                                    const text = rawText.replace(/\\s+/g, ' ').trim();
                                    if (!text || lastAgentTextRef.current === text) return;

                                    lastAgentTextRef.current = text;
                                    setMessages((prev) => [...prev, { id: ++messageIdRef.current, sender: 'agent', text }]);
                                    await didRef.current?.speak(text);
                                };

                                if (event.type === 'response.audio_transcript.done') {
                                    const fullText = currentTranscriptRef.current.trim();
                                    if (fullText) {
                                        await speakAgentText(fullText);
                                    }
                                    currentTranscriptRef.current = '';
                                }

                                if (event.type === 'conversation.item.input_audio_transcription.completed') {
                                    const userText = event.transcript?.trim();
                                    if (userText) {
                                        setMessages((prev) => [...prev, { id: ++messageIdRef.current, sender: 'user', text: userText }]);
                                    }
                                }
                            },
                            onError: (error) => {
                                console.error('Realtime error:', error);
                            },
                        });

                        await realtimeChatRef.current.init();
                    } catch (error) {
                        console.error('Failed to initialize OpenAI Realtime:', error);
                        setStatus('connected');
                    }
                },
                onDisconnected: () => {
                    setStatus('disconnected');
                    realtimeChatRef.current?.disconnect();
                },
                onSpeakingStart: () => {
                    realtimeChatRef.current?.setMuted(true);
                    setIsListening(false);
                },
                onSpeakingEnd: () => {
                    setTimeout(() => {
                        realtimeChatRef.current?.setMuted(isMutedRef.current);
                        setIsListening(!isMutedRef.current);
                    }, 600);
                },
                onError: (error) => {
                    console.error('D-ID error:', error);
                    setStatus('disconnected');
                },
                onStreamReady: (stream) => {
                    if (videoRef.current) {
                        videoRef.current.srcObject = stream;
                    }
                },
            });

            await didRef.current.init(videoRef.current);
        } catch (error) {
            console.error('Error starting conversation:', error);
            setStatus('disconnected');
        }
    }, []);

    const endConversation = useCallback(() => {
        realtimeChatRef.current?.disconnect();
        realtimeChatRef.current = null;
        didRef.current?.disconnect();
        didRef.current = null;
        setStatus('disconnected');
        setIsSpeaking(false);
        setIsListening(false);
        setMessages([]);
        onClose();
    }, [onClose]);

    const toggleMute = useCallback(() => {
        if (status !== 'connected') return;

        const newMuted = !isMuted;
        setIsMuted(newMuted);
        realtimeChatRef.current?.setMuted(newMuted);
        setIsListening(!newMuted);
    }, [status, isMuted]);

    const sendMessage = useCallback(async () => {
        if (!inputText.trim() || status !== 'connected') return;

        const userMessage = inputText.trim();
        setInputText('');

        setMessages((prev) => [...prev, { id: ++messageIdRef.current, sender: 'user', text: userMessage }]);

        try {
            realtimeChatRef.current?.sendTextMessage(userMessage);
        } catch (error) {
            console.error('Error sending text message:', error);
        }
    }, [inputText, status]);

    useEffect(() => {
        return () => {
            realtimeChatRef.current?.disconnect();
            didRef.current?.disconnect();
        };
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
            <div className="w-full max-w-6xl h-[90vh] bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl flex flex-col">
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3">
                        <div className={`w-3 h-3 rounded-full ${status === 'connected' ? 'bg-green-500 animate-pulse' : status === 'connecting' ? 'bg-yellow-500 animate-pulse' : 'bg-gray-400'}`} />
                        <span className="text-sm font-medium">AI Tutor - Aria</span>
                        <span className="text-xs text-gray-500">
                            • {status === 'connected' ? 'Connected' : status === 'connecting' ? 'Connecting...' : 'Disconnected'}
                        </span>
                    </div>
                    <button onClick={endConversation} className="text-gray-500 hover:text-gray-700 dark:hover:text-gray-300">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="flex flex-1 overflow-hidden">
                    {/* Video Section */}
                    <div className="flex-1 relative bg-gradient-to-b from-gray-100 to-white dark:from-gray-800 dark:to-gray-900">
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            className={`w-full h-full object-contain ${status === 'connected' ? 'opacity-100' : 'opacity-0 absolute'}`}
                        />

                        {status !== 'connected' && (
                            <div className="flex items-center justify-center h-full">
                                {status === 'connecting' ? (
                                    <div className="text-center">
                                        <Loader2 className="w-16 h-16 text-purple-600 animate-spin mx-auto mb-4" />
                                        <p className="text-gray-600 dark:text-gray-400">Initializing avatar...</p>
                                    </div>
                                ) : (
                                    <div className="text-center">
                                        <div className="w-32 h-32 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-purple-200 to-purple-100 dark:from-purple-900 dark:to-purple-800 flex items-center justify-center">
                                            <Phone className="w-16 h-16 text-purple-600 dark:text-purple-400" />
                                        </div>
                                        <p className="text-gray-600 dark:text-gray-400 text-lg mb-2">Ready to assist</p>
                                        <p className="text-gray-500 dark:text-gray-500 text-sm">Click "Start Call" to begin</p>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* Speaking/Listening indicator */}
                        {status === 'connected' && (
                            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                                {isSpeaking ? (
                                    <>
                                        <div className="flex gap-0.5">
                                            {[0, 1, 2, 3, 4].map((i) => (
                                                <div
                                                    key={i}
                                                    className="w-1.5 bg-purple-600 rounded-full animate-wave"
                                                    style={{ height: '16px', animationDelay: `${i * 0.1}s` }}
                                                />
                                            ))}
                                        </div>
                                        <span className="text-sm font-medium ml-2">Speaking...</span>
                                    </>
                                ) : isMuted ? (
                                    <>
                                        <MicOff className="w-4 h-4 text-red-500" />
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Microphone off</span>
                                    </>
                                ) : isListening ? (
                                    <>
                                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                                        <span className="text-sm text-green-600 font-medium">Listening... Just speak!</span>
                                    </>
                                ) : (
                                    <>
                                        <Mic className="w-4 h-4 text-gray-400" />
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Ready</span>
                                    </>
                                )}
                            </div>
                        )}

                        {/* Call controls */}
                        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex items-center gap-3">
                            {status === 'disconnected' ? (
                                <button
                                    onClick={startConversation}
                                    className="bg-purple-600 hover:bg-purple-700 text-white rounded-full px-8 py-3 flex items-center gap-2 shadow-lg transition-all"
                                >
                                    <Phone className="w-5 h-5" />
                                    Start Call
                                </button>
                            ) : status === 'connecting' ? (
                                <button disabled className="bg-gray-400 text-white rounded-full px-8 py-3 flex items-center gap-2">
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Connecting...
                                </button>
                            ) : (
                                <>
                                    <button
                                        onClick={toggleMute}
                                        className={`${isMuted ? 'bg-red-500 hover:bg-red-600' : 'bg-white/90 hover:bg-white dark:bg-gray-800/90 dark:hover:bg-gray-800'} rounded-full p-4 shadow-lg transition-all`}
                                    >
                                        {isMuted ? <MicOff className="w-5 h-5 text-white" /> : <Mic className="w-5 h-5 text-gray-700 dark:text-gray-300" />}
                                    </button>
                                    <button
                                        onClick={endConversation}
                                        className="bg-red-500 hover:bg-red-600 text-white rounded-full p-4 shadow-lg transition-all"
                                    >
                                        <Phone className="w-5 h-5" />
                                    </button>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Chat Section */}
                    <div className="w-96 border-l border-gray-200 dark:border-gray-700 flex flex-col">
                        <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200 dark:border-gray-700">
                            <MessageSquare className="w-4 h-4 text-purple-600" />
                            <span className="text-sm font-medium">Live Transcript</span>
                            {isListening && !isMuted && (
                                <span className="ml-auto text-xs text-green-600 animate-pulse">● Live</span>
                            )}
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {messages.length === 0 && status === 'disconnected' && (
                                <div className="text-center text-gray-500 text-sm py-8">
                                    Click "Start Call" to begin talking with Aria
                                </div>
                            )}
                            {messages.length === 0 && status === 'connected' && (
                                <div className="text-center text-gray-500 text-sm py-8">
                                    Just speak naturally - Aria is listening!
                                </div>
                            )}
                            {messages.map((message) => (
                                <div key={message.id} className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div
                                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${message.sender === 'user'
                                                ? 'bg-purple-600 text-white rounded-br-md'
                                                : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-md'
                                            }`}
                                    >
                                        {message.text}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input area */}
                        <div className="p-4 border-t border-gray-200 dark:border-gray-700">
                            {status === 'connected' && !isMuted && (
                                <p className="text-xs text-green-600 mb-2 text-center">
                                    🎤 Voice active - speak anytime to interrupt!
                                </p>
                            )}

                            <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-xl px-3 py-2">
                                <input
                                    type="text"
                                    value={inputText}
                                    onChange={(e) => setInputText(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                                    placeholder={status === 'connected' ? 'Or type a message...' : 'Connect to send messages'}
                                    disabled={status !== 'connected'}
                                    className="flex-1 bg-transparent text-sm focus:outline-none disabled:opacity-50"
                                />
                                <button
                                    onClick={sendMessage}
                                    disabled={status !== 'connected' || !inputText.trim()}
                                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white px-4 py-1.5 rounded-lg text-sm transition-all"
                                >
                                    Send
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes wave {
          0%, 100% { height: 8px; }
          50% { height: 16px; }
        }
        .animate-wave {
          animation: wave 0.6s ease-in-out infinite;
        }
      `}</style>
        </div>
    );
};

export { AIAvatarDialog };
