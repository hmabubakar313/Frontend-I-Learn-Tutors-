import {
  Award,
  BookOpen,
  Brain,
  Building,
  Calculator,
  Camera,
  CheckCircle2,
  Clock,
  Cpu,
  Dumbbell,
  FlaskConical,
  Gamepad2,
  Globe,
  Heart,
  Languages,
  Lightbulb,
  MapPin,
  Microscope,
  Music,
  Palette,
  PenTool,
  Play,
  Star,
  Target,
  TreePine,
  TrendingUp,
  Trophy,
  Users,
  Video,
} from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../hooks/use-toast";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";

const ComprehensiveCurriculum = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [selectedKeyStage, setSelectedKeyStage] = useState("all");
  const [selectedSubject, setSelectedSubject] = useState("mathematics");
  const [userProgress, setUserProgress] = useState({});

  // UK Key Stages structure
  const keyStages = [
    { id: "all", name: "All Levels", description: "Browse all content" },
    {
      id: "ks1",
      name: "Key Stage 1",
      description: "Ages 5-7 (Years 1-2)",
      grades: "Reception to Year 2",
    },
    {
      id: "ks2",
      name: "Key Stage 2",
      description: "Ages 7-11 (Years 3-6)",
      grades: "Years 3-6",
    },
    {
      id: "ks3",
      name: "Key Stage 3",
      description: "Ages 11-14 (Years 7-9)",
      grades: "Years 7-9",
    },
    {
      id: "ks4",
      name: "Key Stage 4",
      description: "Ages 14-16 (Years 10-11)",
      grades: "GCSE Years",
    },
    {
      id: "ks5",
      name: "Key Stage 5",
      description: "Ages 16-18 (Years 12-13)",
      grades: "A-Level Years",
    },
  ];

  // Complete curriculum with ALL subjects
  const comprehensiveSubjects = {
    // Core Mathematics
    mathematics: {
      name: "Mathematics",
      icon: <Calculator className="w-8 h-8" />,
      colour: "bg-blue-500",
      description: "Numbers, Algebra, Geometry, Statistics",
      category: "core",
      keyStages: {
        ks1: [
          {
            id: "counting",
            title: "Counting and Numbers 1-100",
            lessons: 25,
            mastery: 92,
            practicalSessions: [
              "Count objects",
              "Number recognition",
              "Number ordering",
            ],
          },
          {
            id: "addition",
            title: "Addition and Subtraction to 20",
            lessons: 30,
            mastery: 88,
            practicalSessions: [
              "Adding with objects",
              "Mental addition",
              "Word problems",
            ],
          },
          {
            id: "shapes",
            title: "2D and 3D Shapes",
            lessons: 20,
            mastery: 95,
            practicalSessions: [
              "Shape hunting",
              "Shape sorting",
              "Drawing shapes",
            ],
          },
          {
            id: "measurement",
            title: "Length, Weight and Capacity",
            lessons: 18,
            mastery: 85,
            practicalSessions: [
              "Measuring objects",
              "Comparing sizes",
              "Using scales",
            ],
          },
          {
            id: "time",
            title: "Time and Money",
            lessons: 22,
            mastery: 78,
            practicalSessions: [
              "Reading clocks",
              "Counting coins",
              "Daily routines",
            ],
          },
        ],
        ks2: [
          {
            id: "place-value",
            title: "Place Value to 10,000",
            lessons: 28,
            mastery: 90,
            practicalSessions: [
              "Number grids",
              "Digit cards",
              "Rounding games",
            ],
          },
          {
            id: "four-operations",
            title: "Four Operations",
            lessons: 35,
            mastery: 82,
            practicalSessions: [
              "Long multiplication",
              "Division methods",
              "Problem solving",
            ],
          },
          {
            id: "fractions",
            title: "Fractions and Decimals",
            lessons: 32,
            mastery: 75,
            practicalSessions: [
              "Pizza fractions",
              "Decimal grids",
              "Fraction walls",
            ],
          },
          {
            id: "geometry",
            title: "Angles and Properties",
            lessons: 24,
            mastery: 88,
            practicalSessions: [
              "Angle hunting",
              "Shape properties",
              "Symmetry patterns",
            ],
          },
          {
            id: "data",
            title: "Statistics and Graphs",
            lessons: 20,
            mastery: 92,
            practicalSessions: [
              "Data collection",
              "Chart making",
              "Survey analysis",
            ],
          },
        ],
        ks3: [
          {
            id: "algebra-intro",
            title: "Introduction to Algebra",
            lessons: 30,
            mastery: 78,
            practicalSessions: [
              "Equation solving",
              "Formula practice",
              "Pattern recognition",
            ],
          },
          {
            id: "ratio-proportion",
            title: "Ratio and Proportion",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Recipe scaling",
              "Map scales",
              "Currency conversion",
            ],
          },
          {
            id: "geometry-advanced",
            title: "Advanced Geometry",
            lessons: 28,
            mastery: 80,
            practicalSessions: [
              "Angle calculations",
              "Area formulas",
              "Constructions",
            ],
          },
          {
            id: "probability",
            title: "Probability and Statistics",
            lessons: 22,
            mastery: 88,
            practicalSessions: [
              "Dice experiments",
              "Survey design",
              "Data interpretation",
            ],
          },
        ],
        ks4: [
          {
            id: "quadratics",
            title: "Quadratic Equations",
            lessons: 35,
            mastery: 72,
            practicalSessions: [
              "Factoring practice",
              "Formula method",
              "Graph sketching",
            ],
          },
          {
            id: "trigonometry",
            title: "Trigonometry",
            lessons: 32,
            mastery: 68,
            practicalSessions: [
              "Triangle solving",
              "Real-world applications",
              "Calculator skills",
            ],
          },
          {
            id: "calculus-intro",
            title: "Introduction to Calculus",
            lessons: 28,
            mastery: 65,
            practicalSessions: [
              "Gradient finding",
              "Area calculations",
              "Rate problems",
            ],
          },
        ],
        ks5: [
          {
            id: "pure-maths",
            title: "Pure Mathematics",
            lessons: 45,
            mastery: 58,
            practicalSessions: [
              "Proof techniques",
              "Complex analysis",
              "Advanced calculus",
            ],
          },
          {
            id: "mechanics",
            title: "Mechanics",
            lessons: 40,
            mastery: 62,
            practicalSessions: [
              "Motion problems",
              "Force analysis",
              "Projectile motion",
            ],
          },
          {
            id: "statistics-advanced",
            title: "Advanced Statistics",
            lessons: 38,
            mastery: 65,
            practicalSessions: [
              "Hypothesis testing",
              "Regression analysis",
              "Probability distributions",
            ],
          },
        ],
      },
    },

    // English Language & Literature
    english: {
      name: "English",
      icon: <BookOpen className="w-8 h-8" />,
      colour: "bg-green-500",
      description: "Reading, Writing, Literature, Grammar",
      category: "core",
      keyStages: {
        ks1: [
          {
            id: "phonics",
            title: "Phonics and Reading",
            lessons: 35,
            mastery: 88,
            practicalSessions: [
              "Letter sounds",
              "Blending practice",
              "Reading games",
            ],
          },
          {
            id: "handwriting",
            title: "Handwriting and Spelling",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Letter formation",
              "Spelling patterns",
              "Writing practice",
            ],
          },
          {
            id: "story-time",
            title: "Stories and Poetry",
            lessons: 20,
            mastery: 92,
            practicalSessions: [
              "Story telling",
              "Character analysis",
              "Poetry recitation",
            ],
          },
        ],
        ks2: [
          {
            id: "comprehension",
            title: "Reading Comprehension",
            lessons: 30,
            mastery: 82,
            practicalSessions: [
              "Text analysis",
              "Inference skills",
              "Vocabulary building",
            ],
          },
          {
            id: "creative-writing",
            title: "Creative Writing",
            lessons: 28,
            mastery: 78,
            practicalSessions: [
              "Story planning",
              "Character development",
              "Descriptive writing",
            ],
          },
          {
            id: "grammar",
            title: "Grammar and Punctuation",
            lessons: 25,
            mastery: 88,
            practicalSessions: [
              "Sentence structure",
              "Punctuation rules",
              "Grammar games",
            ],
          },
        ],
        ks3: [
          {
            id: "literature",
            title: "English Literature",
            lessons: 35,
            mastery: 75,
            practicalSessions: [
              "Text analysis",
              "Essay writing",
              "Character studies",
            ],
          },
          {
            id: "media",
            title: "Media and Non-Fiction",
            lessons: 25,
            mastery: 82,
            practicalSessions: [
              "Media analysis",
              "News writing",
              "Persuasive texts",
            ],
          },
          {
            id: "speaking",
            title: "Speaking and Listening",
            lessons: 20,
            mastery: 90,
            practicalSessions: ["Presentations", "Debates", "Drama activities"],
          },
        ],
        ks4: [
          {
            id: "gcse-literature",
            title: "GCSE Literature",
            lessons: 40,
            mastery: 70,
            practicalSessions: [
              "Text analysis",
              "Essay technique",
              "Exam practice",
            ],
          },
          {
            id: "gcse-language",
            title: "GCSE Language",
            lessons: 38,
            mastery: 72,
            practicalSessions: [
              "Creative writing",
              "Language analysis",
              "Speaking assessments",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-literature",
            title: "A-Level Literature",
            lessons: 50,
            mastery: 62,
            practicalSessions: [
              "Critical analysis",
              "Comparative studies",
              "Independent research",
            ],
          },
          {
            id: "a-level-language",
            title: "A-Level Language",
            lessons: 45,
            mastery: 65,
            practicalSessions: [
              "Language investigation",
              "Original writing",
              "Language change",
            ],
          },
        ],
      },
    },

    // Sciences
    science: {
      name: "Science",
      icon: <FlaskConical className="w-8 h-8" />,
      colour: "bg-purple-500",
      description: "Physics, Chemistry, Biology",
      category: "core",
      keyStages: {
        ks1: [
          {
            id: "plants-animals",
            title: "Plants and Animals",
            lessons: 20,
            mastery: 90,
            practicalSessions: [
              "Nature walks",
              "Plant growing",
              "Animal observations",
            ],
          },
          {
            id: "materials",
            title: "Everyday Materials",
            lessons: 18,
            mastery: 88,
            practicalSessions: [
              "Material sorting",
              "Properties testing",
              "Recycling projects",
            ],
          },
          {
            id: "humans",
            title: "Humans and Health",
            lessons: 15,
            mastery: 95,
            practicalSessions: [
              "Body parts",
              "Healthy eating",
              "Exercise activities",
            ],
          },
        ],
        ks2: [
          {
            id: "living-things",
            title: "Living Things and Habitats",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Habitat exploration",
              "Food chains",
              "Life cycles",
            ],
          },
          {
            id: "states-matter",
            title: "States of Matter",
            lessons: 22,
            mastery: 82,
            practicalSessions: [
              "Ice experiments",
              "Evaporation tests",
              "Gas demonstrations",
            ],
          },
          {
            id: "forces",
            title: "Forces and Motion",
            lessons: 20,
            mastery: 78,
            practicalSessions: [
              "Friction tests",
              "Magnet experiments",
              "Simple machines",
            ],
          },
          {
            id: "earth-space",
            title: "Earth and Space",
            lessons: 18,
            mastery: 88,
            practicalSessions: [
              "Solar system models",
              "Day/night cycles",
              "Seasonal changes",
            ],
          },
        ],
        ks3: [
          {
            id: "cells",
            title: "Cells and Organization",
            lessons: 28,
            mastery: 80,
            practicalSessions: [
              "Microscope work",
              "Cell models",
              "Tissue studies",
            ],
          },
          {
            id: "particles",
            title: "Particles and Elements",
            lessons: 30,
            mastery: 75,
            practicalSessions: [
              "Element tests",
              "Compound making",
              "Reaction observations",
            ],
          },
          {
            id: "energy",
            title: "Energy and Waves",
            lessons: 25,
            mastery: 78,
            practicalSessions: [
              "Energy transfers",
              "Wave experiments",
              "Sound investigations",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-biology",
            title: "GCSE Biology",
            lessons: 45,
            mastery: 68,
            practicalSessions: [
              "Practical investigations",
              "Data analysis",
              "Scientific method",
            ],
          },
          {
            id: "gcse-chemistry",
            title: "GCSE Chemistry",
            lessons: 42,
            mastery: 65,
            practicalSessions: [
              "Chemical reactions",
              "Quantitative analysis",
              "Industrial processes",
            ],
          },
          {
            id: "gcse-physics",
            title: "GCSE Physics",
            lessons: 40,
            mastery: 62,
            practicalSessions: [
              "Circuit building",
              "Motion analysis",
              "Energy calculations",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-biology",
            title: "A-Level Biology",
            lessons: 55,
            mastery: 58,
            practicalSessions: [
              "Advanced practicals",
              "Research projects",
              "Data interpretation",
            ],
          },
          {
            id: "a-level-chemistry",
            title: "A-Level Chemistry",
            lessons: 52,
            mastery: 55,
            practicalSessions: [
              "Synthesis routes",
              "Analytical techniques",
              "Industrial chemistry",
            ],
          },
          {
            id: "a-level-physics",
            title: "A-Level Physics",
            lessons: 50,
            mastery: 52,
            practicalSessions: [
              "Advanced experiments",
              "Mathematical modeling",
              "Research skills",
            ],
          },
        ],
      },
    },

    // World Languages
    languages: {
      name: "World Languages",
      icon: <Languages className="w-8 h-8" />,
      colour: "bg-orange-500",
      description: "Arabic, French, Spanish, Mandarin, German",
      category: "languages",
      keyStages: {
        ks1: [
          {
            id: "basic-vocabulary",
            title: "Basic Vocabulary",
            lessons: 30,
            mastery: 92,
            practicalSessions: [
              "Picture cards",
              "Songs and rhymes",
              "Simple conversations",
            ],
          },
          {
            id: "greetings",
            title: "Greetings and Introductions",
            lessons: 20,
            mastery: 95,
            practicalSessions: [
              "Role play",
              "Interactive games",
              "Cultural activities",
            ],
          },
        ],
        ks2: [
          {
            id: "family-friends",
            title: "Family and Friends",
            lessons: 25,
            mastery: 88,
            practicalSessions: [
              "Family trees",
              "Describing people",
              "Social interactions",
            ],
          },
          {
            id: "school-subjects",
            title: "School and Subjects",
            lessons: 22,
            mastery: 85,
            practicalSessions: [
              "Classroom language",
              "Subject vocabulary",
              "Timetables",
            ],
          },
          {
            id: "hobbies",
            title: "Hobbies and Interests",
            lessons: 20,
            mastery: 90,
            practicalSessions: [
              "Hobby presentations",
              "Activity descriptions",
              "Preferences",
            ],
          },
        ],
        ks3: [
          {
            id: "daily-routine",
            title: "Daily Routines and Time",
            lessons: 28,
            mastery: 82,
            practicalSessions: [
              "Time expressions",
              "Routine descriptions",
              "Planning activities",
            ],
          },
          {
            id: "food-drink",
            title: "Food and Drink",
            lessons: 25,
            mastery: 88,
            practicalSessions: [
              "Menu reading",
              "Ordering food",
              "Cooking vocabulary",
            ],
          },
          {
            id: "travel",
            title: "Travel and Transport",
            lessons: 22,
            mastery: 85,
            practicalSessions: [
              "Journey planning",
              "Directions",
              "Transportation modes",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-speaking",
            title: "GCSE Speaking Skills",
            lessons: 35,
            mastery: 75,
            practicalSessions: [
              "Conversation practice",
              "Photo descriptions",
              "Role play scenarios",
            ],
          },
          {
            id: "gcse-writing",
            title: "GCSE Writing Skills",
            lessons: 32,
            mastery: 72,
            practicalSessions: [
              "Essay writing",
              "Creative tasks",
              "Grammar practice",
            ],
          },
          {
            id: "culture",
            title: "Culture and Society",
            lessons: 25,
            mastery: 80,
            practicalSessions: [
              "Cultural comparisons",
              "Current events",
              "Literature extracts",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-literature",
            title: "A-Level Literature",
            lessons: 40,
            mastery: 68,
            practicalSessions: [
              "Text analysis",
              "Critical essays",
              "Independent reading",
            ],
          },
          {
            id: "a-level-film",
            title: "A-Level Film and Media",
            lessons: 35,
            mastery: 70,
            practicalSessions: [
              "Film analysis",
              "Media studies",
              "Contemporary issues",
            ],
          },
        ],
      },
    },

    // History
    history: {
      name: "History",
      icon: <MapPin className="w-8 h-8" />,
      colour: "bg-amber-600",
      description: "British History, World History, Historical Skills",
      category: "humanities",
      keyStages: {
        ks1: [
          {
            id: "changes",
            title: "Changes in Living Memory",
            lessons: 15,
            mastery: 90,
            practicalSessions: [
              "Family history",
              "Old vs new objects",
              "Timeline activities",
            ],
          },
          {
            id: "famous-people",
            title: "Famous Historical People",
            lessons: 18,
            mastery: 88,
            practicalSessions: [
              "Biography research",
              "Role play",
              "Timeline creation",
            ],
          },
        ],
        ks2: [
          {
            id: "stone-age",
            title: "Stone Age to Iron Age",
            lessons: 20,
            mastery: 85,
            practicalSessions: [
              "Archaeological digs",
              "Tool making",
              "Cave paintings",
            ],
          },
          {
            id: "romans",
            title: "Roman Empire and Britain",
            lessons: 22,
            mastery: 82,
            practicalSessions: [
              "Roman day",
              "Mosaic making",
              "Battle reenactments",
            ],
          },
          {
            id: "vikings",
            title: "Vikings and Anglo-Saxons",
            lessons: 18,
            mastery: 88,
            practicalSessions: [
              "Viking longships",
              "Runes writing",
              "Settlement building",
            ],
          },
          {
            id: "ancient-civilizations",
            title: "Ancient Civilizations",
            lessons: 25,
            mastery: 80,
            practicalSessions: [
              "Egyptian mummies",
              "Greek democracy",
              "Mesopotamian writing",
            ],
          },
        ],
        ks3: [
          {
            id: "medieval",
            title: "Medieval Britain 1066-1485",
            lessons: 30,
            mastery: 78,
            practicalSessions: [
              "Castle design",
              "Medieval feast",
              "Feudal system role play",
            ],
          },
          {
            id: "tudors",
            title: "Tudors and Reformation",
            lessons: 28,
            mastery: 82,
            practicalSessions: [
              "Tudor court",
              "Religious debates",
              "Portrait analysis",
            ],
          },
          {
            id: "industrial",
            title: "Industrial Revolution",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Factory conditions",
              "Railway building",
              "Social change analysis",
            ],
          },
        ],
        ks4: [
          {
            id: "world-wars",
            title: "World Wars 1914-1945",
            lessons: 35,
            mastery: 75,
            practicalSessions: [
              "Trench life simulation",
              "Propaganda analysis",
              "Peace negotiations",
            ],
          },
          {
            id: "cold-war",
            title: "Cold War 1945-1991",
            lessons: 30,
            mastery: 72,
            practicalSessions: [
              "Berlin Wall activity",
              "Space race timeline",
              "Superpower analysis",
            ],
          },
        ],
        ks5: [
          {
            id: "british-empire",
            title: "British Empire and Decolonization",
            lessons: 40,
            mastery: 68,
            practicalSessions: [
              "Empire mapping",
              "Independence movements",
              "Legacy debates",
            ],
          },
          {
            id: "modern-britain",
            title: "Modern Britain since 1951",
            lessons: 38,
            mastery: 70,
            practicalSessions: [
              "Social change analysis",
              "Political developments",
              "Cultural shifts",
            ],
          },
        ],
      },
    },

    // Geography
    geography: {
      name: "Geography",
      icon: <Globe className="w-8 h-8" />,
      colour: "bg-emerald-600",
      description: "Physical Geography, Human Geography, Skills",
      category: "humanities",
      keyStages: {
        ks1: [
          {
            id: "local-area",
            title: "Our Local Area",
            lessons: 18,
            mastery: 92,
            practicalSessions: [
              "Area mapping",
              "Feature identification",
              "Direction games",
            ],
          },
          {
            id: "weather",
            title: "Weather and Seasons",
            lessons: 15,
            mastery: 88,
            practicalSessions: [
              "Weather recording",
              "Season wheels",
              "Cloud spotting",
            ],
          },
        ],
        ks2: [
          {
            id: "uk-regions",
            title: "UK Regions and Counties",
            lessons: 22,
            mastery: 85,
            practicalSessions: [
              "Map making",
              "Regional studies",
              "City comparisons",
            ],
          },
          {
            id: "rivers-mountains",
            title: "Rivers and Mountains",
            lessons: 20,
            mastery: 82,
            practicalSessions: [
              "River models",
              "Mountain building",
              "Erosion experiments",
            ],
          },
          {
            id: "world-continents",
            title: "World Continents and Oceans",
            lessons: 18,
            mastery: 90,
            practicalSessions: [
              "World mapping",
              "Culture boxes",
              "Climate comparisons",
            ],
          },
        ],
        ks3: [
          {
            id: "tectonic-plates",
            title: "Tectonic Plates and Hazards",
            lessons: 25,
            mastery: 80,
            practicalSessions: [
              "Volcano models",
              "Earthquake simulation",
              "Hazard mapping",
            ],
          },
          {
            id: "ecosystems",
            title: "Ecosystems and Biodiversity",
            lessons: 28,
            mastery: 78,
            practicalSessions: [
              "Habitat studies",
              "Food web creation",
              "Conservation projects",
            ],
          },
          {
            id: "development",
            title: "Development and Inequality",
            lessons: 22,
            mastery: 85,
            practicalSessions: [
              "Development indicators",
              "Quality of life surveys",
              "Aid debates",
            ],
          },
        ],
        ks4: [
          {
            id: "climate-change",
            title: "Climate Change and Sustainability",
            lessons: 30,
            mastery: 75,
            practicalSessions: [
              "Carbon footprint analysis",
              "Renewable energy projects",
              "Adaptation strategies",
            ],
          },
          {
            id: "urban-geography",
            title: "Urban Geography",
            lessons: 28,
            mastery: 78,
            practicalSessions: [
              "City planning",
              "Urban problems analysis",
              "Sustainable cities",
            ],
          },
        ],
        ks5: [
          {
            id: "coastal-systems",
            title: "Coastal Systems and Management",
            lessons: 35,
            mastery: 70,
            practicalSessions: [
              "Coastal monitoring",
              "Erosion experiments",
              "Management strategies",
            ],
          },
          {
            id: "global-systems",
            title: "Global Systems and Governance",
            lessons: 32,
            mastery: 72,
            practicalSessions: [
              "Trade flow analysis",
              "Migration patterns",
              "Global governance",
            ],
          },
        ],
      },
    },

    // Computing and Computer Science
    computing: {
      name: "Computing",
      icon: <Cpu className="w-8 h-8" />,
      colour: "bg-cyan-600",
      description: "Programming, Digital Literacy, Computer Science",
      category: "technology",
      keyStages: {
        ks1: [
          {
            id: "algorithms",
            title: "Algorithms and Instructions",
            lessons: 20,
            mastery: 85,
            practicalSessions: [
              "Recipe algorithms",
              "Dance sequences",
              "Robot commands",
            ],
          },
          {
            id: "digital-literacy",
            title: "Digital Literacy",
            lessons: 18,
            mastery: 90,
            practicalSessions: [
              "Computer parts",
              "Safe searching",
              "Creating documents",
            ],
          },
        ],
        ks2: [
          {
            id: "programming",
            title: "Programming with Scratch",
            lessons: 25,
            mastery: 82,
            practicalSessions: [
              "Sprite animation",
              "Interactive stories",
              "Simple games",
            ],
          },
          {
            id: "data",
            title: "Data and Information",
            lessons: 20,
            mastery: 88,
            practicalSessions: [
              "Database creation",
              "Spreadsheet skills",
              "Data collection",
            ],
          },
          {
            id: "networks",
            title: "Networks and Internet",
            lessons: 18,
            mastery: 85,
            practicalSessions: [
              "Internet safety",
              "Email etiquette",
              "Network mapping",
            ],
          },
        ],
        ks3: [
          {
            id: "python",
            title: "Python Programming",
            lessons: 30,
            mastery: 75,
            practicalSessions: [
              "Text adventures",
              "Calculator programs",
              "Data analysis",
            ],
          },
          {
            id: "web-development",
            title: "Web Development",
            lessons: 28,
            mastery: 80,
            practicalSessions: [
              "HTML/CSS websites",
              "Interactive forms",
              "Responsive design",
            ],
          },
          {
            id: "cybersecurity",
            title: "Cybersecurity",
            lessons: 22,
            mastery: 88,
            practicalSessions: [
              "Password security",
              "Encryption activities",
              "Threat assessment",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-programming",
            title: "GCSE Programming Project",
            lessons: 35,
            mastery: 70,
            practicalSessions: [
              "Project planning",
              "Code development",
              "Testing and debugging",
            ],
          },
          {
            id: "computer-systems",
            title: "Computer Systems",
            lessons: 30,
            mastery: 75,
            practicalSessions: [
              "Hardware investigations",
              "Operating systems",
              "System performance",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-project",
            title: "A-Level Programming Project",
            lessons: 45,
            mastery: 65,
            practicalSessions: [
              "Advanced programming",
              "Software engineering",
              "Project management",
            ],
          },
          {
            id: "algorithms-complexity",
            title: "Algorithms and Complexity",
            lessons: 40,
            mastery: 68,
            practicalSessions: [
              "Algorithm analysis",
              "Optimization techniques",
              "Data structures",
            ],
          },
        ],
      },
    },

    // Art and Design
    art: {
      name: "Art & Design",
      icon: <Palette className="w-8 h-8" />,
      colour: "bg-pink-500",
      description: "Drawing, Painting, Sculpture, Digital Art",
      category: "creative",
      keyStages: {
        ks1: [
          {
            id: "drawing",
            title: "Drawing and Mark Making",
            lessons: 20,
            mastery: 95,
            practicalSessions: [
              "Pencil techniques",
              "Observational drawing",
              "Pattern making",
            ],
          },
          {
            id: "colour",
            title: "Colour and Painting",
            lessons: 18,
            mastery: 92,
            practicalSessions: [
              "Colour mixing",
              "Brush techniques",
              "Still life painting",
            ],
          },
        ],
        ks2: [
          {
            id: "sculpture",
            title: "Sculpture and 3D Art",
            lessons: 22,
            mastery: 88,
            practicalSessions: [
              "Clay modeling",
              "Papier-mâché",
              "Wire sculptures",
            ],
          },
          {
            id: "printmaking",
            title: "Printmaking",
            lessons: 20,
            mastery: 85,
            practicalSessions: [
              "Potato printing",
              "Monoprints",
              "Relief printing",
            ],
          },
          {
            id: "textiles",
            title: "Textiles and Collage",
            lessons: 18,
            mastery: 90,
            practicalSessions: ["Fabric printing", "Embroidery", "Mixed media"],
          },
        ],
        ks3: [
          {
            id: "artist-study",
            title: "Artist Studies",
            lessons: 25,
            mastery: 82,
            practicalSessions: [
              "Style analysis",
              "Artist responses",
              "Portfolio development",
            ],
          },
          {
            id: "digital-art",
            title: "Digital Art and Design",
            lessons: 28,
            mastery: 78,
            practicalSessions: [
              "Digital painting",
              "Photo editing",
              "Graphic design",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-portfolio",
            title: "GCSE Art Portfolio",
            lessons: 40,
            mastery: 75,
            practicalSessions: [
              "Personal investigations",
              "Skill development",
              "Final pieces",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-investigation",
            title: "A-Level Personal Investigation",
            lessons: 50,
            mastery: 70,
            practicalSessions: [
              "Independent research",
              "Experimental work",
              "Exhibition preparation",
            ],
          },
        ],
      },
    },

    // Music
    music: {
      name: "Music",
      icon: <Music className="w-8 h-8" />,
      colour: "bg-violet-500",
      description: "Performance, Composition, Music Theory",
      category: "creative",
      keyStages: {
        ks1: [
          {
            id: "singing",
            title: "Singing and Voice",
            lessons: 20,
            mastery: 92,
            practicalSessions: [
              "Action songs",
              "Call and response",
              "Vocal warm-ups",
            ],
          },
          {
            id: "rhythm",
            title: "Rhythm and Pulse",
            lessons: 18,
            mastery: 88,
            practicalSessions: [
              "Clapping games",
              "Body percussion",
              "Simple instruments",
            ],
          },
        ],
        ks2: [
          {
            id: "instruments",
            title: "Musical Instruments",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Recorder playing",
              "Percussion ensemble",
              "Keyboard skills",
            ],
          },
          {
            id: "composition",
            title: "Simple Composition",
            lessons: 22,
            mastery: 80,
            practicalSessions: [
              "Melody writing",
              "Rhythm patterns",
              "Musical stories",
            ],
          },
        ],
        ks3: [
          {
            id: "performance",
            title: "Musical Performance",
            lessons: 30,
            mastery: 78,
            practicalSessions: [
              "Solo performance",
              "Ensemble work",
              "Band practice",
            ],
          },
          {
            id: "music-technology",
            title: "Music Technology",
            lessons: 25,
            mastery: 82,
            practicalSessions: [
              "Digital recording",
              "Music software",
              "Sound engineering",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-performance",
            title: "GCSE Performance",
            lessons: 35,
            mastery: 72,
            practicalSessions: [
              "Solo pieces",
              "Ensemble performances",
              "Technical skills",
            ],
          },
          {
            id: "gcse-composition",
            title: "GCSE Composition",
            lessons: 30,
            mastery: 75,
            practicalSessions: [
              "Original compositions",
              "Arrangement skills",
              "Score writing",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-recital",
            title: "A-Level Recital",
            lessons: 40,
            mastery: 68,
            practicalSessions: [
              "Advanced repertoire",
              "Performance skills",
              "Musical interpretation",
            ],
          },
        ],
      },
    },

    // Physical Education
    pe: {
      name: "Physical Education",
      icon: <Dumbbell className="w-8 h-8" />,
      colour: "bg-red-500",
      description: "Sports, Fitness, Health and Wellbeing",
      category: "physical",
      keyStages: {
        ks1: [
          {
            id: "movement",
            title: "Fundamental Movement Skills",
            lessons: 25,
            mastery: 90,
            practicalSessions: [
              "Running games",
              "Jumping activities",
              "Balance challenges",
            ],
          },
          {
            id: "games",
            title: "Simple Games and Rules",
            lessons: 20,
            mastery: 88,
            practicalSessions: ["Tag games", "Ball skills", "Team activities"],
          },
        ],
        ks2: [
          {
            id: "invasion-games",
            title: "Invasion Games",
            lessons: 28,
            mastery: 82,
            practicalSessions: [
              "Football skills",
              "Basketball basics",
              "Hockey techniques",
            ],
          },
          {
            id: "athletics",
            title: "Athletics",
            lessons: 25,
            mastery: 85,
            practicalSessions: [
              "Running events",
              "Jumping skills",
              "Throwing techniques",
            ],
          },
          {
            id: "gymnastics",
            title: "Gymnastics",
            lessons: 22,
            mastery: 80,
            practicalSessions: [
              "Floor routines",
              "Apparatus work",
              "Balance beams",
            ],
          },
        ],
        ks3: [
          {
            id: "team-sports",
            title: "Team Sports",
            lessons: 30,
            mastery: 78,
            practicalSessions: [
              "Advanced tactics",
              "Position play",
              "Match analysis",
            ],
          },
          {
            id: "individual-sports",
            title: "Individual Sports",
            lessons: 25,
            mastery: 82,
            practicalSessions: ["Tennis skills", "Badminton", "Table tennis"],
          },
          {
            id: "fitness",
            title: "Health and Fitness",
            lessons: 20,
            mastery: 88,
            practicalSessions: [
              "Fitness testing",
              "Training programs",
              "Nutrition education",
            ],
          },
        ],
        ks4: [
          {
            id: "gcse-practical",
            title: "GCSE Practical Activities",
            lessons: 35,
            mastery: 75,
            practicalSessions: [
              "Sport specialisation",
              "Performance analysis",
              "Coaching skills",
            ],
          },
          {
            id: "sports-science",
            title: "Sports Science",
            lessons: 30,
            mastery: 72,
            practicalSessions: [
              "Exercise physiology",
              "Biomechanics",
              "Psychology of sport",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-performance",
            title: "A-Level Performance Analysis",
            lessons: 40,
            mastery: 68,
            practicalSessions: [
              "Elite performance",
              "Video analysis",
              "Training optimization",
            ],
          },
        ],
      },
    },

    // Design and Technology
    design: {
      name: "Design & Technology",
      icon: <PenTool className="w-8 h-8" />,
      colour: "bg-amber-500",
      description: "Product Design, Engineering, Food Technology",
      category: "technology",
      keyStages: {
        ks1: [
          {
            id: "simple-mechanisms",
            title: "Simple Mechanisms",
            lessons: 18,
            mastery: 85,
            practicalSessions: [
              "Levers and wheels",
              "Moving toys",
              "Slider mechanisms",
            ],
          },
          {
            id: "structures",
            title: "Structures and Materials",
            lessons: 15,
            mastery: 88,
            practicalSessions: [
              "Building towers",
              "Material testing",
              "Joining techniques",
            ],
          },
        ],
        ks2: [
          {
            id: "electrical-systems",
            title: "Electrical Systems",
            lessons: 22,
            mastery: 80,
            practicalSessions: [
              "Simple circuits",
              "Switches and buzzers",
              "LED projects",
            ],
          },
          {
            id: "food-technology",
            title: "Food Technology",
            lessons: 25,
            mastery: 82,
            practicalSessions: [
              "Healthy snacks",
              "Cooking techniques",
              "Food safety",
            ],
          },
        ],
        ks3: [
          {
            id: "product-design",
            title: "Product Design Process",
            lessons: 30,
            mastery: 75,
            practicalSessions: ["Design briefs", "Prototyping", "User testing"],
          },
          {
            id: "manufacturing",
            title: "Manufacturing Techniques",
            lessons: 28,
            mastery: 78,
            practicalSessions: ["CAD/CAM", "3D printing", "Workshop skills"],
          },
        ],
        ks4: [
          {
            id: "gcse-project",
            title: "GCSE Design Project",
            lessons: 40,
            mastery: 70,
            practicalSessions: [
              "Major project",
              "Portfolio development",
              "Manufacturing",
            ],
          },
        ],
        ks5: [
          {
            id: "a-level-innovation",
            title: "A-Level Innovation Project",
            lessons: 45,
            mastery: 65,
            practicalSessions: [
              "Advanced design",
              "Commercial viability",
              "Sustainability",
            ],
          },
        ],
      },
    },
  };

  const handleStartSession = (subjectId, topicId, topicTitle) => {
    toast({
      title: "🎓 Starting Study Session",
      description: `Beginning ${topicTitle} with practical activities!`,
    });

    // Navigate to the interactive lesson with practical sessions
    navigate(`/student/lessons/${subjectId}/${topicId}`);
  };

  const handleGetTutor = (subjectName) => {
    toast({
      title: "👨‍🏫 Finding Expert Tutor",
      description: `Looking for ${subjectName} tutors with practical teaching experience!`,
    });
    navigate("/student/find-tutors");
  };

  const getSubjectsByCategory = () => {
    const categories = {
      core: [],
      languages: [],
      humanities: [],
      technology: [],
      creative: [],
      physical: [],
    };

    Object.entries(comprehensiveSubjects).forEach(([key, subject]) => {
      categories[subject.category].push({ key, ...subject });
    });

    return categories;
  };

  const subjectCategories = getSubjectsByCategory();

  const filteredContent =
    selectedKeyStage === "all"
      ? Object.values(comprehensiveSubjects[selectedSubject].keyStages).flat()
      : comprehensiveSubjects[selectedSubject].keyStages[selectedKeyStage] ||
        [];

  return (
    <div className="p-8 space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">
          Complete Learning Curriculum
        </h1>
        <p className="text-xl text-gray-600 max-w-4xl mx-auto">
          Master every subject with comprehensive practical sessions and study
          materials. From core subjects to languages, creative arts, and
          technology - everything you need for academic success.
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm text-gray-500">
          <div className="flex items-center">
            <Trophy className="w-4 h-4 mr-1" />
            12 Subject Areas
          </div>
          <div className="flex items-center">
            <Target className="w-4 h-4 mr-1" />
            500+ Study Sessions
          </div>
          <div className="flex items-center">
            <Award className="w-4 h-4 mr-1" />
            1000+ Practical Activities
          </div>
        </div>
      </div>

      {/* Key Stage Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Choose Your Academic Level
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {keyStages.map((stage) => (
              <Card
                key={stage.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedKeyStage === stage.id
                    ? "ring-2 ring-blue-500 bg-blue-50"
                    : ""
                }`}
                onClick={() => setSelectedKeyStage(stage.id)}
              >
                <CardContent className="p-4 text-center">
                  <h3 className="font-semibold text-sm">{stage.name}</h3>
                  <p className="text-xs text-gray-500 mt-1">
                    {stage.description}
                  </p>
                  {stage.grades && (
                    <Badge variant="outline" className="mt-2 text-xs">
                      {stage.grades}
                    </Badge>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Subject Categories */}
      <div className="space-y-6">
        {Object.entries(subjectCategories).map(([category, subjects]) => {
          if (subjects.length === 0) return null;

          const categoryNames = {
            core: "Core Subjects",
            languages: "World Languages",
            humanities: "Humanities",
            technology: "Technology & Computing",
            creative: "Creative Arts",
            physical: "Physical Education & Health",
          };

          return (
            <Card key={category}>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <BookOpen className="w-5 h-5 mr-2" />
                  {categoryNames[category]}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {subjects.map((subject) => (
                    <Card
                      key={subject.key}
                      className={`cursor-pointer transition-all hover:shadow-lg ${
                        selectedSubject === subject.key
                          ? "ring-2 ring-blue-500 bg-blue-50"
                          : ""
                      }`}
                      onClick={() => setSelectedSubject(subject.key)}
                    >
                      <CardContent className="p-4 text-center">
                        <div
                          className={`${subject.colour} text-white rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-2`}
                        >
                          {subject.icon}
                        </div>
                        <h3 className="font-semibold text-sm">
                          {subject.name}
                        </h3>
                        <p className="text-xs text-gray-500 mt-1">
                          {subject.description}
                        </p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Study Sessions for Selected Subject */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center">
              <Lightbulb className="w-5 h-5 mr-2" />
              {comprehensiveSubjects[selectedSubject].name} Study Sessions
              {selectedKeyStage !== "all" &&
                ` - ${keyStages.find((ks) => ks.id === selectedKeyStage)?.name}`}
            </div>
            <Button
              onClick={() =>
                handleGetTutor(comprehensiveSubjects[selectedSubject].name)
              }
              className="bg-green-500 hover:bg-green-600"
              size="sm"
            >
              <Users className="w-4 h-4 mr-2" />
              Get Expert Tutor
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {filteredContent.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredContent.map((topic) => (
                <Card
                  key={topic.id}
                  className="hover:shadow-xl transition-all duration-300"
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                      {topic.title}
                    </CardTitle>

                    <div className="flex items-center space-x-4 text-sm text-gray-500 mb-3">
                      <div className="flex items-center">
                        <BookOpen className="w-4 h-4 mr-1" />
                        {topic.lessons} lessons
                      </div>
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 mr-1" />~
                        {Math.round(topic.lessons * 20)} mins
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-medium">Mastery Progress</span>
                        <Badge
                          variant={
                            topic.mastery >= 80 ? "default" : "secondary"
                          }
                        >
                          {topic.mastery}%
                        </Badge>
                      </div>
                      <Progress value={topic.mastery} className="h-2" />
                    </div>

                    {/* Practical Sessions */}
                    {topic.practicalSessions && (
                      <div className="mt-3">
                        <h4 className="text-sm font-medium text-gray-700 mb-2">
                          Practical Activities:
                        </h4>
                        <div className="space-y-1">
                          {topic.practicalSessions
                            .slice(0, 3)
                            .map((session, index) => (
                              <div
                                key={index}
                                className="flex items-center text-xs text-gray-600"
                              >
                                <CheckCircle2 className="w-3 h-3 mr-1 text-green-500" />
                                {session}
                              </div>
                            ))}
                        </div>
                      </div>
                    )}
                  </CardHeader>

                  <CardContent className="pt-0">
                    <div className="space-y-3">
                      <Button
                        className="w-full"
                        onClick={() =>
                          handleStartSession(
                            selectedSubject,
                            topic.id,
                            topic.title,
                          )
                        }
                      >
                        <Play className="w-4 h-4 mr-2" />
                        Start Study Session
                      </Button>

                      <div className="grid grid-cols-2 gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "🧠 AI Teaching Assistant",
                              description: `Getting step-by-step help for ${topic.title}`,
                            });
                            navigate("/student/ai-assistant");
                          }}
                        >
                          <Brain className="w-3 h-3 mr-1" />
                          AI Help
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            toast({
                              title: "📝 Practice Activities",
                              description: `Starting practical exercises for ${topic.title}`,
                            });
                            navigate("/student/practice");
                          }}
                        >
                          <Award className="w-3 h-3 mr-1" />
                          Practice
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No sessions available
              </h3>
              <p className="text-gray-600">
                Select a different key stage or subject to see available study
                sessions.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Quick Access Panel */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/ai-assistant")}
        >
          <CardContent className="p-6 text-center">
            <Brain className="w-8 h-8 text-purple-600 mx-auto mb-2" />
            <h3 className="font-semibold">AI Teaching Assistant</h3>
            <p className="text-sm text-gray-500">Step-by-step help</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/find-tutors")}
        >
          <CardContent className="p-6 text-center">
            <Users className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <h3 className="font-semibold">Expert Tutors</h3>
            <p className="text-sm text-gray-500">Live 1-on-1 sessions</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/study-materials")}
        >
          <CardContent className="p-6 text-center">
            <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
            <h3 className="font-semibold">Study Materials</h3>
            <p className="text-sm text-gray-500">Worksheets & resources</p>
          </CardContent>
        </Card>

        <Card
          className="hover:shadow-lg transition-shadow cursor-pointer"
          onClick={() => navigate("/student/subscriptions")}
        >
          <CardContent className="p-6 text-center">
            <Trophy className="w-8 h-8 text-orange-600 mx-auto mb-2" />
            <h3 className="font-semibold">Upgrade Plan</h3>
            <p className="text-sm text-gray-500">Unlock all features</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default ComprehensiveCurriculum;
