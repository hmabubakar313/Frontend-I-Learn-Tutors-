import {
  AlertTriangle,
  CheckCircle,
  Info,
  Settings,
  Volume2,
  VolumeX,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const AudioSetup = () => {
  const [voices, setVoices] = useState([]);
  const [arabicVoices, setArabicVoices] = useState([]);
  const [frenchVoices, setFrenchVoices] = useState([]);
  const [spanishVoices, setSpanishVoices] = useState([]);
  const [isTestingAudio, setIsTestingAudio] = useState(false);
  const [browserSupport, setBrowserSupport] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    checkBrowserSupport();
    loadVoices();

    if ("speechSynthesis" in window) {
      speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const checkBrowserSupport = () => {
    const supported = "speechSynthesis" in window;
    setBrowserSupport(supported);

    if (!supported) {
      toast({
        title: "⚠️ Browser Not Supported",
        description:
          "Please use Chrome, Edge, Safari, or Firefox for audio features.",
        variant: "destructive",
      });
    }
  };

  const loadVoices = () => {
    if ("speechSynthesis" in window) {
      const availableVoices = speechSynthesis.getVoices();
      setVoices(availableVoices);

      // Filter by language
      setArabicVoices(
        availableVoices.filter((voice) => voice.lang.startsWith("ar")),
      );
      setFrenchVoices(
        availableVoices.filter((voice) => voice.lang.startsWith("fr")),
      );
      setSpanishVoices(
        availableVoices.filter((voice) => voice.lang.startsWith("es")),
      );
    }
  };

  const testAudio = (text, language, voiceName = null) => {
    if (!browserSupport) return;

    setIsTestingAudio(true);

    const utterance = new SpeechSynthesisUtterance(text);

    // Set language
    switch (language) {
      case "arabic":
        utterance.lang = "ar-SA";
        utterance.rate = 0.7;
        break;
      case "french":
        utterance.lang = "fr-FR";
        utterance.rate = 0.8;
        break;
      case "spanish":
        utterance.lang = "es-ES";
        utterance.rate = 0.8;
        break;
      default:
        utterance.lang = "en-GB";
        utterance.rate = 1.0;
    }

    // Set specific voice if provided
    if (voiceName) {
      const voice = voices.find((v) => v.name === voiceName);
      if (voice) utterance.voice = voice;
    }

    utterance.volume = 0.9;
    utterance.pitch = 1.0;

    utterance.onend = () => setIsTestingAudio(false);
    utterance.onerror = () => {
      setIsTestingAudio(false);
      toast({
        title: "Audio Error",
        description: "Failed to play audio",
        variant: "destructive",
      });
    };

    speechSynthesis.speak(utterance);

    toast({
      title: "🔊 Testing Audio",
      description: `Playing "${text}" in ${language}`,
    });
  };

  const getVoiceQuality = (voice) => {
    if (voice.name.includes("Google") || voice.name.includes("Microsoft")) {
      return { quality: "High", colour: "text-green-600" };
    } else if (voice.localService) {
      return { quality: "Good", colour: "text-blue-600" };
    } else {
      return { quality: "Basic", colour: "text-yellow-600" };
    }
  };

  const VoiceSection = ({ title, voices, language, testText, emoji }) => (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <span className="text-2xl">{emoji}</span>
          <span>
            {title} Voices ({voices.length})
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        {voices.length === 0 ? (
          <div className="text-center py-4 text-gray-500">
            <AlertTriangle className="w-8 h-8 mx-auto mb-2" />
            <p>No {language} voices available</p>
            <p className="text-sm">
              Install language pack or use Chrome/Edge for better support
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {voices.map((voice, index) => {
              const quality = getVoiceQuality(voice);
              return (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                >
                  <div>
                    <div className="font-medium">{voice.name}</div>
                    <div className="text-sm text-gray-600">
                      {voice.lang} •{" "}
                      <span className={quality.colour}>
                        {quality.quality} Quality
                      </span>
                    </div>
                  </div>
                  <Button
                    size="sm"
                    onClick={() => testAudio(testText, language, voice.name)}
                    disabled={isTestingAudio}
                    className="flex items-center space-x-1"
                  >
                    <Volume2 className="w-4 h-4" />
                    <span>Test</span>
                  </Button>
                </div>
              );
            })}
          </div>
        )}
      </CardContent>
    </Card>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Audio Setup & Testing
        </h1>
        <p className="text-lg text-gray-600">
          Configure and test audio for language learning
        </p>
      </div>

      {/* Browser Support Status */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center space-x-3">
            {browserSupport ? (
              <>
                <CheckCircle className="w-6 h-6 text-green-500" />
                <div>
                  <div className="font-medium text-green-700">
                    Browser Supported
                  </div>
                  <div className="text-sm text-gray-600">
                    Your browser supports text-to-speech
                  </div>
                </div>
              </>
            ) : (
              <>
                <AlertTriangle className="w-6 h-6 text-red-500" />
                <div>
                  <div className="font-medium text-red-700">
                    Browser Not Supported
                  </div>
                  <div className="text-sm text-gray-600">
                    Please use Chrome, Edge, Safari, or Firefox
                  </div>
                </div>
              </>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Voice Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Info className="w-5 h-5" />
            <span>Voice Information</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm">
            <div>
              <strong>Total Voices Available:</strong> {voices.length}
            </div>
            <div>
              <strong>Arabic Voices:</strong> {arabicVoices.length}
            </div>
            <div>
              <strong>French Voices:</strong> {frenchVoices.length}
            </div>
            <div>
              <strong>Spanish Voices:</strong> {spanishVoices.length}
            </div>

            <div className="mt-4 p-3 bg-blue-50 rounded-lg">
              <strong>💡 Pro Tip:</strong> For the best pronunciation:
              <ul className="mt-2 space-y-1 text-gray-700">
                <li>• Use Chrome or Edge browser</li>
                <li>• Install language packs on your computer</li>
                <li>• Google and Microsoft voices provide the best quality</li>
                <li>• Enable online voices in browser settings</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Quick Tests */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Audio Tests</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button
              onClick={() => testAudio("مرحبا، كيف حالك؟", "arabic")}
              disabled={isTestingAudio}
              className="h-16 bg-green-600 hover:bg-green-700"
            >
              <div className="text-center">
                <div className="text-lg">🇸🇦</div>
                <div>Test Arabic</div>
              </div>
            </Button>

            <Button
              onClick={() =>
                testAudio("Bonjour, comment allez-vous?", "french")
              }
              disabled={isTestingAudio}
              className="h-16 bg-blue-600 hover:bg-blue-700"
            >
              <div className="text-center">
                <div className="text-lg">🇫🇷</div>
                <div>Test French</div>
              </div>
            </Button>

            <Button
              onClick={() => testAudio("Hola, ¿cómo estás?", "spanish")}
              disabled={isTestingAudio}
              className="h-16 bg-red-600 hover:bg-red-700"
            >
              <div className="text-center">
                <div className="text-lg">🇪🇸</div>
                <div>Test Spanish</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Voice Lists */}
      <VoiceSection
        title="Arabic"
        voices={arabicVoices}
        language="arabic"
        testText="مرحبا، أهلا وسهلا"
        emoji="🇸🇦"
      />

      <VoiceSection
        title="French"
        voices={frenchVoices}
        language="french"
        testText="Bonjour, bienvenue"
        emoji="🇫🇷"
      />

      <VoiceSection
        title="Spanish"
        voices={spanishVoices}
        language="spanish"
        testText="Hola, bienvenido"
        emoji="🇪🇸"
      />

      {/* Setup Instructions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Setup Instructions</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 text-sm">
            <div className="p-4 bg-yellow-50 rounded-lg">
              <h4 className="font-medium mb-2">🔧 For Windows Users:</h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-700">
                <li>Go to Settings → Time & Language → Speech</li>
                <li>Add Arabic, French, and Spanish language packs</li>
                <li>Download speech voices for each language</li>
                <li>Restart your browser</li>
              </ol>
            </div>

            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-medium mb-2">🍎 For Mac Users:</h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-700">
                <li>Go to System Preferences → Accessibility → Speech</li>
                <li>Click "System Voice" and download additional voices</li>
                <li>Add Arabic, French, and Spanish voices</li>
                <li>Restart your browser</li>
              </ol>
            </div>

            <div className="p-4 bg-green-50 rounded-lg">
              <h4 className="font-medium mb-2">🌐 For Chrome Users:</h4>
              <ol className="list-decimal list-inside space-y-1 text-gray-700">
                <li>Type chrome://settings/accessibility in address bar</li>
                <li>Enable "Use online speech recognition"</li>
                <li>This provides access to Google's high-quality voices</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AudioSetup;
