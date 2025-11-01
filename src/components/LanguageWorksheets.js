import {
  BookOpen,
  CheckCircle2,
  Clock,
  Download,
  Pause,
  Play,
  RotateCcw,
  Star,
  Video,
  Volume2,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import { useToast } from "../hooks/use-toast";
import { BACKEND_URL } from "../services/api";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";

const LanguageWorksheets = () => {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [selectedLanguage, setSelectedLanguage] = useState("arabic");
  const [selectedLevel, setSelectedLevel] = useState("beginner");
  const [selectedWorksheet, setSelectedWorksheet] = useState(null);
  const [worksheets, setWorksheets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentAudio, setCurrentAudio] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [completedExercises, setCompletedExercises] = useState(new Set());
  const [currentPlayingText, setCurrentPlayingText] = useState("");
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState(-1);

  useEffect(() => {
    fetchWorksheets();
  }, [selectedLanguage, selectedLevel]);

  const fetchWorksheets = async () => {
    setLoading(true);
    try {
      const response = await fetch(
        `${BACKEND_URL}/language-worksheets?language=${selectedLanguage}&difficulty=${selectedLevel}`,
      );
      if (response.ok) {
        const data = await response.json();
        setWorksheets(data.worksheets || []);
      } else {
        console.error("Failed to fetch worksheets from API, using local data");
        setWorksheets(getLocalWorksheets());
      }
    } catch (error) {
      console.error("Error fetching worksheets:", error);
      setWorksheets(getLocalWorksheets());
    } finally {
      setLoading(false);
    }
  };

  const getLocalWorksheets = () => {
    // Simplified fallback data structure that matches backend API
    const fallbackData = {
      arabic: {
        beginner: [
          {
            id: "arabic-alphabet",
            title: "Arabic Alphabet & Letters",
            description: "Learn to write and recognise all 28 Arabic letters",
            duration: "30 mins",
            exercises: 15,
            difficulty: "beginner",
            topics: ["Letter shapes", "Connecting letters", "Pronunciation"],
            language: "arabic",
            audio_content: "/audio/arabic/alphabet.mp3",
            has_audio: true,
            rating: 4.8,
            downloads: 1250,
          },
        ],
      },
      french: {
        beginner: [
          {
            id: "french-alphabet",
            title: "French Alphabet & Pronunciation",
            description: "Master French letters and their sounds",
            duration: "25 mins",
            exercises: 12,
            difficulty: "beginner",
            topics: ["Letter sounds", "Accents", "Silent letters"],
            language: "french",
            audio_content: "/audio/french/alphabet.mp3",
            has_audio: true,
            rating: 4.6,
            downloads: 850,
          },
        ],
      },
      german: {
        beginner: [
          {
            id: "german-alphabet",
            title: "German Alphabet & Pronunciation",
            description: "Master German letters and their unique sounds",
            duration: "25 mins",
            exercises: 12,
            difficulty: "beginner",
            topics: ["Letter sounds", "Umlauts", "ß character"],
            language: "german",
            audio_content: "/audio/german/alphabet.mp3",
            has_audio: true,
            rating: 4.7,
            downloads: 890,
          },
        ],
      },
      italian: {
        beginner: [
          {
            id: "italian-alphabet",
            title: "Italian Alphabet & Pronunciation",
            description: "Master Italian letters and their musical sounds",
            duration: "25 mins",
            exercises: 12,
            difficulty: "beginner",
            topics: ["Letter sounds", "Double consonants", "Vowel sounds"],
            language: "italian",
            audio_content: "/audio/italian/alphabet.mp3",
            has_audio: true,
            rating: 4.8,
            downloads: 950,
          },
        ],
      },
    };

    return fallbackData[selectedLanguage]?.[selectedLevel] || [];
  };

  const playAudio = async (text, audioPath = null) => {
    try {
      if (currentAudio) {
        currentAudio.pause();
        setCurrentAudio(null);
        setIsPlaying(false);
      }

      // Use audio path from worksheet data if available
      if (audioPath || selectedWorksheet?.audio_content) {
        const audioSrc = audioPath || selectedWorksheet.audio_content;
        const audio = new Audio(audioSrc);

        audio.onended = () => {
          setIsPlaying(false);
          setCurrentAudio(null);
          setCurrentPlayingText("");
        };

        audio.onerror = () => {
          console.warn(`Audio file not found: ${audioSrc}, using fallback TTS`);
          useFallbackTTS(text);
        };

        setCurrentAudio(audio);
        setIsPlaying(true);
        setCurrentPlayingText(text);
        await audio.play();
      } else {
        // Fallback to TTS
        useFallbackTTS(text);
      }
    } catch (error) {
      console.error("Error playing audio:", error);
      useFallbackTTS(text);
    }
  };

  const useFallbackTTS = (text) => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text);

      // Set language based on selected language
      const languageMap = {
        arabic: "ar",
        french: "fr-FR",
        spanish: "es-ES",
        german: "de-DE",
        italian: "it-IT",
      };

      utterance.lang = languageMap[selectedLanguage] || "en-US";
      utterance.rate = 0.8;

      utterance.onend = () => {
        setIsPlaying(false);
        setCurrentPlayingText("");
      };

      setIsPlaying(true);
      setCurrentPlayingText(text);
      speechSynthesis.speak(utterance);
    }
  };

  const openVideoLesson = (worksheetId) => {
    // Mock video URLs - in production these would be real video links
    const videoUrls = {
      "arabic-alphabet": "https://www.youtube.com/embed/csrU3VfbLwg", // Arabic alphabet video
      "arabic-words": "https://www.youtube.com/embed/oqHH2WvlePI", // Basic Arabic words
      "french-alphabet": "https://www.youtube.com/embed/8l_kusokpbQ", // French alphabet
      "french-basics": "https://www.youtube.com/embed/5gOG2RvRgmc", // Basic French
      "spanish-alphabet": "https://www.youtube.com/embed/Qgc3R1kxVeM", // Spanish alphabet
      "spanish-basics": "https://www.youtube.com/embed/DAp_v7EH9AA", // Basic Spanish
    };

    const url = videoUrls[worksheetId];
    if (url) {
      window.open(url, "_blank");
    } else {
      toast({
        title: "Video Coming Soon",
        description: "Video lesson will be available soon!",
        variant: "default",
      });
    }
  };

  const downloadWorksheet = async (worksheetId) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/worksheets/download/${worksheetId}`,
      );
      if (response.ok) {
        toast({
          title: "Download Started",
          description: "Your worksheet is being downloaded",
          variant: "default",
        });
      } else {
        // Mock download
        toast({
          title: "Download Ready",
          description: "Worksheet would download in a real implementation",
          variant: "default",
        });
      }
    } catch (error) {
      console.error("Download error:", error);
      toast({
        title: "Download Available",
        description: "Worksheet download feature ready",
        variant: "default",
      });
    }
  };

  const markExerciseComplete = (exerciseId) => {
    setCompletedExercises((prev) => new Set([...prev, exerciseId]));
    toast({
      title: "Exercise Completed!",
      description: "Great job! Keep practicing.",
      variant: "default",
    });
  };

  const languages = [
    {
      id: "arabic",
      name: "Arabic",
      flag: "🇸🇦",
      description: "Learn Modern Standard Arabic with interactive worksheets",
    },
    {
      id: "french",
      name: "French",
      flag: "🇫🇷",
      description: "Master French language fundamentals",
    },
    {
      id: "spanish",
      name: "Spanish",
      flag: "🇪🇸",
      description: "Learn Spanish from basics to intermediate",
    },
    {
      id: "german",
      name: "German",
      flag: "🇩🇪",
      description: "Learn German language fundamentals",
    },
    {
      id: "italian",
      name: "Italian",
      flag: "🇮🇹",
      description: "Master Italian from basics to intermediate",
    },
  ];

  const levels = [
    {
      id: "beginner",
      name: "Beginner",
      description: "Start your language journey",
    },
    { id: "elementary", name: "Elementary", description: "Build on basics" },
    {
      id: "intermediate",
      name: "Intermediate",
      description: "Expand your skills",
    },
  ];

  if (selectedWorksheet) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Button
          onClick={() => setSelectedWorksheet(null)}
          variant="outline"
          className="mb-4"
        >
          ← Back to Worksheets
        </Button>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>{selectedWorksheet.title}</span>
              <div className="flex gap-2">
                <Button
                  onClick={() =>
                    playAudio(
                      selectedWorksheet.title,
                      selectedWorksheet.audio_content,
                    )
                  }
                  size="sm"
                  variant="outline"
                >
                  <Volume2 className="h-4 w-4" />
                </Button>
                <Button
                  onClick={() => openVideoLesson(selectedWorksheet.id)}
                  size="sm"
                  variant="outline"
                >
                  <Video className="h-4 w-4" />
                </Button>
              </div>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {/* Enhanced Arabic Alphabet Practice with Animation */}
            {selectedWorksheet.audioSamples && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="animate-pulse text-2xl mr-2">🔤</span>
                  Letter Pronunciation Practice
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {selectedWorksheet.audioSamples.map((sample, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg bg-gradient-to-br from-blue-50 to-purple-50 hover:shadow-lg transition-all duration-300 hover:scale-105"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <span className="text-4xl font-bold text-center block mb-2 animate-bounce">
                            {sample.letter}
                          </span>
                          <div className="text-center">
                            <p className="text-sm font-semibold text-blue-700">
                              {sample.sound}
                            </p>
                            <p className="text-xs text-gray-600">
                              {sample.pronunciation}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <Button
                            onClick={() =>
                              playAudio(sample.sound, selectedLanguage)
                            }
                            size="sm"
                            className={`${isPlaying ? "animate-pulse bg-green-600" : "bg-blue-600"} hover:bg-blue-700 transition-all`}
                          >
                            {isPlaying ? (
                              <div className="flex items-center">
                                <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full mr-1"></div>
                                Playing
                              </div>
                            ) : (
                              <div className="flex items-center">
                                <Volume2 className="h-4 w-4 mr-1" />
                                Listen
                              </div>
                            )}
                          </Button>
                          <Button
                            onClick={() =>
                              playAudio(
                                `Repeat after me: ${sample.sound}`,
                                selectedLanguage,
                              )
                            }
                            size="sm"
                            variant="outline"
                            className="hover:bg-orange-50 border-orange-300"
                          >
                            🎯 Practice
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Enhanced Vocabulary Practice with Animation */}
            {selectedWorksheet.vocabulary && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="animate-bounce text-2xl mr-2">📚</span>
                  Interactive Vocabulary Practice
                </h3>
                <div className="space-y-4">
                  {selectedWorksheet.vocabulary.map((word, index) => (
                    <div
                      key={index}
                      className={`p-6 border rounded-xl transition-all duration-300 ${
                        currentPlayingIndex === index && isPlaying
                          ? "bg-white border-4 border-green-500 shadow-2xl ring-4 ring-green-200 transform scale-105"
                          : "bg-gradient-to-r from-green-50 via-blue-50 to-purple-50 hover:shadow-xl hover:scale-102"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="text-center mb-3">
                            <span
                              className={`text-3xl font-bold block mb-2 cursor-pointer transition-all duration-300 ${
                                currentPlayingIndex === index && isPlaying
                                  ? "text-black text-4xl scale-110 drop-shadow-lg animate-pulse"
                                  : "text-blue-800 hover:animate-pulse"
                              }`}
                            >
                              {word.arabic || word.french || word.spanish}
                            </span>
                            <div
                              className={`rounded-lg p-3 shadow-sm transition-all duration-300 ${
                                currentPlayingIndex === index && isPlaying
                                  ? "bg-green-100 border-2 border-green-300"
                                  : "bg-white"
                              }`}
                            >
                              <p
                                className={`text-lg font-semibold transition-all duration-300 ${
                                  currentPlayingIndex === index && isPlaying
                                    ? "text-green-800"
                                    : "text-gray-800"
                                }`}
                              >
                                {word.english}
                              </p>
                              <p
                                className={`text-sm font-medium transition-all duration-300 ${
                                  currentPlayingIndex === index && isPlaying
                                    ? "text-green-600"
                                    : "text-purple-600"
                                }`}
                              >
                                🗣️ {word.pronunciation}
                              </p>
                            </div>
                          </div>

                          {/* Audio playing indicator */}
                          {currentPlayingIndex === index && isPlaying && (
                            <div className="text-center p-3 bg-green-600 text-white rounded-lg border-2 border-green-700 shadow-lg mt-3">
                              <div className="text-lg font-bold animate-pulse">
                                🔊 LISTENING
                              </div>
                              <div className="text-sm opacity-90">
                                {word.pronunciation}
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
                        </div>
                        <div className="flex flex-col gap-2 ml-4">
                          <Button
                            onClick={() =>
                              playAudio(
                                word.arabic || word.french || word.spanish,
                                selectedLanguage,
                                index,
                              )
                            }
                            size="sm"
                            className={`transition-all duration-300 ${
                              currentPlayingIndex === index && isPlaying
                                ? "bg-green-700 shadow-lg animate-bounce"
                                : "bg-green-600 hover:bg-green-700 animate-pulse hover:animate-none"
                            }`}
                            disabled={
                              isPlaying && currentPlayingIndex !== index
                            }
                          >
                            <Volume2 className="h-4 w-4 mr-1" />
                            {currentPlayingIndex === index && isPlaying
                              ? "Playing"
                              : "🎵 Native"}
                          </Button>
                          <Button
                            onClick={() => playAudio(word.english, "english")}
                            size="sm"
                            variant="outline"
                            className="border-blue-300 hover:bg-blue-50"
                          >
                            🇬🇧 English
                          </Button>
                          <Button
                            onClick={() =>
                              playAudio(
                                `Repeat: ${word.arabic || word.french || word.spanish}`,
                                selectedLanguage,
                              )
                            }
                            size="sm"
                            variant="outline"
                            className="border-orange-300 hover:bg-orange-50"
                          >
                            🔄 Repeat
                          </Button>
                        </div>
                      </div>

                      {/* Interactive Practice Button */}
                      <div className="mt-4 text-center">
                        <Button
                          onClick={() => {
                            // Practice mode - speak both languages
                            setTimeout(
                              () => playAudio(word.english, "english"),
                              500,
                            );
                            setTimeout(
                              () =>
                                playAudio(
                                  word.arabic || word.french || word.spanish,
                                ),
                              2000,
                            );
                            toast({
                              title: "🎯 Practice Mode",
                              description:
                                "Listen to both languages and repeat!",
                              variant: "default",
                            });
                          }}
                          variant="outline"
                          className="bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-300 hover:from-yellow-200 hover:to-orange-200"
                        >
                          🎯 Practice Both Languages
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Enhanced Alphabet Practice with Animation */}
            {selectedWorksheet.alphabet && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="animate-spin text-2xl mr-2">🎨</span>
                  Interactive Alphabet Learning
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {selectedWorksheet.alphabet.map((letter, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-xl bg-gradient-to-br from-yellow-50 via-orange-50 to-red-50 hover:shadow-lg transition-all duration-300 hover:rotate-1"
                    >
                      <div className="text-center">
                        <div className="bg-white rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-3 shadow-md hover:shadow-lg transition-shadow">
                          <span className="text-3xl font-bold text-blue-600 hover:scale-110 transition-transform">
                            {letter.letter}
                          </span>
                        </div>

                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-gray-700">
                            [{letter.pronunciation}]
                          </p>
                          <p className="text-xs text-gray-600 italic">
                            {letter.example}
                          </p>
                        </div>

                        <div className="flex gap-2 mt-3 justify-center">
                          <Button
                            onClick={() =>
                              playAudio(
                                `${letter.letter} sounds like ${letter.pronunciation}`,
                                selectedLanguage,
                              )
                            }
                            size="sm"
                            className="bg-purple-500 hover:bg-purple-600 text-white"
                          >
                            <Volume2 className="h-3 w-3 mr-1" />🎵
                          </Button>
                          <Button
                            onClick={() =>
                              playAudio(
                                letter.example.split("(")[0],
                                selectedLanguage,
                              )
                            }
                            size="sm"
                            variant="outline"
                            className="border-green-300 hover:bg-green-50"
                          >
                            📖 Example
                          </Button>
                        </div>

                        {/* Progress indicator */}
                        <div className="mt-2">
                          <div className="w-full bg-gray-200 rounded-full h-1">
                            <div
                              className="bg-gradient-to-r from-blue-500 to-purple-500 h-1 rounded-full transition-all duration-1000"
                              style={{
                                width: `${((index + 1) / selectedWorksheet.alphabet.length) * 100}%`,
                              }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick Practice All Button */}
                <div className="mt-6 text-center">
                  <Button
                    onClick={() => {
                      let delay = 0;
                      selectedWorksheet.alphabet.forEach((letter, index) => {
                        setTimeout(() => {
                          playAudio(`${letter.letter} ${letter.pronunciation}`);
                        }, delay);
                        delay += 2000; // 2 seconds between each letter
                      });
                      toast({
                        title: "🎯 Full Alphabet Practice",
                        description:
                          "Listen to the complete alphabet pronunciation!",
                        variant: "default",
                      });
                    }}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
                  >
                    🎵 Practice Full Alphabet
                  </Button>
                </div>
              </div>
            )}

            {/* Enhanced Interactive Exercises with Animation */}
            {selectedWorksheet.exercises && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <span className="animate-bounce text-2xl mr-2">🎯</span>
                  Interactive Learning Activities
                </h3>
                <div className="space-y-6">
                  {selectedWorksheet.exercises.map((exercise, index) => (
                    <div
                      key={index}
                      className="p-6 border rounded-xl bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 hover:shadow-xl transition-all duration-300"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <p className="font-medium text-lg mb-3 flex items-center">
                            <span className="bg-blue-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm mr-3">
                              {index + 1}
                            </span>
                            {exercise.question}
                          </p>
                        </div>
                        <Button
                          onClick={() =>
                            playAudio(exercise.question, selectedLanguage)
                          }
                          size="sm"
                          variant="outline"
                          className="border-blue-300 hover:bg-blue-50"
                        >
                          <Volume2 className="h-4 w-4" />
                        </Button>
                      </div>

                      {exercise.options && (
                        <div className="space-y-3">
                          <p className="text-sm text-gray-600 mb-3">
                            Choose the correct answer:
                          </p>
                          <div className="grid gap-3">
                            {exercise.options.map((option, optIndex) => (
                              <Button
                                key={optIndex}
                                variant="outline"
                                className="text-left justify-start p-4 hover:scale-105 transition-all duration-200 border-2 hover:border-blue-400 hover:bg-blue-50"
                                onClick={() => {
                                  if (optIndex === exercise.correct) {
                                    markExerciseComplete(
                                      `${selectedWorksheet.id}-ex-${index}`,
                                    );
                                    playAudio("Excellent! That's correct!");
                                    // Show success animation
                                    const button = document.querySelector(
                                      `[data-option="${index}-${optIndex}"]`,
                                    );
                                    if (button) {
                                      button.classList.add(
                                        "animate-pulse",
                                        "bg-green-100",
                                        "border-green-500",
                                      );
                                    }
                                  } else {
                                    playAudio("Try again! Think carefully.");
                                    toast({
                                      title: "🤔 Try Again",
                                      description:
                                        "That's not quite right. Give it another try!",
                                      variant: "destructive",
                                    });
                                  }
                                }}
                                data-option={`${index}-${optIndex}`}
                              >
                                <span className="text-2xl mr-3">
                                  {String.fromCharCode(65 + optIndex)}
                                </span>
                                <span className="text-xl">{option}</span>
                                <Button
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    playAudio(option);
                                  }}
                                  size="sm"
                                  variant="ghost"
                                  className="ml-auto"
                                >
                                  <Volume2 className="h-3 w-3" />
                                </Button>
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}

                      {exercise.practice && (
                        <div className="mt-4 bg-white rounded-lg p-4 border border-gray-200">
                          <p className="text-sm text-gray-600 mb-3 flex items-center">
                            <span className="animate-pulse mr-2">✍️</span>
                            Writing Practice:
                          </p>
                          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border-2 border-dashed border-blue-300">
                            <div className="text-4xl font-mono text-center leading-relaxed tracking-widest text-blue-800">
                              {exercise.practice}
                            </div>
                          </div>
                          <div className="flex gap-3 mt-4 justify-center">
                            <Button
                              size="sm"
                              onClick={() =>
                                playAudio(
                                  `Practice writing: ${exercise.practice}`,
                                  selectedLanguage,
                                )
                              }
                              className="bg-orange-500 hover:bg-orange-600"
                            >
                              <Volume2 className="h-4 w-4 mr-1" />🎵 Listen &
                              Write
                            </Button>
                            <Button
                              size="sm"
                              onClick={() =>
                                markExerciseComplete(
                                  `${selectedWorksheet.id}-practice-${index}`,
                                )
                              }
                              variant="outline"
                              className="border-green-300 hover:bg-green-50"
                            >
                              <CheckCircle2 className="h-4 w-4 mr-1" />✅ I
                              Practiced!
                            </Button>
                          </div>
                        </div>
                      )}

                      {/* Progress indicator for this exercise */}
                      {completedExercises.has(
                        `${selectedWorksheet.id}-ex-${index}`,
                      ) && (
                        <div className="mt-4 flex items-center justify-center">
                          <div className="bg-green-100 border border-green-300 rounded-full px-4 py-2 flex items-center animate-bounce">
                            <CheckCircle2 className="h-5 w-5 text-green-600 mr-2" />
                            <span className="text-green-700 font-medium">
                              Completed! 🎉
                            </span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-4">
              <Button
                onClick={() => downloadWorksheet(selectedWorksheet.id)}
                className="flex-1"
              >
                <Download className="h-4 w-4 mr-2" />
                Download Worksheet
              </Button>
              <Button
                onClick={() => openVideoLesson(selectedWorksheet.id)}
                variant="outline"
                className="flex-1"
              >
                <Video className="h-4 w-4 mr-2" />
                Watch Video Lesson
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  const worksheetData = {
    arabic: {
      beginner: [
        {
          id: "arabic-alphabet",
          title: "Arabic Alphabet & Letters",
          description: "Learn to write and recognise all 28 Arabic letters",
          duration: "30 mins",
          exercises: 15,
          topics: ["Letter shapes", "Connecting letters", "Pronunciation"],
          downloadUrl: "/worksheets/arabic-alphabet.pdf",
          content: `
            **Arabic Alphabet Worksheet**
            
            **Lesson 1: Introduction to Arabic Letters**
            
            The Arabic alphabet consists of 28 letters. Unlike English, Arabic is written from right to left.
            
            **Basic Letters (الحروف الأساسية):**
            1. أ (Alif) - /a/ sound
            2. ب (Ba) - /b/ sound  
            3. ت (Ta) - /t/ sound
            4. ث (Tha) - /th/ sound
            5. ج (Jim) - /j/ sound
            
            **Exercise 1: Letter Recognition**
            Circle the correct letter:
            1. Which letter makes the /b/ sound? أ ب ت
            2. Which letter makes the /t/ sound? ب ت ث
            3. Which letter makes the /j/ sound? ت ث ج
            
            **Exercise 2: Letter Writing Practice**
            Trace and write each letter 5 times:
            ب ب ب ب ب
            ت ت ت ت ت
            ج ج ج ج ج
            
            **Exercise 3: Letter Connection**
            Practice connecting letters:
            بت = bt
            تج = tj
            جب = jb
          `,
        },
        {
          id: "arabic-greetings",
          title: "Common Greetings & Phrases",
          description: "Essential Arabic greetings for daily conversation",
          duration: "25 mins",
          exercises: 12,
          topics: ["Hello/goodbye", "Please/thank you", "How are you?"],
          downloadUrl: "/worksheets/arabic-greetings.pdf",
          content: `
            **Arabic Greetings Worksheet**
            
            **Common Greetings (التحيات الشائعة):**
            
            1. السلام عليكم (As-salāmu ʿalaykum) - Peace be upon you
            2. أهلاً وسهلاً (Ahlan wa sahlan) - Welcome
            3. صباح الخير (Sabāḥ al-khayr) - Good morning
            4. مساء الخير (Masāʾ al-khayr) - Good evening
            5. مع السلامة (Maʿ as-salāma) - Goodbye
            
            **Polite Phrases:**
            1. شكراً (Shukran) - Thank you
            2. من فضلك (Min faḍlik) - Please
            3. عفواً (ʿAfwan) - You're welcome / Excuse me
            4. آسف (Āsif) - Sorry
            
            **Exercise 1: Match the Greetings**
            Match the Arabic greeting with its English meaning:
            1. السلام عليكم     a) Good morning
            2. صباح الخير       b) Thank you  
            3. شكراً           c) Peace be upon you
            4. مع السلامة       d) Goodbye
            
            **Exercise 2: Fill in the Blanks**
            Complete the conversation:
            A: _______ عليكم (Peace be upon you)
            B: وعليكم السلام (And upon you peace)
            A: كيف حالك؟ (How are you?)
            B: بخير، _______ (Fine, thank you)
          `,
        },
        {
          id: "arabic-numbers",
          title: "Numbers 1-20",
          description: "Learn Arabic numbers and basic counting",
          duration: "20 mins",
          exercises: 10,
          topics: ["Number recognition", "Counting", "Simple math"],
          downloadUrl: "/worksheets/arabic-numbers.pdf",
          content: `
            **Arabic Numbers Worksheet**
            
            **Arabic Numbers 1-10 (الأرقام العربية):**
            
            1 - واحد (wāḥid)
            2 - اثنان (ithnān) 
            3 - ثلاثة (thalātha)
            4 - أربعة (arbaʿa)
            5 - خمسة (khamsa)
            6 - ستة (sitta)
            7 - سبعة (sabʿa)
            8 - ثمانية (thamāniya)
            9 - تسعة (tisʿa)
            10 - عشرة (ʿashara)
            
            **Numbers 11-20:**
            11 - أحد عشر (aḥad ʿashar)
            12 - اثنا عشر (ithnā ʿashar)
            15 - خمسة عشر (khamsat ʿashar)
            20 - عشرون (ʿishrūn)
            
            **Exercise 1: Number Recognition**
            Write the English number:
            1. خمسة = _____
            2. ثمانية = _____
            3. عشرة = _____
            
            **Exercise 2: Counting Practice**
            Count and write the Arabic number:
            🌟🌟🌟 = ثلاثة
            🌙🌙🌙🌙🌙🌙 = _____
            ⭐⭐⭐⭐⭐⭐⭐⭐ = _____
          `,
        },
      ],
    },
    french: {
      beginner: [
        {
          id: "french-alphabet",
          title: "French Alphabet & Pronunciation",
          description: "Master French letters and their sounds",
          duration: "25 mins",
          exercises: 12,
          topics: ["Letter sounds", "Accents", "Silent letters"],
          downloadUrl: "/worksheets/french-alphabet.pdf",
          content: `
            **French Alphabet Worksheet**
            
            **L'Alphabet Français:**
            
            A a [ah] - Avion (airplane)
            B b [bay] - Balle (ball)
            C c [say] - Chat (cat)
            D d [day] - Dent (tooth)
            E e [euh] - École (school)
            F f [eff] - Fleur (flower)
            G g [zhay] - Gâteau (cake)
            
            **French Accents:**
            é - accent aigu (acute accent) - café
            è - accent grave (grave accent) - mère
            ê - accent circonflexe (circumflex) - tête
            ç - cédille (cedilla) - français
            
            **Exercise 1: Pronunciation Practice**
            Read aloud and circle the silent letters:
            1. Paris (t is silent)
            2. Temps (p and s are silent)
            3. Champs (p and s are silent)
            
            **Exercise 2: Accent Practice**
            Add the correct accent:
            1. cafe → caf___
            2. mere → m___re
            3. tete → t___te
            4. francais → fran___ais
          `,
        },
        {
          id: "french-greetings",
          title: "French Greetings & Politeness",
          description: "Essential French phrases for polite conversation",
          duration: "30 mins",
          exercises: 15,
          topics: ["Formal/informal greetings", "Politeness", "Introductions"],
          downloadUrl: "/worksheets/french-greetings.pdf",
          content: `
            **French Greetings Worksheet**
            
            **Les Salutations (Greetings):**
            
            **Formal:**
            - Bonjour (Good day/Hello)
            - Bonsoir (Good evening)
            - Au revoir (Goodbye)
            - Bonne nuit (Good night)
            
            **Informal:**
            - Salut (Hi/Bye)
            - Coucou (Hey there)
            - À bientôt (See you soon)
            
            **Politeness Phrases:**
            - S'il vous plaît (Please - formal)
            - S'il te plaît (Please - informal)
            - Merci (Thank you)
            - De rien (You're welcome)
            - Excusez-moi (Excuse me - formal)
            - Pardon (Pardon/Sorry)
            
            **Exercise 1: Formal vs Informal**
            Choose the appropriate greeting:
            1. Meeting your teacher: Salut / Bonjour
            2. Greeting a friend: Bonjour / Salut
            3. Saying goodbye to parents: Au revoir / Salut
            
            **Exercise 2: Complete the Dialogue**
            A: _______ madame! (Hello, madam!)
            B: Bonjour! Comment allez-vous? (Hello! How are you?)
            A: Très bien, _______. (Very well, thank you)
            B: _______ ! (You're welcome!)
          `,
        },
        {
          id: "french-family",
          title: "Family Members",
          description: "Learn vocabulary for family relationships",
          duration: "35 mins",
          exercises: 18,
          topics: ["Family tree", "Possessive adjectives", "Descriptions"],
          downloadUrl: "/worksheets/french-family.pdf",
          content: `
            **French Family Vocabulary**
            
            **La Famille (The Family):**
            
            **Parents:**
            - Le père (father)
            - La mère (mother)
            - Les parents (parents)
            
            **Children:**
            - Le fils (son)
            - La fille (daughter)
            - Les enfants (children)
            
            **Siblings:**
            - Le frère (brother)
            - La sœur (sister)
            
            **Grandparents:**
            - Le grand-père (grandfather)
            - La grand-mère (grandmother)
            - Les grands-parents (grandparents)
            
            **Possessive Adjectives:**
            - Mon père (my father)
            - Ma mère (my mother)
            - Mes parents (my parents)
            
            **Exercise 1: Family Tree**
            Complete the family tree with French words:
            
                 Grand-père    Grand-mère
                      |            |
                 _____(father) + _____(mother)
                      |
                 _____(son)   _____(daughter)
            
            **Exercise 2: Possessive Practice**
            Fill in with mon, ma, or mes:
            1. ____ sœur (my sister)
            2. ____ frère (my brother)  
            3. ____ parents (my parents)
            4. ____ père (my father)
          `,
        },
      ],
    },
    spanish: {
      beginner: [
        {
          id: "spanish-alphabet",
          title: "Spanish Alphabet & Sounds",
          description: "Learn the Spanish alphabet and pronunciation rules",
          duration: "25 mins",
          exercises: 14,
          topics: ["Letter sounds", "Rolling R", "Silent H"],
          downloadUrl: "/worksheets/spanish-alphabet.pdf",
          content: `
            **Spanish Alphabet Worksheet**
            
            **El Alfabeto Español:**
            
            A a [ah] - Agua (water)
            B b [bay] - Beso (kiss)
            C c [say] - Casa (house)
            D d [day] - Dado (dice)
            E e [ay] - Elefante (elephant)
            F f [ay-fay] - Fruta (fruit)
            G g [hay] - Gato (cat)
            H h [ah-chay] - Hola (hello) - SILENT!
            
            **Special Spanish Letters:**
            Ñ ñ [en-yay] - Niño (child)
            LL ll [ay-yay] - Llama (flame/llama)
            RR rr [ay-ray] - Perro (dog)
            
            **Pronunciation Rules:**
            1. H is always silent: Hola = [OH-lah]
            2. R is rolled: Perro = [PEH-rroh]
            3. C before E/I sounds like [th]: Cinco = [THIN-koh]
            
            **Exercise 1: Silent H Practice**
            Cross out the silent H and write the pronunciation:
            1. Hombre = [OM-bray]
            2. Hotel = [oh-TELL]
            3. Hacer = [ah-THERR]
            
            **Exercise 2: Rolling R Practice**
            Circle words with rolling RR:
            perro, pero, carro, caro, torre, tore
          `,
        },
        {
          id: "spanish-greetings",
          title: "Spanish Greetings & Basic Phrases",
          description: "Essential Spanish phrases for everyday use",
          duration: "30 mins",
          exercises: 16,
          topics: ["Time-based greetings", "Courtesy phrases", "Asking names"],
          downloadUrl: "/worksheets/spanish-greetings.pdf",
          content: `
            **Spanish Greetings Worksheet**
            
            **Saludos (Greetings):**
            
            **Time-based Greetings:**
            - Buenos días (Good morning)
            - Buenas tardes (Good afternoon)
            - Buenas noches (Good evening/night)
            
            **General Greetings:**
            - Hola (Hello)
            - ¿Cómo estás? (How are you? - informal)
            - ¿Cómo está usted? (How are you? - formal)
            - Adiós (Goodbye)
            - Hasta luego (See you later)
            
            **Courtesy Phrases:**
            - Por favor (Please)
            - Gracias (Thank you)
            - De nada (You're welcome)
            - Perdón (Excuse me/Sorry)
            - Con permiso (Excuse me - to pass by)
            
            **Introductions:**
            - Me llamo... (My name is...)
            - ¿Cómo te llamas? (What's your name? - informal)
            - ¿Cómo se llama usted? (What's your name? - formal)
            - Mucho gusto (Nice to meet you)
            
            **Exercise 1: Time Greetings**
            Choose the correct greeting for each time:
            1. 9:00 AM: Buenos días / Buenas tardes
            2. 3:00 PM: Buenos días / Buenas tardes  
            3. 8:00 PM: Buenas tardes / Buenas noches
            
            **Exercise 2: Formal vs Informal**
            Choose formal or informal:
            1. Talking to a friend: ¿Cómo estás? / ¿Cómo está usted?
            2. Talking to a teacher: ¿Cómo te llamas? / ¿Cómo se llama usted?
          `,
        },
        {
          id: "spanish-colours",
          title: "Colors & Descriptions",
          description: "Learn Spanish colours and how to describe things",
          duration: "25 mins",
          exercises: 12,
          topics: ["Colour vocabulary", "Adjective agreement", "Descriptions"],
          downloadUrl: "/worksheets/spanish-colours.pdf",
          content: `
            **Spanish Colors Worksheet**
            
            **Los Colores (Colors):**
            
            **Basic Colors:**
            - Rojo/Roja (red)
            - Azul (blue)
            - Verde (green)
            - Amarillo/Amarilla (yellow)
            - Negro/Negra (black)
            - Blanco/Blanca (white)
            - Rosa/Rosado (pink)
            - Morado/Morada (purple)
            - Naranja/Anaranjado (orange)
            - Gris (gray)
            - Marrón/Café (brown)
            
            **Gender Agreement:**
            Colors ending in -o change to -a for feminine nouns:
            - El carro rojo (the red car - masculine)
            - La casa roja (the red house - feminine)
            
            Colors ending in -e or consonants don't change:
            - El carro verde (the green car)
            - La casa verde (the green house)
            
            **Exercise 1: Colour Recognition**
            What colour is it? (¿De qué colour es?)
            🌹 = rosa
            🌿 = _____
            ☀️ = _____
            🌙 = _____
            
            **Exercise 2: Gender Agreement**
            Choose the correct form:
            1. La camisa (shirt) azul / azula
            2. El libro (book) rojo / roja
            3. La mesa (table) verde / verda
            4. El carro (car) negro / negra
          `,
        },
      ],
    },
    german: {
      beginner: [
        {
          id: "german-basics",
          title: "German Basics & Greetings",
          description: "Learn essential German greetings and basic phrases",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Basic phrases", "Pronunciation"],
          downloadUrl: "/worksheets/german-basics.pdf",
          audio: "/audio/german/basics.mp3",
          content: `
            **German Basics Worksheet**
            
            **Lesson 1: Greetings (Begrüßungen)**
            
            **Common Greetings:**
            • Hallo - Hello (informal)
            • Guten Tag - Good day (formal)
            • Guten Morgen - Good morning
            • Guten Abend - Good evening
            • Auf Wiedersehen - Goodbye (formal)
            • Tschüss - Bye (informal)
            
            **Pronunciation Guide:**
            • "ch" in German sounds like clearing your throat
            • "ü" is pronounced like "ee" with pursed lips
            • "ß" (sharp s) sounds like "ss"
            
            **Exercise 1: Fill in the blanks**
            1. _____ Tag! (Good day)
            2. _____ Morgen! (Good morning)
            3. _____ Wiedersehen! (Goodbye)
            
            **Exercise 2: Match the greeting to the time**
            Morning: _____
            Afternoon: _____
            Evening: _____
          `,
        },
        {
          id: "german-numbers",
          title: "German Numbers & Colors",
          description: "Learn German numbers 1-20 and basic colors",
          duration: "30 mins",
          exercises: 15,
          topics: ["Numbers 1-20", "Colors", "Audio pronunciation"],
          downloadUrl: "/worksheets/german-numbers.pdf",
          audio: "/audio/german/numbers.mp3",
          content: `
            **German Numbers & Colors**
            
            **Numbers (Zahlen) 1-10:**
            1. eins - one
            2. zwei - two
            3. drei - three
            4. vier - four
            5. fünf - five
            6. sechs - six
            7. sieben - seven
            8. acht - eight
            9. neun - nine
            10. zehn - ten
            
            **Colors (Farben):**
            • rot - red
            • blau - blue
            • grün - green
            • gelb - yellow
            • schwarz - black
            • weiß - white
            • braun - brown
            • lila - purple
            
            **Exercise 1: Number Practice**
            Count in German: ___, zwei, ___, vier, ___, sechs
            
            **Exercise 2: Color Recognition**
            What color is it?
            🌹 = _____ (red)
            🌿 = _____ (green)
            ☀️ = _____ (yellow)
          `,
        },
      ],
      intermediate: [
        {
          id: "german-family",
          title: "Family & Relationships in German",
          description:
            "Learn German words for family members and relationships",
          duration: "35 mins",
          exercises: 18,
          topics: [
            "Family vocabulary",
            "Possessive pronouns",
            "Audio practice",
          ],
          downloadUrl: "/worksheets/german-family.pdf",
          audio: "/audio/german/family.mp3",
          content: `
            **German Family Vocabulary**
            
            **Family Members (Familienmitglieder):**
            • die Familie - family
            • der Vater - father
            • die Mutter - mother
            • der Sohn - son
            • die Tochter - daughter
            • der Bruder - brother
            • die Schwester - sister
            • die Großmutter - grandmother
            • der Großvater - grandfather
            
            **Possessive Pronouns:**
            • mein/meine - my
            • dein/deine - your (informal)
            • sein/seine - his
            • ihr/ihre - her
            
            **Exercise: Family Tree**
            Complete the sentences:
            1. Das ist _____ Mutter. (my)
            2. _____ Bruder ist groß. (my)
            3. Wie heißt _____ Schwester? (your)
          `,
        },
      ],
    },
    italian: {
      beginner: [
        {
          id: "italian-basics",
          title: "Italian Basics & Greetings",
          description: "Essential Italian greetings and basic expressions",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Politeness", "Pronunciation"],
          downloadUrl: "/worksheets/italian-basics.pdf",
          audio: "/audio/italian/basics.mp3",
          content: `
            **Italian Basics Worksheet**
            
            **Lesson 1: Greetings (Saluti)**
            
            **Basic Greetings:**
            • Ciao - Hello/Bye (informal)
            • Buongiorno - Good morning/day
            • Buonasera - Good evening
            • Buonanotte - Good night
            • Arrivederci - Goodbye (formal)
            • A presto - See you soon
            
            **Polite Expressions:**
            • Per favore - Please
            • Grazie - Thank you
            • Prego - You're welcome
            • Scusi - Excuse me (formal)
            • Mi dispiace - I'm sorry
            
            **Exercise 1: Complete the dialogue**
            A: _____ ! Come stai? (Hello!)
            B: _____ ! Sto bene, grazie. (Hello! I'm fine, thanks)
            A: _____ ! (Goodbye!)
            
            **Exercise 2: Match the time with greeting**
            Morning: _____
            Evening: _____
            Night: _____
          `,
        },
        {
          id: "italian-food",
          title: "Italian Food & Restaurant Vocabulary",
          description: "Learn Italian food vocabulary and restaurant phrases",
          duration: "30 mins",
          exercises: 16,
          topics: ["Food vocabulary", "Restaurant phrases", "Audio practice"],
          downloadUrl: "/worksheets/italian-food.pdf",
          audio: "/audio/italian/food.mp3",
          content: `
            **Italian Food Vocabulary**
            
            **Basic Foods (Cibo):**
            • la pasta - pasta
            • la pizza - pizza
            • il pane - bread
            • il formaggio - cheese
            • la carne - meat
            • il pesce - fish
            • l'acqua - water
            • il vino - wine
            • il caffè - coffee
            • il gelato - ice cream
            
            **At the Restaurant:**
            • Il menu, per favore - The menu, please
            • Vorrei... - I would like...
            • Il conto, per favore - The bill, please
            • È molto buono! - It's very good!
            
            **Exercise 1: Order in Italian**
            Complete: Vorrei una _____ margherita, per favore.
            
            **Exercise 2: Food Categories**
            Drinks: acqua, _____, _____
            Main dishes: pasta, _____, _____
          `,
        },
      ],
      intermediate: [
        {
          id: "italian-travel",
          title: "Travel & Directions in Italian",
          description: "Essential Italian for traveling and asking directions",
          duration: "35 mins",
          exercises: 18,
          topics: ["Travel vocabulary", "Directions", "Transportation"],
          downloadUrl: "/worksheets/italian-travel.pdf",
          audio: "/audio/italian/travel.mp3",
          content: `
            **Italian Travel Vocabulary**
            
            **Transportation (Trasporti):**
            • il treno - train
            • l'autobus - bus
            • l'aereo - airplane
            • la macchina - car
            • la bicicletta - bicycle
            • la metro - subway
            
            **Asking for Directions:**
            • Dov'è...? - Where is...?
            • Come si arriva a...? - How do you get to...?
            • È lontano? - Is it far?
            • Dritto - straight
            • A destra - to the right
            • A sinistra - to the left
            
            **Travel Phrases:**
            • Ho bisogno di aiuto - I need help
            • Parla inglese? - Do you speak English?
            • Non capisco - I don't understand
            • Può ripetere? - Can you repeat?
            
            **Exercise: Directions**
            Complete the dialogue:
            A: _____ la stazione? (Where is the station?)
            B: Vada _____ e poi a _____. (Go straight and then right)
          `,
        },
      ],
    },
    german: {
      beginner: [
        {
          id: "german-basics",
          title: "German Basics & Greetings",
          description: "Learn essential German greetings and basic phrases",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Basic phrases", "Pronunciation"],
          downloadUrl: "/worksheets/german-basics.pdf",
          audio: "/audio/german/basics.mp3",
          content: `
            **German Basics Worksheet**
            
            **Lesson 1: Greetings (Begrüßungen)**
            
            **Common Greetings:**
            • Hallo - Hello (informal)
            • Guten Tag - Good day (formal)
            • Guten Morgen - Good morning
            • Guten Abend - Good evening
            • Auf Wiedersehen - Goodbye (formal)
            • Tschüss - Bye (informal)
            
            **Pronunciation Guide:**
            • "ch" in German sounds like clearing your throat
            • "ü" is pronounced like "ee" with pursed lips
            • "ß" (sharp s) sounds like "ss"
            
            **Exercise 1: Fill in the blanks**
            1. _____ Tag! (Good day)
            2. _____ Morgen! (Good morning)
            3. _____ Wiedersehen! (Goodbye)
            
            **Exercise 2: Match the greeting to the time**
            Morning: _____
            Afternoon: _____
            Evening: _____
          `,
        },
        {
          id: "german-numbers",
          title: "German Numbers & Colors",
          description: "Learn German numbers 1-20 and basic colors",
          duration: "30 mins",
          exercises: 15,
          topics: ["Numbers 1-20", "Colors", "Audio pronunciation"],
          downloadUrl: "/worksheets/german-numbers.pdf",
          audio: "/audio/german/numbers.mp3",
          content: `
            **German Numbers & Colors**
            
            **Numbers (Zahlen) 1-10:**
            1. eins - one
            2. zwei - two
            3. drei - three
            4. vier - four
            5. fünf - five
            6. sechs - six
            7. sieben - seven
            8. acht - eight
            9. neun - nine
            10. zehn - ten
            
            **Colors (Farben):**
            • rot - red
            • blau - blue
            • grün - green
            • gelb - yellow
            • schwarz - black
            • weiß - white
            • braun - brown
            • lila - purple
            
            **Exercise 1: Number Practice**
            Count in German: ___, zwei, ___, vier, ___, sechs
            
            **Exercise 2: Color Recognition**
            What color is it?
            🌹 = _____ (red)
            🌿 = _____ (green)
            ☀️ = _____ (yellow)
          `,
        },
      ],
      intermediate: [
        {
          id: "german-family",
          title: "Family & Relationships in German",
          description:
            "Learn German words for family members and relationships",
          duration: "35 mins",
          exercises: 18,
          topics: [
            "Family vocabulary",
            "Possessive pronouns",
            "Audio practice",
          ],
          downloadUrl: "/worksheets/german-family.pdf",
          audio: "/audio/german/family.mp3",
          content: `
            **German Family Vocabulary**
            
            **Family Members (Familienmitglieder):**
            • die Familie - family
            • der Vater - father
            • die Mutter - mother
            • der Sohn - son
            • die Tochter - daughter
            • der Bruder - brother
            • die Schwester - sister
            • die Großmutter - grandmother
            • der Großvater - grandfather
            
            **Possessive Pronouns:**
            • mein/meine - my
            • dein/deine - your (informal)
            • sein/seine - his
            • ihr/ihre - her
            
            **Exercise: Family Tree**
            Complete the sentences:
            1. Das ist _____ Mutter. (my)
            2. _____ Bruder ist groß. (my)
            3. Wie heißt _____ Schwester? (your)
          `,
        },
      ],
    },
    italian: {
      beginner: [
        {
          id: "italian-basics",
          title: "Italian Basics & Greetings",
          description: "Essential Italian greetings and basic expressions",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Politeness", "Pronunciation"],
          downloadUrl: "/worksheets/italian-basics.pdf",
          audio: "/audio/italian/basics.mp3",
          content: `
            **Italian Basics Worksheet**
            
            **Lesson 1: Greetings (Saluti)**
            
            **Basic Greetings:**
            • Ciao - Hello/Bye (informal)
            • Buongiorno - Good morning/day
            • Buonasera - Good evening
            • Buonanotte - Good night
            • Arrivederci - Goodbye (formal)
            • A presto - See you soon
            
            **Polite Expressions:**
            • Per favore - Please
            • Grazie - Thank you
            • Prego - You're welcome
            • Scusi - Excuse me (formal)
            • Mi dispiace - I'm sorry
            
            **Exercise 1: Complete the dialogue**
            A: _____ ! Come stai? (Hello!)
            B: _____ ! Sto bene, grazie. (Hello! I'm fine, thanks)
            A: _____ ! (Goodbye!)
            
            **Exercise 2: Match the time with greeting**
            Morning: _____
            Evening: _____
            Night: _____
          `,
        },
        {
          id: "italian-food",
          title: "Italian Food & Restaurant Vocabulary",
          description: "Learn Italian food vocabulary and restaurant phrases",
          duration: "30 mins",
          exercises: 16,
          topics: ["Food vocabulary", "Restaurant phrases", "Audio practice"],
          downloadUrl: "/worksheets/italian-food.pdf",
          audio: "/audio/italian/food.mp3",
          content: `
            **Italian Food Vocabulary**
            
            **Basic Foods (Cibo):**
            • la pasta - pasta
            • la pizza - pizza
            • il pane - bread
            • il formaggio - cheese
            • la carne - meat
            • il pesce - fish
            • l'acqua - water
            • il vino - wine
            • il caffè - coffee
            • il gelato - ice cream
            
            **At the Restaurant:**
            • Il menu, per favore - The menu, please
            • Vorrei... - I would like...
            • Il conto, per favore - The bill, please
            • È molto buono! - It's very good!
            
            **Exercise 1: Order in Italian**
            Complete: Vorrei una _____ margherita, per favore.
            
            **Exercise 2: Food Categories**
            Drinks: acqua, _____, _____
            Main dishes: pasta, _____, _____
          `,
        },
      ],
      intermediate: [
        {
          id: "italian-travel",
          title: "Travel & Directions in Italian",
          description: "Essential Italian for traveling and asking directions",
          duration: "35 mins",
          exercises: 18,
          topics: ["Travel vocabulary", "Directions", "Transportation"],
          downloadUrl: "/worksheets/italian-travel.pdf",
          audio: "/audio/italian/travel.mp3",
          content: `
            **Italian Travel Vocabulary**
            
            **Transportation (Trasporti):**
            • il treno - train
            • l'autobus - bus
            • l'aereo - airplane
            • la macchina - car
            • la bicicletta - bicycle
            • la metro - subway
            
            **Asking for Directions:**
            • Dov'è...? - Where is...?
            • Come si arriva a...? - How do you get to...?
            • È lontano? - Is it far?
            • Dritto - straight
            • A destra - to the right
            • A sinistra - to the left
            
            **Travel Phrases:**
            • Ho bisogno di aiuto - I need help
            • Parla inglese? - Do you speak English?
            • Non capisco - I don't understand
            • Può ripetere? - Can you repeat?
            
            **Exercise: Directions**
            Complete the dialogue:
            A: _____ la stazione? (Where is the station?)
            B: Vada _____ e poi a _____. (Go straight and then right)
          `,
        },
      ],
    },
    german: {
      beginner: [
        {
          id: "german-basics",
          title: "German Basics & Greetings",
          description: "Learn essential German greetings and basic phrases",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Basic phrases", "Pronunciation"],
          downloadUrl: "/worksheets/german-basics.pdf",
          audio: "/audio/german/basics.mp3",
          content: `
            **German Basics Worksheet**
            
            **Lesson 1: Greetings (Begrüßungen)**
            
            **Common Greetings:**
            • Hallo - Hello (informal)
            • Guten Tag - Good day (formal)
            • Guten Morgen - Good morning
            • Guten Abend - Good evening
            • Auf Wiedersehen - Goodbye (formal)
            • Tschüss - Bye (informal)
            
            **Pronunciation Guide:**
            • "ch" in German sounds like clearing your throat
            • "ü" is pronounced like "ee" with pursed lips
            • "ß" (sharp s) sounds like "ss"
            
            **Exercise 1: Fill in the blanks**
            1. _____ Tag! (Good day)
            2. _____ Morgen! (Good morning)
            3. _____ Wiedersehen! (Goodbye)
            
            **Exercise 2: Match the greeting to the time**
            Morning: _____
            Afternoon: _____
            Evening: _____
          `,
        },
        {
          id: "german-numbers",
          title: "German Numbers & Colors",
          description: "Learn German numbers 1-20 and basic colors",
          duration: "30 mins",
          exercises: 15,
          topics: ["Numbers 1-20", "Colors", "Audio pronunciation"],
          downloadUrl: "/worksheets/german-numbers.pdf",
          audio: "/audio/german/numbers.mp3",
          content: `
            **German Numbers & Colors**
            
            **Numbers (Zahlen) 1-10:**
            1. eins - one
            2. zwei - two
            3. drei - three
            4. vier - four
            5. fünf - five
            6. sechs - six
            7. sieben - seven
            8. acht - eight
            9. neun - nine
            10. zehn - ten
            
            **Colors (Farben):**
            • rot - red
            • blau - blue
            • grün - green
            • gelb - yellow
            • schwarz - black
            • weiß - white
            • braun - brown
            • lila - purple
            
            **Exercise 1: Number Practice**
            Count in German: ___, zwei, ___, vier, ___, sechs
            
            **Exercise 2: Color Recognition**
            What color is it?
            🌹 = _____ (red)
            🌿 = _____ (green)
            ☀️ = _____ (yellow)
          `,
        },
      ],
      intermediate: [
        {
          id: "german-family",
          title: "Family & Relationships in German",
          description:
            "Learn German words for family members and relationships",
          duration: "35 mins",
          exercises: 18,
          topics: [
            "Family vocabulary",
            "Possessive pronouns",
            "Audio practice",
          ],
          downloadUrl: "/worksheets/german-family.pdf",
          audio: "/audio/german/family.mp3",
          content: `
            **German Family Vocabulary**
            
            **Family Members (Familienmitglieder):**
            • die Familie - family
            • der Vater - father
            • die Mutter - mother
            • der Sohn - son
            • die Tochter - daughter
            • der Bruder - brother
            • die Schwester - sister
            • die Großmutter - grandmother
            • der Großvater - grandfather
            
            **Possessive Pronouns:**
            • mein/meine - my
            • dein/deine - your (informal)
            • sein/seine - his
            • ihr/ihre - her
            
            **Exercise: Family Tree**
            Complete the sentences:
            1. Das ist _____ Mutter. (my)
            2. _____ Bruder ist groß. (my)
            3. Wie heißt _____ Schwester? (your)
          `,
        },
      ],
    },
    italian: {
      beginner: [
        {
          id: "italian-basics",
          title: "Italian Basics & Greetings",
          description: "Essential Italian greetings and basic expressions",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Politeness", "Pronunciation"],
          downloadUrl: "/worksheets/italian-basics.pdf",
          audio: "/audio/italian/basics.mp3",
          content: `
            **Italian Basics Worksheet**
            
            **Lesson 1: Greetings (Saluti)**
            
            **Basic Greetings:**
            • Ciao - Hello/Bye (informal)
            • Buongiorno - Good morning/day
            • Buonasera - Good evening
            • Buonanotte - Good night
            • Arrivederci - Goodbye (formal)
            • A presto - See you soon
            
            **Polite Expressions:**
            • Per favore - Please
            • Grazie - Thank you
            • Prego - You're welcome
            • Scusi - Excuse me (formal)
            • Mi dispiace - I'm sorry
            
            **Exercise 1: Complete the dialogue**
            A: _____ ! Come stai? (Hello!)
            B: _____ ! Sto bene, grazie. (Hello! I'm fine, thanks)
            A: _____ ! (Goodbye!)
            
            **Exercise 2: Match the time with greeting**
            Morning: _____
            Evening: _____
            Night: _____
          `,
        },
        {
          id: "italian-food",
          title: "Italian Food & Restaurant Vocabulary",
          description: "Learn Italian food vocabulary and restaurant phrases",
          duration: "30 mins",
          exercises: 16,
          topics: ["Food vocabulary", "Restaurant phrases", "Audio practice"],
          downloadUrl: "/worksheets/italian-food.pdf",
          audio: "/audio/italian/food.mp3",
          content: `
            **Italian Food Vocabulary**
            
            **Basic Foods (Cibo):**
            • la pasta - pasta
            • la pizza - pizza
            • il pane - bread
            • il formaggio - cheese
            • la carne - meat
            • il pesce - fish
            • l'acqua - water
            • il vino - wine
            • il caffè - coffee
            • il gelato - ice cream
            
            **At the Restaurant:**
            • Il menu, per favore - The menu, please
            • Vorrei... - I would like...
            • Il conto, per favore - The bill, please
            • È molto buono! - It's very good!
            
            **Exercise 1: Order in Italian**
            Complete: Vorrei una _____ margherita, per favore.
            
            **Exercise 2: Food Categories**
            Drinks: acqua, _____, _____
            Main dishes: pasta, _____, _____
          `,
        },
      ],
      intermediate: [
        {
          id: "italian-travel",
          title: "Travel & Directions in Italian",
          description: "Essential Italian for traveling and asking directions",
          duration: "35 mins",
          exercises: 18,
          topics: ["Travel vocabulary", "Directions", "Transportation"],
          downloadUrl: "/worksheets/italian-travel.pdf",
          audio: "/audio/italian/travel.mp3",
          content: `
            **Italian Travel Vocabulary**
            
            **Transportation (Trasporti):**
            • il treno - train
            • l'autobus - bus
            • l'aereo - airplane
            • la macchina - car
            • la bicicletta - bicycle
            • la metro - subway
            
            **Asking for Directions:**
            • Dov'è...? - Where is...?
            • Come si arriva a...? - How do you get to...?
            • È lontano? - Is it far?
            • Dritto - straight
            • A destra - to the right
            • A sinistra - to the left
            
            **Travel Phrases:**
            • Ho bisogno di aiuto - I need help
            • Parla inglese? - Do you speak English?
            • Non capisco - I don't understand
            • Può ripetere? - Can you repeat?
            
            **Exercise: Directions**
            Complete the dialogue:
            A: _____ la stazione? (Where is the station?)
            B: Vada _____ e poi a _____. (Go straight and then right)
          `,
        },
      ],
    },
    german: {
      beginner: [
        {
          id: "german-basics",
          title: "German Basics & Greetings",
          description: "Learn essential German greetings and basic phrases",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Basic phrases", "Pronunciation"],
          downloadUrl: "/worksheets/german-basics.pdf",
          audio: "/audio/german/basics.mp3",
          content: `
            **German Basics Worksheet**
            
            **Lesson 1: Greetings (Begrüßungen)**
            
            **Common Greetings:**
            • Hallo - Hello (informal)
            • Guten Tag - Good day (formal)
            • Guten Morgen - Good morning
            • Guten Abend - Good evening
            • Auf Wiedersehen - Goodbye (formal)
            • Tschüss - Bye (informal)
            
            **Pronunciation Guide:**
            • "ch" in German sounds like clearing your throat
            • "ü" is pronounced like "ee" with pursed lips
            • "ß" (sharp s) sounds like "ss"
            
            **Exercise 1: Fill in the blanks**
            1. _____ Tag! (Good day)
            2. _____ Morgen! (Good morning)
            3. _____ Wiedersehen! (Goodbye)
            
            **Exercise 2: Match the greeting to the time**
            Morning: _____
            Afternoon: _____
            Evening: _____
          `,
        },
        {
          id: "german-numbers",
          title: "German Numbers & Colors",
          description: "Learn German numbers 1-20 and basic colors",
          duration: "30 mins",
          exercises: 15,
          topics: ["Numbers 1-20", "Colors", "Audio pronunciation"],
          downloadUrl: "/worksheets/german-numbers.pdf",
          audio: "/audio/german/numbers.mp3",
          content: `
            **German Numbers & Colors**
            
            **Numbers (Zahlen) 1-10:**
            1. eins - one
            2. zwei - two
            3. drei - three
            4. vier - four
            5. fünf - five
            6. sechs - six
            7. sieben - seven
            8. acht - eight
            9. neun - nine
            10. zehn - ten
            
            **Colors (Farben):**
            • rot - red
            • blau - blue
            • grün - green
            • gelb - yellow
            • schwarz - black
            • weiß - white
            • braun - brown
            • lila - purple
            
            **Exercise 1: Number Practice**
            Count in German: ___, zwei, ___, vier, ___, sechs
            
            **Exercise 2: Color Recognition**
            What color is it?
            🌹 = _____ (red)
            🌿 = _____ (green)
            ☀️ = _____ (yellow)
          `,
        },
      ],
      intermediate: [
        {
          id: "german-family",
          title: "Family & Relationships in German",
          description:
            "Learn German words for family members and relationships",
          duration: "35 mins",
          exercises: 18,
          topics: [
            "Family vocabulary",
            "Possessive pronouns",
            "Audio practice",
          ],
          downloadUrl: "/worksheets/german-family.pdf",
          audio: "/audio/german/family.mp3",
          content: `
            **German Family Vocabulary**
            
            **Family Members (Familienmitglieder):**
            • die Familie - family
            • der Vater - father
            • die Mutter - mother
            • der Sohn - son
            • die Tochter - daughter
            • der Bruder - brother
            • die Schwester - sister
            • die Großmutter - grandmother
            • der Großvater - grandfather
            
            **Possessive Pronouns:**
            • mein/meine - my
            • dein/deine - your (informal)
            • sein/seine - his
            • ihr/ihre - her
            
            **Exercise: Family Tree**
            Complete the sentences:
            1. Das ist _____ Mutter. (my)
            2. _____ Bruder ist groß. (my)
            3. Wie heißt _____ Schwester? (your)
          `,
        },
      ],
    },
    italian: {
      beginner: [
        {
          id: "italian-basics",
          title: "Italian Basics & Greetings",
          description: "Essential Italian greetings and basic expressions",
          duration: "25 mins",
          exercises: 12,
          topics: ["Greetings", "Politeness", "Pronunciation"],
          downloadUrl: "/worksheets/italian-basics.pdf",
          audio: "/audio/italian/basics.mp3",
          content: `
            **Italian Basics Worksheet**
            
            **Lesson 1: Greetings (Saluti)**
            
            **Basic Greetings:**
            • Ciao - Hello/Bye (informal)
            • Buongiorno - Good morning/day
            • Buonasera - Good evening
            • Buonanotte - Good night
            • Arrivederci - Goodbye (formal)
            • A presto - See you soon
            
            **Polite Expressions:**
            • Per favore - Please
            • Grazie - Thank you
            • Prego - You're welcome
            • Scusi - Excuse me (formal)
            • Mi dispiace - I'm sorry
            
            **Exercise 1: Complete the dialogue**
            A: _____ ! Come stai? (Hello!)
            B: _____ ! Sto bene, grazie. (Hello! I'm fine, thanks)
            A: _____ ! (Goodbye!)
            
            **Exercise 2: Match the time with greeting**
            Morning: _____
            Evening: _____
            Night: _____
          `,
        },
        {
          id: "italian-food",
          title: "Italian Food & Restaurant Vocabulary",
          description: "Learn Italian food vocabulary and restaurant phrases",
          duration: "30 mins",
          exercises: 16,
          topics: ["Food vocabulary", "Restaurant phrases", "Audio practice"],
          downloadUrl: "/worksheets/italian-food.pdf",
          audio: "/audio/italian/food.mp3",
          content: `
            **Italian Food Vocabulary**
            
            **Basic Foods (Cibo):**
            • la pasta - pasta
            • la pizza - pizza
            • il pane - bread
            • il formaggio - cheese
            • la carne - meat
            • il pesce - fish
            • l'acqua - water
            • il vino - wine
            • il caffè - coffee
            • il gelato - ice cream
            
            **At the Restaurant:**
            • Il menu, per favore - The menu, please
            • Vorrei... - I would like...
            • Il conto, per favore - The bill, please
            • È molto buono! - It's very good!
            
            **Exercise 1: Order in Italian**
            Complete: Vorrei una _____ margherita, per favore.
            
            **Exercise 2: Food Categories**
            Drinks: acqua, _____, _____
            Main dishes: pasta, _____, _____
          `,
        },
      ],
      intermediate: [
        {
          id: "italian-travel",
          title: "Travel & Directions in Italian",
          description: "Essential Italian for traveling and asking directions",
          duration: "35 mins",
          exercises: 18,
          topics: ["Travel vocabulary", "Directions", "Transportation"],
          downloadUrl: "/worksheets/italian-travel.pdf",
          audio: "/audio/italian/travel.mp3",
          content: `
            **Italian Travel Vocabulary**
            
            **Transportation (Trasporti):**
            • il treno - train
            • l'autobus - bus
            • l'aereo - airplane
            • la macchina - car
            • la bicicletta - bicycle
            • la metro - subway
            
            **Asking for Directions:**
            • Dov'è...? - Where is...?
            • Come si arriva a...? - How do you get to...?
            • È lontano? - Is it far?
            • Dritto - straight
            • A destra - to the right
            • A sinistra - to the left
            
            **Travel Phrases:**
            • Ho bisogno di aiuto - I need help
            • Parla inglese? - Do you speak English?
            • Non capisco - I don't understand
            • Può ripetere? - Can you repeat?
            
            **Exercise: Directions**
            Complete the dialogue:
            A: _____ la stazione? (Where is the station?)
            B: Vada _____ e poi a _____. (Go straight and then right)
          `,
        },
      ],
    },
  };

  const currentWorksheets =
    worksheetData[selectedLanguage]?.[selectedLevel] || [];
  const selectedLanguageInfo = languages.find(
    (lang) => lang.id === selectedLanguage,
  );

  const handleDownload = async (worksheet) => {
    try {
      const response = await fetch(
        `${BACKEND_URL}/language-worksheets/${selectedLanguage}/${worksheet.id}/download`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ user_id: "student_1" }),
        },
      );

      if (response.ok) {
        const data = await response.json();
        toast({
          title: "Download Started",
          description: `Downloading ${worksheet.title}...`,
        });

        // Open download URL
        window.open(data.download_url, "_blank");
      } else {
        throw new Error("Download failed");
      }
    } catch (error) {
      console.error("Error downloading worksheet:", error);
      toast({
        title: "Download Failed",
        description: "Failed to download worksheet. Please try again.",
        variant: "destructive",
      });
    }
  };

  const handlePreview = (worksheet) => {
    setSelectedWorksheet(worksheet);
  };

  const closePreview = () => {
    setSelectedWorksheet(null);
  };

  if (selectedWorksheet) {
    return (
      <WorksheetViewer
        worksheet={selectedWorksheet}
        language={selectedLanguage}
        onClose={closePreview}
      />
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white min-h-screen">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Language Learning Worksheets
        </h1>
        <p className="text-gray-600">
          Interactive worksheets for Arabic, French, and Spanish beginners
        </p>
      </div>

      {/* Language Selection */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {languages.map((language) => (
          <Card
            key={language.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedLanguage === language.id
                ? "ring-2 ring-blue-500 bg-blue-50"
                : ""
            }`}
            onClick={() => setSelectedLanguage(language.id)}
          >
            <CardContent className="p-6 text-center">
              <div className="text-4xl mb-3">{language.flag}</div>
              <h3 className="text-xl font-semibold mb-2">{language.name}</h3>
              <p className="text-sm text-gray-600">{language.description}</p>
              {selectedLanguage === language.id && (
                <Badge className="mt-3">Selected</Badge>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Level Selection */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Choose Your Level</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {levels.map((level) => (
              <button
                key={level.id}
                onClick={() => setSelectedLevel(level.id)}
                className={`p-4 text-left border rounded-lg transition-colours ${
                  selectedLevel === level.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="font-semibold">{level.name}</div>
                <div className="text-sm text-gray-600">{level.description}</div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Worksheets */}
      <div className="space-y-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="text-2xl">{selectedLanguageInfo?.flag}</div>
          <h2 className="text-2xl font-bold">
            {selectedLanguageInfo?.name} -{" "}
            {levels.find((l) => l.id === selectedLevel)?.name}
          </h2>
        </div>

        {currentWorksheets.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-600 mb-2">
                No worksheets available
              </h3>
              <p className="text-gray-500">
                Worksheets for this level are coming soon!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {currentWorksheets.map((worksheet) => (
              <Card
                key={worksheet.id}
                className="hover:shadow-lg transition-shadow"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <CardTitle className="text-lg mb-2">
                        {worksheet.title}
                      </CardTitle>
                      <p className="text-gray-600 text-sm">
                        {worksheet.description}
                      </p>
                    </div>
                    <Badge variant="outline" className="ml-2">
                      <Star className="w-3 h-3 mr-1" />
                      Beginner
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {worksheet.duration}
                      </div>
                      <div className="flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" />
                        {worksheet.exercises} exercises
                      </div>
                    </div>

                    <div>
                      <h4 className="font-medium mb-2">Topics covered:</h4>
                      <div className="flex flex-wrap gap-2">
                        {worksheet.topics.map((topic, index) => (
                          <Badge
                            key={index}
                            variant="secondary"
                            className="text-xs"
                          >
                            {topic}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        onClick={() => handleDownload(worksheet)}
                        className="flex-1"
                      >
                        <Download className="w-4 h-4 mr-2" />
                        Download
                      </Button>
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={() => handlePreview(worksheet)}
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Open Worksheet
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LanguageWorksheets;
