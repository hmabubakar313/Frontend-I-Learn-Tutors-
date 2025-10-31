import {
  AtomIcon,
  BookOpen,
  Brain,
  Calculator,
  Clock,
  Dna,
  Eye,
  FlaskConical,
  Globe,
  Headphones,
  Languages,
  Maximize2,
  Microscope,
  Pause,
  Play,
  RotateCcw,
  Star,
  Volume2,
  VolumeX,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";

const VisualLearningHub = () => {
  const [selectedCategory, setSelectedCategory] = useState("chemistry");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioEnabled, setAudioEnabled] = useState(true);

  // Science experiment video content (Khan Academy style)
  const scienceVideos = {
    chemistry: [
      {
        id: "chem001",
        title: "Acids and Bases - pH Scale Demonstration",
        description:
          "Interactive demonstration of how acids and bases work using household items",
        duration: "8:45",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/Kw2WsXIgO_U/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/Kw2WsXIgO_U",
        topics: ["pH Scale", "Acids", "Bases", "Indicators"],
        difficulty: "Intermediate",
        views: "125K",
        rating: 4.8,
      },
      {
        id: "chem002",
        title: "Chemical Reactions - Combustion Experiment",
        description:
          "Safe demonstration of combustion reactions and energy release",
        duration: "6:30",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/51-6QCJTAjU/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/51-6QCJTAjU",
        topics: ["Combustion", "Energy", "Chemical Reactions"],
        difficulty: "Beginner",
        views: "89K",
        rating: 4.9,
      },
      {
        id: "chem003",
        title: "Organic Chemistry - Carbon Compounds",
        description:
          "Understanding organic molecules through 3D models and animations",
        duration: "12:20",
        level: "A-Level",
        thumbnail: "https://img.youtube.com/vi/UC2lJy6xuNs/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/UC2lJy6xuNs",
        topics: ["Organic Chemistry", "Carbon", "Molecules"],
        difficulty: "Advanced",
        views: "67K",
        rating: 4.7,
      },
    ],
    biology: [
      {
        id: "bio001",
        title: "Cell Division - Mitosis Animation",
        description: "Step-by-step animation of cell division process",
        duration: "10:15",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/L0k-enzoeOM/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/L0k-enzoeOM",
        topics: ["Cell Division", "Mitosis", "DNA"],
        difficulty: "Intermediate",
        views: "234K",
        rating: 4.9,
      },
      {
        id: "bio002",
        title: "Photosynthesis - Light and Dark Reactions",
        description:
          "Detailed explanation of how plants convert light into energy",
        duration: "9:45",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/g78utcLQrJ4/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/g78utcLQrJ4",
        topics: ["Photosynthesis", "Plants", "Energy"],
        difficulty: "Intermediate",
        views: "187K",
        rating: 4.8,
      },
      {
        id: "bio003",
        title: "Human Heart - Anatomy and Function",
        description:
          "3D model exploration of heart anatomy and blood circulation",
        duration: "11:30",
        level: "A-Level",
        thumbnail: "https://img.youtube.com/vi/5c2h3eG1FXw/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/5c2h3eG1FXw",
        topics: ["Heart", "Circulation", "Anatomy"],
        difficulty: "Advanced",
        views: "156K",
        rating: 4.9,
      },
    ],
    physics: [
      {
        id: "phy001",
        title: "Electromagnetic Waves - Spectrum Demonstration",
        description:
          "Visual demonstration of electromagnetic spectrum and wave properties",
        duration: "7:20",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/cfXzwh3KadE/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/cfXzwh3KadE",
        topics: ["Waves", "Electromagnetic Spectrum", "Light"],
        difficulty: "Intermediate",
        views: "98K",
        rating: 4.7,
      },
      {
        id: "phy002",
        title: "Gravity and Motion - Galileo Experiments",
        description:
          "Recreating Galileo famous experiments with modern equipment",
        duration: "8:55",
        level: "GCSE",
        thumbnail: "https://img.youtube.com/vi/E43-CfukEgs/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/E43-CfukEgs",
        topics: ["Gravity", "Motion", "Physics Laws"],
        difficulty: "Beginner",
        views: "145K",
        rating: 4.8,
      },
    ],
  };

  // Little Learners content (Ages 3-5)
  const littleLearnersContent = {
    videos: [
      {
        id: "ll001",
        title: "ABC Song with Animals",
        description: "Learn the alphabet with fun animal characters and sounds",
        duration: "3:45",
        age: "3-4",
        thumbnail: "https://img.youtube.com/vi/75p-N9YKqNo/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/75p-N9YKqNo",
        topics: ["Letters", "Animals", "Sounds"],
        type: "Animated Song",
      },
      {
        id: "ll002",
        title: "Counting to 10 with Colorful Blocks",
        description:
          "Interactive counting lesson with bright, engaging visuals",
        duration: "4:20",
        age: "3-5",
        thumbnail: "https://img.youtube.com/vi/DR-cfDsHCGA/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/DR-cfDsHCGA",
        topics: ["Numbers", "Counting", "Colors"],
        type: "Interactive Learning",
      },
      {
        id: "ll003",
        title: "Shapes Song - Circle, Square, Triangle",
        description: "Learn basic shapes through catchy songs and animations",
        duration: "3:30",
        age: "3-4",
        thumbnail: "https://img.youtube.com/vi/TJhfi7dZDak/maxresdefault.jpg",
        video_url: "https://www.youtube.com/embed/TJhfi7dZDak",
        topics: ["Shapes", "Geometry", "Recognition"],
        type: "Musical Learning",
      },
    ],
    audio: [
      {
        id: "lla001",
        title: "Phonics Sounds - A to Z",
        description:
          "Clear pronunciation of each letter sound for phonics learning",
        duration: "5:15",
        age: "3-5",
        topics: ["Phonics", "Letters", "Pronunciation"],
        audio_url: "/audio/phonics-a-to-z.mp3",
      },
      {
        id: "lla002",
        title: "Number Songs Collection",
        description: "Catchy songs for learning numbers 1 to 20",
        duration: "8:45",
        age: "3-5",
        topics: ["Numbers", "Counting", "Music"],
        audio_url: "/audio/number-songs.mp3",
      },
    ],
  };

  const categories = [
    {
      id: "chemistry",
      name: "Chemistry",
      icon: <FlaskConical className="w-5 h-5" />,
      color: "bg-green-500",
    },
    {
      id: "biology",
      name: "Biology",
      icon: <Dna className="w-5 h-5" />,
      color: "bg-blue-500",
    },
    {
      id: "physics",
      name: "Physics",
      icon: <AtomIcon className="w-5 h-5" />,
      color: "bg-purple-500",
    },
    {
      id: "little-learners",
      name: "Little Learners",
      icon: <Brain className="w-5 h-5" />,
      color: "bg-pink-500",
    },
  ];

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "Beginner":
        return "bg-green-100 text-green-800";
      case "Intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "Advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const playAudio = async (text, language = "en") => {
    if (!audioEnabled) return;

    try {
      // Use Web Speech API for real audio
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === "en" ? "en-GB" : language;
      utterance.rate = 0.8;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      speechSynthesis.speak(utterance);
    } catch (error) {
      console.log("Audio not supported in this browser");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            🎬 Visual Learning Hub
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Immersive science experiments, interactive demonstrations, and
            engaging content for all ages - from little learners to A-Level
            students
          </p>
        </div>

        {/* Category Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-300 ${
                selectedCategory === category.id
                  ? `${category.color} text-white shadow-lg scale-105`
                  : "bg-white text-gray-700 hover:bg-gray-100 border"
              }`}
            >
              {category.icon}
              <span className="font-medium">{category.name}</span>
            </Button>
          ))}
        </div>

        {/* Audio Controls */}
        <div className="flex justify-center mb-6">
          <Button
            onClick={() => setAudioEnabled(!audioEnabled)}
            className={`flex items-center space-x-2 ${
              audioEnabled
                ? "bg-green-500 hover:bg-green-600"
                : "bg-gray-500 hover:bg-gray-600"
            } text-white`}
          >
            {audioEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
            <span>{audioEnabled ? "Audio Enabled" : "Audio Disabled"}</span>
          </Button>
        </div>

        {/* Content Display */}
        {selectedCategory === "little-learners" ? (
          <div className="space-y-8">
            {/* Little Learners Videos */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Play className="w-6 h-6 mr-2 text-pink-500" />
                Video Learning (Ages 3-5)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {littleLearnersContent.videos.map((video) => (
                  <Card
                    key={video.id}
                    className="hover:shadow-lg transition-shadow cursor-pointer"
                  >
                    <div className="relative">
                      <img
                        src={video.thumbnail}
                        alt={video.title}
                        className="w-full h-48 object-cover rounded-t-lg"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Button
                          onClick={() => {
                            setSelectedVideo(video);
                            playAudio(`Now playing: ${video.title}`);
                          }}
                          className="bg-pink-500 hover:bg-pink-600 text-white rounded-full p-3"
                        >
                          <Play className="w-8 h-8" />
                        </Button>
                      </div>
                      <Badge className="absolute top-2 right-2 bg-pink-500 text-white">
                        Age {video.age}
                      </Badge>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-lg mb-2">
                        {video.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-3">
                        {video.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-500 flex items-center">
                          <Clock className="w-4 h-4 mr-1" />
                          {video.duration}
                        </span>
                        <Badge className="bg-pink-100 text-pink-800">
                          {video.type}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Little Learners Audio */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                <Headphones className="w-6 h-6 mr-2 text-pink-500" />
                Audio Learning (Ages 3-5)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {littleLearnersContent.audio.map((audio) => (
                  <Card
                    key={audio.id}
                    className="hover:shadow-lg transition-shadow"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start space-x-4">
                        <div className="bg-pink-500 p-3 rounded-full">
                          <Headphones className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg mb-2">
                            {audio.title}
                          </h3>
                          <p className="text-gray-600 text-sm mb-3">
                            {audio.description}
                          </p>
                          <div className="flex items-center justify-between">
                            <span className="text-sm text-gray-500 flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              {audio.duration}
                            </span>
                            <Button
                              onClick={() => playAudio(audio.title)}
                              className="bg-pink-500 hover:bg-pink-600 text-white"
                              size="sm"
                            >
                              <Play className="w-4 h-4 mr-1" />
                              Play Audio
                            </Button>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Science Videos */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scienceVideos[selectedCategory]?.map((video) => (
              <Card
                key={video.id}
                className="hover:shadow-xl transition-all duration-300"
              >
                <div className="relative">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <Button
                      onClick={() => {
                        setSelectedVideo(video);
                        playAudio(
                          `Starting science experiment: ${video.title}`,
                        );
                      }}
                      className="bg-blue-500 hover:bg-blue-600 text-white rounded-full p-4"
                    >
                      <Play className="w-8 h-8" />
                    </Button>
                  </div>
                  <Badge className="absolute top-2 left-2 bg-blue-500 text-white">
                    {video.level}
                  </Badge>
                  <Badge
                    className={`absolute top-2 right-2 ${getDifficultyColor(video.difficulty)}`}
                  >
                    {video.difficulty}
                  </Badge>
                </div>
                <CardContent className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{video.title}</h3>
                  <p className="text-gray-600 text-sm mb-4">
                    {video.description}
                  </p>

                  <div className="flex flex-wrap gap-1 mb-4">
                    {video.topics.map((topic, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {topic}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {video.duration}
                    </span>
                    <span className="flex items-center">
                      <Eye className="w-4 h-4 mr-1" />
                      {video.views}
                    </span>
                    <span className="flex items-center">
                      <Star className="w-4 h-4 mr-1 text-yellow-500 fill-current" />
                      {video.rating}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Video Player Modal */}
        {selectedVideo && (
          <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg max-w-4xl w-full max-h-full overflow-auto">
              <div className="flex items-center justify-between p-4 border-b">
                <h2 className="text-xl font-semibold">{selectedVideo.title}</h2>
                <Button
                  onClick={() => setSelectedVideo(null)}
                  variant="outline"
                  size="sm"
                >
                  Close
                </Button>
              </div>
              <div className="p-4">
                <div className="aspect-video mb-4">
                  <iframe
                    src={selectedVideo.video_url}
                    title={selectedVideo.title}
                    className="w-full h-full rounded-lg"
                    allowFullScreen
                  />
                </div>
                <p className="text-gray-600 mb-4">
                  {selectedVideo.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedVideo.topics?.map((topic, index) => (
                    <Badge key={index} variant="outline">
                      {topic}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VisualLearningHub;
