import {
  Award,
  BookOpen,
  CheckCircle,
  ChevronRight,
  MessageCircle,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
} from "lucide-react";
import React, { useEffect, useRef, useState } from "react";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Progress } from "./ui/progress";

// Language Learning like Arabic.fi
const LanguageLearning = () => {
  const { toast } = useToast();
  const [selectedLanguage, setSelectedLanguage] = useState("arabic");
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userProgress, setUserProgress] = useState({});
  const [currentPlayingText, setCurrentPlayingText] = useState("");
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(-1);
  const [visualFeedback, setVisualFeedback] = useState(false);
  const audioRef = useRef(null);

  const languages = {
    english: {
      name: "English",
      flag: "🇬🇧",
      colour: "blue",
      description: "Learn English alphabet, phonics and pronunciation",
      lessons: [
        {
          id: "english-alphabet-1",
          title: "Complete English Alphabet A-Z",
          level: "Beginner",
          duration: "30 min",
          completed: false,
          content: {
            vocabulary: [
              {
                english: "A",
                transliteration: "ay",
                pronunciation: "A for Apple",
                audio: "A",
              },
              {
                english: "B",
                transliteration: "bee",
                pronunciation: "B for Ball",
                audio: "B",
              },
              {
                english: "C",
                transliteration: "see",
                pronunciation: "C for Cat",
                audio: "C",
              },
              {
                english: "D",
                transliteration: "dee",
                pronunciation: "D for Dog",
                audio: "D",
              },
              {
                english: "E",
                transliteration: "ee",
                pronunciation: "E for Elephant",
                audio: "E",
              },
              {
                english: "F",
                transliteration: "eff",
                pronunciation: "F for Fish",
                audio: "F",
              },
              {
                english: "G",
                transliteration: "jee",
                pronunciation: "G for Goat",
                audio: "G",
              },
              {
                english: "H",
                transliteration: "aych",
                pronunciation: "H for Horse",
                audio: "H",
              },
              {
                english: "I",
                transliteration: "eye",
                pronunciation: "I for Ice cream",
                audio: "I",
              },
              {
                english: "J",
                transliteration: "jay",
                pronunciation: "J for Jelly",
                audio: "J",
              },
              {
                english: "K",
                transliteration: "kay",
                pronunciation: "K for Kite",
                audio: "K",
              },
              {
                english: "L",
                transliteration: "ell",
                pronunciation: "L for Lion",
                audio: "L",
              },
              {
                english: "M",
                transliteration: "em",
                pronunciation: "M for Mouse",
                audio: "M",
              },
              {
                english: "N",
                transliteration: "en",
                pronunciation: "N for Nose",
                audio: "N",
              },
              {
                english: "O",
                transliteration: "oh",
                pronunciation: "O for Orange",
                audio: "O",
              },
              {
                english: "P",
                transliteration: "pee",
                pronunciation: "P for Penguin",
                audio: "P",
              },
              {
                english: "Q",
                transliteration: "cue",
                pronunciation: "Q for Queen",
                audio: "Q",
              },
              {
                english: "R",
                transliteration: "ar",
                pronunciation: "R for Rabbit",
                audio: "R",
              },
              {
                english: "S",
                transliteration: "ess",
                pronunciation: "S for Sun",
                audio: "S",
              },
              {
                english: "T",
                transliteration: "tee",
                pronunciation: "T for Tiger",
                audio: "T",
              },
              {
                english: "U",
                transliteration: "you",
                pronunciation: "U for Umbrella",
                audio: "U",
              },
              {
                english: "V",
                transliteration: "vee",
                pronunciation: "V for Violin",
                audio: "V",
              },
              {
                english: "W",
                transliteration: "double-you",
                pronunciation: "W for Whale",
                audio: "W",
              },
              {
                english: "X",
                transliteration: "ex",
                pronunciation: "X for Xylophone",
                audio: "X",
              },
              {
                english: "Y",
                transliteration: "why",
                pronunciation: "Y for Yacht",
                audio: "Y",
              },
              {
                english: "Z",
                transliteration: "zed",
                pronunciation: "Z for Zebra",
                audio: "Z",
              },
            ],
            phrases: [
              {
                english: "Hello, how are you?",
                transliteration: "Hello, how are you?",
                pronunciation: "Basic greeting",
                audio: "Hello, how are you?",
              },
              {
                english: "My name is...",
                transliteration: "My name is...",
                pronunciation: "Introduction",
                audio: "My name is",
              },
              {
                english: "Nice to meet you",
                transliteration: "Nice to meet you",
                pronunciation: "Polite response",
                audio: "Nice to meet you",
              },
            ],
          },
        },
        {
          id: "english-phonics-1",
          title: "Phonics & Letter Sounds",
          level: "Beginner",
          duration: "25 min",
          completed: false,
          content: {
            vocabulary: [
              {
                english: "CAT",
                transliteration: "cat",
                pronunciation: "C-A-T spells CAT",
                audio: "CAT",
              },
              {
                english: "DOG",
                transliteration: "dog",
                pronunciation: "D-O-G spells DOG",
                audio: "DOG",
              },
              {
                english: "BAT",
                transliteration: "bat",
                pronunciation: "B-A-T spells BAT",
                audio: "BAT",
              },
              {
                english: "HAT",
                transliteration: "hat",
                pronunciation: "H-A-T spells HAT",
                audio: "HAT",
              },
            ],
          },
        },
      ],
    },
    arabic: {
      name: "Arabic",
      flag: "🇸🇦",
      colour: "green",
      description: "Learn Modern Standard Arabic with pronunciation",
      lessons: [
        {
          id: "arabic-1",
          title: "Arabic Alphabet & Letters",
          level: "Beginner",
          duration: "15 min",
          completed: false,
          content: {
            vocabulary: [
              {
                arabic: "أ",
                transliteration: "alif",
                english: "A (letter)",
                audio: "alif",
              },
              {
                arabic: "ب",
                transliteration: "baa",
                english: "B (letter)",
                audio: "baa",
              },
              {
                arabic: "ت",
                transliteration: "taa",
                english: "T (letter)",
                audio: "taa",
              },
              {
                arabic: "ث",
                transliteration: "thaa",
                english: "TH (letter)",
                audio: "thaa",
              },
              {
                arabic: "ج",
                transliteration: "jeem",
                english: "J (letter)",
                audio: "jeem",
              },
            ],
            phrases: [
              {
                arabic: "السلام عليكم",
                transliteration: "As-salamu alaykum",
                english: "Peace be upon you (Hello)",
                audio: "السلام عليكم",
              },
              {
                arabic: "مرحبا",
                transliteration: "Marhaban",
                english: "Hello",
                audio: "مرحبا",
              },
              {
                arabic: "شكرا",
                transliteration: "Shukran",
                english: "Thank you",
                audio: "شكرا",
              },
            ],
            exercises: [
              {
                type: "match",
                question: "Match the Arabic letter with its sound:",
                options: ["أ", "ب", "ت"],
                answers: ["alif", "baa", "taa"],
              },
            ],
          },
        },
        {
          id: "arabic-2",
          title: "Common Greetings",
          level: "Beginner",
          duration: "20 min",
          completed: false,
          content: {
            phrases: [
              {
                arabic: "أهلا وسهلا",
                transliteration: "Ahlan wa sahlan",
                english: "Welcome",
                audio: "ahlan.mp3",
              },
              {
                arabic: "كيف حالك؟",
                transliteration: "Kayf halak?",
                english: "How are you?",
                audio: "kayf-halak.mp3",
              },
              {
                arabic: "بخير، والحمد لله",
                transliteration: "Bi-khayr, wal-hamdu lillah",
                english: "Fine, praise be to God",
                audio: "bi-khayr.mp3",
              },
            ],
          },
        },
        {
          id: "arabic-3",
          title: "Numbers 1-10",
          level: "Beginner",
          duration: "25 min",
          completed: false,
          content: {
            vocabulary: [
              {
                arabic: "واحد",
                transliteration: "wahid",
                english: "One (1)",
                audio: "wahid.mp3",
              },
              {
                arabic: "اثنان",
                transliteration: "ithnan",
                english: "Two (2)",
                audio: "ithnan.mp3",
              },
              {
                arabic: "ثلاثة",
                transliteration: "thalatha",
                english: "Three (3)",
                audio: "thalatha.mp3",
              },
              {
                arabic: "أربعة",
                transliteration: "arba'a",
                english: "Four (4)",
                audio: "arbaa.mp3",
              },
              {
                arabic: "خمسة",
                transliteration: "khamsa",
                english: "Five (5)",
                audio: "khamsa.mp3",
              },
            ],
          },
        },
      ],
    },
    french: {
      name: "French",
      flag: "🇫🇷",
      colour: "blue",
      description: "Learn French with authentic pronunciation",
      lessons: [
        {
          id: "french-1",
          title: "French Alphabet & Pronunciation",
          level: "Beginner",
          duration: "18 min",
          completed: false,
          content: {
            vocabulary: [
              {
                french: "A",
                transliteration: "ah",
                english: "A (letter)",
                audio: "french-a.mp3",
              },
              {
                french: "B",
                transliteration: "bay",
                english: "B (letter)",
                audio: "french-b.mp3",
              },
              {
                french: "C",
                transliteration: "say",
                english: "C (letter)",
                audio: "french-c.mp3",
              },
            ],
            phrases: [
              {
                french: "Bonjour",
                transliteration: "bon-ZHOOR",
                english: "Hello",
                audio: "bonjour.mp3",
              },
              {
                french: "Bonsoir",
                transliteration: "bon-SWAHR",
                english: "Good evening",
                audio: "bonsoir.mp3",
              },
              {
                french: "Merci",
                transliteration: "mer-SEE",
                english: "Thank you",
                audio: "merci.mp3",
              },
            ],
          },
        },
        {
          id: "french-2",
          title: "Common Phrases",
          level: "Beginner",
          duration: "22 min",
          completed: false,
          content: {
            phrases: [
              {
                french: "Comment allez-vous?",
                transliteration: "koh-mahn tah-lay VOO",
                english: "How are you?",
                audio: "comment-allez-vous.mp3",
              },
              {
                french: "Je vais bien",
                transliteration: "zhuh vay bee-AHN",
                english: "I am fine",
                audio: "je-vais-bien.mp3",
              },
              {
                french: "Excusez-moi",
                transliteration: "ex-kew-zay MWAH",
                english: "Excuse me",
                audio: "excusez-moi.mp3",
              },
            ],
          },
        },
      ],
    },
    spanish: {
      name: "Spanish",
      flag: "🇪🇸",
      colour: "red",
      description: "Learn Spanish with native pronunciation",
      lessons: [
        {
          id: "spanish-1",
          title: "Spanish Alphabet & Sounds",
          level: "Beginner",
          duration: "16 min",
          completed: false,
          content: {
            vocabulary: [
              {
                spanish: "A",
                transliteration: "ah",
                english: "A (letter)",
                audio: "spanish-a.mp3",
              },
              {
                spanish: "B",
                transliteration: "bay",
                english: "B (letter)",
                audio: "spanish-b.mp3",
              },
              {
                spanish: "C",
                transliteration: "say",
                english: "C (letter)",
                audio: "spanish-c.mp3",
              },
            ],
            phrases: [
              {
                spanish: "Hola",
                transliteration: "OH-lah",
                english: "Hello",
                audio: "hola.mp3",
              },
              {
                spanish: "Buenos días",
                transliteration: "BWAY-nohs DEE-ahs",
                english: "Good morning",
                audio: "buenos-dias.mp3",
              },
              {
                spanish: "Gracias",
                transliteration: "GRAH-see-ahs",
                english: "Thank you",
                audio: "gracias.mp3",
              },
            ],
          },
        },
        {
          id: "spanish-2",
          title: "Essential Greetings",
          level: "Beginner",
          duration: "20 min",
          completed: false,
          content: {
            phrases: [
              {
                spanish: "¿Cómo estás?",
                transliteration: "KOH-moh ehs-TAHS",
                english: "How are you?",
                audio: "como-estas.mp3",
              },
              {
                spanish: "Muy bien",
                transliteration: "moo-ee bee-EHN",
                english: "Very well",
                audio: "muy-bien.mp3",
              },
              {
                spanish: "Por favor",
                transliteration: "pohr fah-VOHR",
                english: "Please",
                audio: "por-favor.mp3",
              },
            ],
          },
        },
      ],
    },
  };

  // Enhanced audio playback with better language support
  const playAudio = (textToSpeak, language = "en-GB", index = -1) => {
    try {
      if ("speechSynthesis" in window) {
        // Stop any current speech
        speechSynthesis.cancel();

        // Create utterance
        const utterance = new SpeechSynthesisUtterance(textToSpeak);

        // Set language based on selected language
        const languageMap = {
          english: "en-GB",
          arabic: "ar-SA",
          french: "fr-FR",
          spanish: "es-ES",
        };

        utterance.lang = languageMap[selectedLanguage] || language;
        utterance.rate = 0.8; // Slower for learning
        utterance.pitch = 1.0;
        utterance.volume = 1.0;

        // Get available voices for the language
        const voices = speechSynthesis.getVoices();
        const preferredVoice = voices.find((voice) =>
          voice.lang.startsWith(utterance.lang.substring(0, 2)),
        );

        if (preferredVoice) {
          utterance.voice = preferredVoice;
        }

        // Visual feedback
        setIsPlaying(true);
        setCurrentPlayingText(textToSpeak);
        setCurrentPlayingIndex(index);
        setVisualFeedback(true);

        // Event handlers
        utterance.onend = () => {
          setIsPlaying(false);
          setCurrentPlayingText("");
          setCurrentPlayingIndex(-1);
          setVisualFeedback(false);
        };

        utterance.onerror = (event) => {
          console.error("Speech synthesis error:", event);
          setIsPlaying(false);
          setCurrentPlayingText("");
          setCurrentPlayingIndex(-1);
          setVisualFeedback(false);

          toast({
            title: "🔊 Audio Error",
            description: "Unable to play audio. Please try again.",
            variant: "destructive",
          });
        };

        // Speak the text
        speechSynthesis.speak(utterance);

        toast({
          title: "🔊 Audio Playing",
          description: `Playing pronunciation: "${textToSpeak}"`,
        });
      } else {
        // Fallback if Web Speech API not supported
        setIsPlaying(false);
        setCurrentPlayingText("");
        setCurrentPlayingIndex(-1);
        setVisualFeedback(false);

        toast({
          title: "❌ Audio Not Supported",
          description:
            "Your browser doesn't support text-to-speech. Please use Chrome, Edge, Safari, or Firefox.",
          variant: "destructive",
        });
      }
    } catch (error) {
      console.error("❌ Audio playback error:", error);
      setIsPlaying(false);
      setCurrentPlayingText("");
      setCurrentPlayingIndex(-1);
      setVisualFeedback(false);
      toast({
        title: "🔊 Audio Error",
        description: "Unable to play audio. Please try again.",
        variant: "destructive",
      });
    }
  };

  // Helper function to test if voices are available for a language
  const testVoiceAvailability = () => {
    if ("speechSynthesis" in window) {
      const voices = speechSynthesis.getVoices();
      const arabicVoices = voices.filter((v) => v.lang.startsWith("ar"));
      const frenchVoices = voices.filter((v) => v.lang.startsWith("fr"));
      const spanishVoices = voices.filter((v) => v.lang.startsWith("es"));

      console.log("Available voices:");
      console.log(
        "Arabic voices:",
        arabicVoices.map((v) => `${v.name} (${v.lang})`),
      );
      console.log(
        "French voices:",
        frenchVoices.map((v) => `${v.name} (${v.lang})`),
      );
      console.log(
        "Spanish voices:",
        spanishVoices.map((v) => `${v.name} (${v.lang})`),
      );
    }
  };

  // Test voice availability when component mounts
  useEffect(() => {
    // Wait a bit for voices to load
    setTimeout(testVoiceAvailability, 1000);

    // Also listen for voice changes
    if ("speechSynthesis" in window) {
      speechSynthesis.onvoiceschanged = testVoiceAvailability;
    }
  }, []);

  const markLessonComplete = (lessonId) => {
    setUserProgress((prev) => ({
      ...prev,
      [lessonId]: { completed: true, completedAt: new Date() },
    }));
  };

  const currentLanguage = languages[selectedLanguage];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Language Learning Centre
        </h1>
        <p className="text-lg text-gray-600">
          Interactive lessons with pronunciation guides
        </p>
      </div>

      {/* Language Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(languages).map(([key, lang]) => (
          <Card
            key={key}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedLanguage === key
                ? `ring-2 ring-${lang.colour}-500 bg-${lang.colour}-50`
                : ""
            }`}
            onClick={() => setSelectedLanguage(key)}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">{lang.flag}</div>
              <h3 className="text-xl font-bold mb-2">{lang.name}</h3>
              <p className="text-sm text-gray-600">{lang.description}</p>
              <Badge variant="outline" className="mt-3">
                {lang.lessons.length} Lessons
              </Badge>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Language Content */}
      {currentLanguage && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-3xl">{currentLanguage.flag}</span>
              <h2 className="text-3xl font-bold">
                {currentLanguage.name} Lessons
              </h2>
            </div>

            {/* Audio Test Button */}
            <Button
              onClick={() =>
                playAudio(
                  "test.mp3",
                  `Hello, this is a test in ${currentLanguage.name}`,
                  selectedLanguage,
                )
              }
              disabled={isPlaying}
              variant="outline"
              className="flex items-center space-x-2"
            >
              {isPlaying ? (
                <Pause className="w-4 h-4" />
              ) : (
                <Volume2 className="w-4 h-4" />
              )}
              <span>Test Audio</span>
            </Button>
          </div>

          {/* Lessons List */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentLanguage.lessons.map((lesson) => (
              <Card
                key={lesson.id}
                className="cursor-pointer hover:shadow-lg transition-all"
                onClick={() => setSelectedLesson(lesson)}
              >
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <Badge variant="outline">{lesson.level}</Badge>
                    {userProgress[lesson.id]?.completed && (
                      <CheckCircle className="w-5 h-5 text-green-500" />
                    )}
                  </div>
                  <CardTitle className="text-lg">{lesson.title}</CardTitle>
                  <CardDescription>Duration: {lesson.duration}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button className="w-full" variant="outline">
                    <Play className="w-4 h-4 mr-2" />
                    Start Lesson
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Lesson Viewer Modal */}
      {selectedLesson && (
        <div className="fixed inset-0 bg-gray-900 bg-opacity-75 flex items-center justify-center z-50 p-4">
          <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-white shadow-2xl">
            <CardHeader className="bg-white border-b">
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-2xl">
                    {selectedLesson.title}
                  </CardTitle>
                  <CardDescription>
                    {currentLanguage.name} • {selectedLesson.level} •{" "}
                    {selectedLesson.duration}
                  </CardDescription>
                </div>
                <Button
                  variant="ghost"
                  onClick={() => setSelectedLesson(null)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  ✕
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 bg-white p-6">
              {/* Vocabulary Section */}
              {selectedLesson.content.vocabulary && (
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <BookOpen className="w-5 h-5 mr-2" />
                    Vocabulary
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {selectedLesson.content.vocabulary.map((item, index) => (
                      <Card
                        key={index}
                        className={`p-4 transition-all duration-300 ${
                          currentPlayingIndex === index && isPlaying
                            ? "bg-white border-4 border-blue-500 shadow-2xl ring-4 ring-blue-200"
                            : "hover:shadow-md bg-white border border-gray-200"
                        }`}
                      >
                        <div className="space-y-3">
                          <div
                            className={`text-3xl font-bold text-center transition-all duration-300 ${
                              currentPlayingIndex === index && isPlaying
                                ? "text-black text-4xl scale-110 drop-shadow-lg"
                                : "text-gray-900"
                            }`}
                          >
                            {item.arabic || item.french || item.spanish}
                          </div>
                          <div
                            className={`text-center transition-all duration-300 ${
                              currentPlayingIndex === index && isPlaying
                                ? "text-blue-700 font-bold text-lg"
                                : "text-gray-600"
                            }`}
                          >
                            /{item.transliteration}/
                          </div>
                          <div
                            className={`text-center transition-all duration-300 ${
                              currentPlayingIndex === index && isPlaying
                                ? "text-gray-800 font-semibold text-lg"
                                : "text-gray-700"
                            }`}
                          >
                            {item.english}
                          </div>

                          {/* Audio playing indicator */}
                          {currentPlayingIndex === index && isPlaying && (
                            <div className="text-center p-3 bg-blue-600 text-white rounded-lg border-2 border-blue-700 shadow-lg">
                              <div className="text-lg font-bold animate-pulse">
                                🔊 LISTENING
                              </div>
                              <div className="text-sm opacity-90">
                                {item.transliteration}
                              </div>
                              <div className="mt-2 flex justify-center space-x-1">
                                <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                                <div
                                  className="w-2 h-2 bg-white rounded-full animate-bounce"
                                  style={{ animationDelay: "0.2s" }}
                                ></div>
                                <div
                                  className="w-2 h-2 bg-white rounded-full animate-bounce"
                                  style={{ animationDelay: "0.4s" }}
                                ></div>
                              </div>
                            </div>
                          )}

                          <Button
                            variant="outline"
                            size="sm"
                            className={`w-full transition-all duration-300 ${
                              currentPlayingIndex === index && isPlaying
                                ? "bg-blue-600 text-white border-blue-600 shadow-lg hover:bg-blue-700"
                                : "hover:bg-blue-50 border-gray-300"
                            }`}
                            onClick={() =>
                              playAudio(
                                item.audio,
                                item.arabic || item.french || item.spanish,
                                selectedLanguage,
                                index,
                              )
                            }
                            disabled={
                              isPlaying && currentPlayingIndex !== index
                            }
                          >
                            {currentPlayingIndex === index && isPlaying ? (
                              <>
                                <Pause className="w-4 h-4 mr-2" />
                                Playing...
                              </>
                            ) : (
                              <>
                                <Volume2 className="w-4 h-4 mr-2" />
                                Listen
                              </>
                            )}
                          </Button>
                        </div>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Phrases Section */}
              {selectedLesson.content.phrases && (
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <MessageCircle className="w-5 h-5 mr-2" />
                    Phrases
                  </h3>
                  <div className="space-y-4">
                    {selectedLesson.content.phrases.map((phrase, index) => {
                      const phraseIndex = selectedLesson.content.vocabulary
                        ? selectedLesson.content.vocabulary.length + index
                        : index;
                      return (
                        <Card
                          key={index}
                          className={`p-4 transition-all duration-300 ${
                            currentPlayingIndex === phraseIndex && isPlaying
                              ? "bg-white border-4 border-green-500 shadow-2xl ring-4 ring-green-200"
                              : "hover:shadow-md bg-white border border-gray-200"
                          }`}
                        >
                          <div className="space-y-3">
                            <div
                              className={`text-2xl font-bold transition-all duration-300 ${
                                currentPlayingIndex === phraseIndex && isPlaying
                                  ? "text-black text-3xl scale-105 drop-shadow-lg"
                                  : "text-gray-900"
                              }`}
                            >
                              {phrase.arabic || phrase.french || phrase.spanish}
                            </div>
                            <div
                              className={`transition-all duration-300 ${
                                currentPlayingIndex === phraseIndex && isPlaying
                                  ? "text-green-700 font-bold text-lg"
                                  : "text-gray-600"
                              }`}
                            >
                              /{phrase.transliteration}/
                            </div>
                            <div
                              className={`transition-all duration-300 ${
                                currentPlayingIndex === phraseIndex && isPlaying
                                  ? "text-gray-800 font-semibold text-lg"
                                  : "text-gray-700"
                              }`}
                            >
                              {phrase.english}
                            </div>

                            {/* Audio playing indicator for phrases */}
                            {currentPlayingIndex === phraseIndex &&
                              isPlaying && (
                                <div className="text-center p-3 bg-green-600 text-white rounded-lg border-2 border-green-700 shadow-lg">
                                  <div className="text-lg font-bold animate-pulse">
                                    🗣️ SPEAKING
                                  </div>
                                  <div className="text-sm opacity-90">
                                    "{phrase.english}"
                                  </div>
                                  <div className="mt-2 flex justify-center space-x-1">
                                    <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                                    <div
                                      className="w-2 h-2 bg-white rounded-full animate-bounce"
                                      style={{ animationDelay: "0.2s" }}
                                    ></div>
                                    <div
                                      className="w-2 h-2 bg-white rounded-full animate-bounce"
                                      style={{ animationDelay: "0.4s" }}
                                    ></div>
                                  </div>
                                </div>
                              )}

                            <Button
                              variant="outline"
                              size="sm"
                              className={`transition-all duration-300 ${
                                currentPlayingIndex === phraseIndex && isPlaying
                                  ? "bg-green-600 text-white border-green-600 shadow-lg hover:bg-green-700"
                                  : "hover:bg-green-50 border-gray-300"
                              }`}
                              onClick={() =>
                                playAudio(
                                  phrase.audio,
                                  phrase.arabic ||
                                    phrase.french ||
                                    phrase.spanish,
                                  selectedLanguage,
                                  phraseIndex,
                                )
                              }
                              disabled={
                                isPlaying && currentPlayingIndex !== phraseIndex
                              }
                            >
                              {currentPlayingIndex === phraseIndex &&
                              isPlaying ? (
                                <>
                                  <Pause className="w-4 h-4 mr-2" />
                                  Speaking...
                                </>
                              ) : (
                                <>
                                  <Volume2 className="w-4 h-4 mr-2" />
                                  Pronounce
                                </>
                              )}
                            </Button>
                          </div>
                        </Card>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Exercise Section */}
              {selectedLesson.content.exercises && (
                <div>
                  <h3 className="text-xl font-bold mb-4 flex items-center">
                    <Award className="w-5 h-5 mr-2" />
                    Practice Exercise
                  </h3>
                  <Card className="p-4">
                    <p className="mb-4 font-medium">
                      {selectedLesson.content.exercises[0].question}
                    </p>
                    <div className="space-y-2">
                      {selectedLesson.content.exercises[0].options.map(
                        (option, index) => (
                          <Button
                            key={index}
                            variant="outline"
                            className="w-full text-left justify-start"
                          >
                            {option}
                          </Button>
                        ),
                      )}
                    </div>
                  </Card>
                </div>
              )}

              {/* Complete Lesson Button */}
              <div className="text-center pt-6">
                <Button
                  onClick={() => {
                    markLessonComplete(selectedLesson.id);
                    setSelectedLesson(null);
                  }}
                  className="bg-green-600 hover:bg-green-700 text-white px-8 py-3"
                >
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Complete Lesson
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default LanguageLearning;
