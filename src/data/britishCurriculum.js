// British Curriculum Study Materials with comprehensive worksheets and practice papers
export const britishCurriculumMaterials = {
  // MATHEMATICS
  Mathematics: {
    "Key Stage 1": [
      {
        id: "math-ks1-1",
        title: "Number Recognition & Counting",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Numbers 1-20", "Counting", "Number formation"],
        description: "Learn to recognise and write numbers 1-20",
        downloadUrl: "/worksheets/math-ks1-number-recognition.pdf",
        exercises: [
          { type: "counting", question: "Count the apples", answer: "5" },
          {
            type: "recognition",
            question: "Circle the number 7",
            options: ["6", "7", "9"],
          },
        ],
      },
      {
        id: "math-ks1-2",
        title: "Simple Addition & Subtraction",
        type: "practice_paper",
        difficulty: "Beginner",
        topics: ["Addition to 10", "Subtraction from 10", "Number bonds"],
        description: "Practice basic addition and subtraction",
        timeLimit: "30 minutes",
        exercises: [
          { question: "3 + 2 = ?", answer: "5", type: "calculation" },
          { question: "8 - 3 = ?", answer: "5", type: "calculation" },
        ],
      },
      {
        id: "math-ks1-3",
        title: "Shapes & Patterns",
        type: "interactive",
        difficulty: "Beginner",
        topics: ["2D shapes", "Patterns", "Sorting"],
        description: "Identify and create patterns with shapes",
      },
    ],
    "Key Stage 2": [
      {
        id: "math-ks2-1",
        title: "Times Tables Practice",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["2x, 5x, 10x tables", "Division facts", "Mental arithmetic"],
        description: "Master multiplication tables 2, 5, and 10",
        exercises: [
          { question: "7 × 5 = ?", answer: "35", type: "multiplication" },
          { question: "40 ÷ 8 = ?", answer: "5", type: "division" },
        ],
      },
      {
        id: "math-ks2-2",
        title: "Fractions & Decimals",
        type: "practice_paper",
        difficulty: "Intermediate",
        topics: ["Simple fractions", "Decimal notation", "Equivalence"],
        description: "Understand fractions and their decimal equivalents",
        timeLimit: "45 minutes",
      },
      {
        id: "math-ks2-3",
        title: "Measurement & Data",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Length", "Mass", "Volume", "Time", "Charts & graphs"],
        description: "Practical measurement and data handling",
      },
    ],
    "Key Stage 3": [
      {
        id: "math-ks3-1",
        title: "Algebra Foundations",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Variables", "Simple equations", "Substitution"],
        description: "Introduction to algebraic thinking",
        exercises: [
          { question: "Solve: x + 5 = 12", answer: "x = 7", type: "algebra" },
          {
            question: "If a = 3, find 2a + 1",
            answer: "7",
            type: "substitution",
          },
        ],
      },
      {
        id: "math-ks3-2",
        title: "Geometry & Measures",
        type: "practice_paper",
        difficulty: "Intermediate",
        topics: ["Angles", "Area", "Perimeter", "Coordinate geometry"],
        description: "Geometric calculations and reasoning",
        timeLimit: "60 minutes",
      },
    ],
    "Key Stage 4": [
      {
        id: "math-ks4-1",
        title: "GCSE Quadratic Equations",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Factoring", "Quadratic formula", "Graphs"],
        description: "Complete GCSE quadratic equations practice",
        timeLimit: "90 minutes",
        examBoard: "AQA/Edexcel/OCR",
        exercises: [
          {
            question: "Solve x² + 5x + 6 = 0",
            answer: "x = -2 or x = -3",
            type: "quadratic",
          },
        ],
      },
      {
        id: "math-ks4-2",
        title: "GCSE Statistics & Probability",
        type: "worksheet",
        difficulty: "Advanced",
        topics: ["Mean, median, mode", "Probability trees", "Correlation"],
        description: "Statistical analysis and probability calculations",
      },
    ],
  },

  // ENGLISH LITERATURE & LANGUAGE
  "English Literature": {
    "Key Stage 2": [
      {
        id: "eng-lit-ks2-1",
        title: "Poetry Analysis - Classic Poems",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Rhyme scheme", "Imagery", "Simple metaphors"],
        description: "Analyse simple poems and identify literary devices",
        texts: ["The Owl and the Pussy-Cat", "Jabberwocky"],
      },
    ],
    "Key Stage 3": [
      {
        id: "eng-lit-ks3-1",
        title: "Shakespeare Introduction",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Character analysis", "Plot summary", "Language techniques"],
        description: "Introduction to Shakespeare through Romeo and Juliet",
        texts: ["Romeo and Juliet (selected scenes)"],
      },
    ],
    "Key Stage 4": [
      {
        id: "eng-lit-ks4-1",
        title: "GCSE Macbeth Analysis",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Themes", "Character development", "Context"],
        description: "Complete GCSE Macbeth essay practice",
        timeLimit: "105 minutes",
        examBoard: "AQA/Edexcel/OCR",
        texts: ["Macbeth"],
      },
    ],
  },

  // ENGLISH LANGUAGE (separate from Literature)
  "English Language": {
    "Key Stage 1": [
      {
        id: "eng-lang-ks1-1",
        title: "Phonics and Reading",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Letter sounds", "Blending", "Simple words", "CVC words"],
        description: "Build reading skills through systematic phonics",
        exercises: [
          {
            type: "phonics",
            question: 'What sound does "ch" make?',
            answer: "/ch/",
          },
          { type: "blending", question: "Blend c-a-t", answer: "cat" },
        ],
      },
      {
        id: "eng-lang-ks1-2",
        title: "Writing Letters and Words",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Letter formation", "Capital letters", "Simple sentences"],
        description: "Learn to write letters and form simple words",
      },
    ],
    "Key Stage 2": [
      {
        id: "eng-lang-ks2-1",
        title: "Grammar Foundations",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Nouns", "Verbs", "Adjectives", "Sentence structure"],
        description: "Understanding parts of speech and sentence building",
      },
      {
        id: "eng-lang-ks2-2",
        title: "Reading Comprehension",
        type: "practice_paper",
        difficulty: "Intermediate",
        topics: ["Reading skills", "Understanding texts", "Inference"],
        description: "Develop reading comprehension and analytical skills",
        timeLimit: "45 minutes",
      },
      {
        id: "eng-lang-ks2-3",
        title: "Creative Writing",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Story writing", "Character description", "Setting"],
        description: "Express creativity through structured writing exercises",
      },
    ],
    "Key Stage 3": [
      {
        id: "eng-lang-ks3-1",
        title: "Advanced Grammar",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Complex sentences", "Punctuation", "Clauses"],
        description: "Master complex grammatical structures",
      },
      {
        id: "eng-lang-ks3-2",
        title: "Persuasive Writing",
        type: "practice_paper",
        difficulty: "Intermediate",
        topics: ["Persuasive techniques", "Argument structure", "Evidence"],
        description: "Learn to construct compelling arguments",
        timeLimit: "60 minutes",
      },
      {
        id: "eng-lang-ks3-3",
        title: "Media Analysis",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Media texts", "Bias", "Audience", "Purpose"],
        description: "Analyse media texts and understand their impact",
      },
    ],
    "Key Stage 4": [
      {
        id: "eng-lang-ks4-1",
        title: "GCSE Language Paper 1",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Reading comprehension", "Creative writing", "Analysis"],
        description: "Complete GCSE English Language Paper 1 practice",
        timeLimit: "105 minutes",
        examBoard: "AQA/Edexcel/OCR",
      },
      {
        id: "eng-lang-ks4-2",
        title: "GCSE Language Paper 2",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Non-fiction texts", "Comparison", "Viewpoints"],
        description: "Compare writers' viewpoints and perspectives",
        timeLimit: "105 minutes",
        examBoard: "AQA/Edexcel/OCR",
      },
      {
        id: "eng-lang-ks4-3",
        title: "Speaking and Listening",
        type: "interactive",
        difficulty: "Advanced",
        topics: ["Presentation skills", "Discussion", "Role play"],
        description: "Develop confident speaking and active listening skills",
      },
    ],
    "A-Levels": [
      {
        id: "eng-lang-alevel-1",
        title: "Language and Power",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Power dynamics", "Discourse analysis", "Critical theory"],
        description: "Analyse how language reflects and constructs power",
        timeLimit: "120 minutes",
        examBoard: "AQA/Edexcel/OCR",
      },
      {
        id: "eng-lang-alevel-2",
        title: "Language Change",
        type: "worksheet",
        difficulty: "Advanced",
        topics: ["Historical linguistics", "Etymology", "Semantic change"],
        description: "Study how English has evolved over time",
      },
    ],
  },

  // SCIENCES
  Science: {
    "Key Stage 2": [
      {
        id: "sci-ks2-1",
        title: "Plants & Animals",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Life cycles", "Habitats", "Food chains"],
        description: "Explore living things and their environments",
      },
      {
        id: "sci-ks2-2",
        title: "Materials & Properties",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Solids, liquids, gases", "Material properties", "Changes"],
        description: "Investigate different materials and their uses",
      },
    ],
    "Key Stage 3": [
      {
        id: "sci-ks3-1",
        title: "Chemical Reactions",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: [
          "Chemical vs physical changes",
          "Reactants & products",
          "Safety",
        ],
        description: "Understanding basic chemical reactions",
      },
    ],
  },

  Biology: {
    "Key Stage 4": [
      {
        id: "bio-ks4-1",
        title: "GCSE Cell Biology",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Cell structure", "Microscopy", "Specialised cells"],
        description: "Complete GCSE cell biology practice",
        timeLimit: "105 minutes",
        examBoard: "AQA/Edexcel/OCR",
      },
      {
        id: "bio-ks4-2",
        title: "GCSE Genetics & Evolution",
        type: "worksheet",
        difficulty: "Advanced",
        topics: ["DNA", "Inheritance", "Natural selection"],
        description: "Genetic inheritance and evolutionary theory",
      },
    ],
  },

  Chemistry: {
    "Key Stage 4": [
      {
        id: "chem-ks4-1",
        title: "GCSE Atomic Structure",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Atoms", "Elements", "Compounds", "Periodic table"],
        description: "Understanding atomic structure and the periodic table",
        timeLimit: "105 minutes",
      },
    ],
  },

  Physics: {
    "Key Stage 4": [
      {
        id: "phys-ks4-1",
        title: "GCSE Forces & Motion",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Newton's laws", "Velocity", "Acceleration", "Energy"],
        description: "Complete GCSE forces and motion practice",
        timeLimit: "105 minutes",
      },
    ],
  },

  // HUMANITIES
  History: {
    "Key Stage 2": [
      {
        id: "hist-ks2-1",
        title: "Ancient Egypt",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Pharaohs", "Pyramids", "Daily life", "Timeline"],
        description: "Explore ancient Egyptian civilization",
      },
    ],
    "Key Stage 3": [
      {
        id: "hist-ks3-1",
        title: "Medieval Britain",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Norman Conquest", "Feudal system", "Black Death"],
        description: "Medieval British history and society",
      },
    ],
    "Key Stage 4": [
      {
        id: "hist-ks4-1",
        title: "GCSE World War I",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Causes", "Trench warfare", "Treaty of Versailles"],
        description: "Complete GCSE WWI analysis",
        timeLimit: "105 minutes",
      },
    ],
  },

  Geography: {
    "Key Stage 2": [
      {
        id: "geo-ks2-1",
        title: "UK Geography",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Countries", "Capital cities", "Rivers", "Mountains"],
        description: "Learn about UK geography and landmarks",
      },
    ],
    "Key Stage 3": [
      {
        id: "geo-ks3-1",
        title: "Climate & Weather",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Weather patterns", "Climate zones", "Water cycle"],
        description: "Understanding weather and climate systems",
      },
    ],
    "Key Stage 4": [
      {
        id: "geo-ks4-1",
        title: "GCSE Tectonics",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Plate tectonics", "Earthquakes", "Volcanoes"],
        description: "Complete GCSE tectonics practice",
        timeLimit: "90 minutes",
      },
    ],
  },

  // LANGUAGES
  French: {
    "Key Stage 2": [
      {
        id: "fr-ks2-1",
        title: "French Greetings & Numbers",
        type: "worksheet",
        difficulty: "Beginner",
        topics: ["Basic greetings", "Numbers 1-20", "Pronunciation"],
        description: "Essential French vocabulary for beginners",
        audio: true,
      },
    ],
    "Key Stage 4": [
      {
        id: "fr-ks4-1",
        title: "GCSE French Reading",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Reading comprehension", "Vocabulary", "Grammar"],
        description: "GCSE French reading practice",
        timeLimit: "60 minutes",
      },
    ],
  },

  // COMPUTER SCIENCE
  "Computer Science": {
    "Key Stage 3": [
      {
        id: "cs-ks3-1",
        title: "Programming Basics",
        type: "worksheet",
        difficulty: "Intermediate",
        topics: ["Algorithms", "Flowcharts", "Simple coding"],
        description: "Introduction to computational thinking",
      },
    ],
    "Key Stage 4": [
      {
        id: "cs-ks4-1",
        title: "GCSE Python Programming",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Python syntax", "Data structures", "Problem solving"],
        description: "Complete GCSE programming practice",
        timeLimit: "120 minutes",
      },
    ],
  },

  // BUSINESS STUDIES
  "Business Studies": {
    "Key Stage 4": [
      {
        id: "bus-ks4-1",
        title: "GCSE Business Enterprise",
        type: "practice_paper",
        difficulty: "Advanced",
        topics: ["Entrepreneurship", "Market research", "Business plans"],
        description: "Business enterprise and entrepreneurship",
        timeLimit: "90 minutes",
      },
    ],
  },
  "A-Levels": [
    {
      id: "math-alevel-1",
      title: "A-Level Pure Mathematics - Core 1",
      type: "practice_paper",
      difficulty: "Advanced",
      topics: [
        "Algebra and functions",
        "Coordinate geometry",
        "Sequences and series",
        "Differentiation",
        "Integration",
      ],
      description: "Complete A-Level Pure Mathematics Core 1 practice paper",
      timeLimit: "90 minutes",
      examBoard: "AQA/Edexcel/OCR",
      exercises: [
        {
          question: "Find dy/dx when y = 3x³ - 2x² + 5x - 1",
          answer: "dy/dx = 9x² - 4x + 5",
          type: "differentiation",
        },
        {
          question: "Solve the equation 2^(x+1) = 8^(x-2)",
          answer: "x = 5",
          type: "exponential",
        },
        {
          question: "Find ∫(4x³ - 6x² + 2x) dx",
          answer: "x⁴ - 2x³ + x² + c",
          type: "integration",
        },
      ],
    },
    {
      id: "math-alevel-2",
      title: "A-Level Pure Mathematics - Core 2",
      type: "practice_paper",
      difficulty: "Advanced",
      topics: [
        "Logarithms and exponentials",
        "Trigonometry",
        "Geometric sequences",
        "Binomial theorem",
        "Radians",
      ],
      description: "Advanced pure mathematics concepts and applications",
      timeLimit: "90 minutes",
      examBoard: "AQA/Edexcel/OCR",
      exercises: [
        {
          question: "Solve log₂(x) + log₂(x-3) = 2",
          answer: "x = 4",
          type: "logarithms",
        },
        {
          question: "Find the exact value of sin(π/6) + cos(π/3)",
          answer: "1",
          type: "trigonometry",
        },
        {
          question: "Expand (2x + 3)⁵ up to the term in x³",
          answer: "243 + 810x + 1080x² + 720x³",
          type: "binomial",
        },
      ],
    },
    {
      id: "math-alevel-3",
      title: "A-Level Statistics & Mechanics",
      type: "practice_paper",
      difficulty: "Advanced",
      topics: [
        "Statistical distributions",
        "Hypothesis testing",
        "Forces and equilibrium",
        "Kinematics",
        "Projectile motion",
      ],
      description: "Applied mathematics including statistics and mechanics",
      timeLimit: "90 minutes",
      examBoard: "AQA/Edexcel/OCR",
      exercises: [
        {
          question:
            "A particle moves with velocity v = 3t² - 2t + 1. Find displacement when t = 4",
          answer: "s = t³ - t² + t + c, s(4) = 52 + c",
          type: "kinematics",
        },
        {
          question:
            "Test H₀: μ = 50 vs H₁: μ ≠ 50 with sample mean 52, σ = 5, n = 25",
          answer: "z = 2, critical value ±1.96, reject H₀",
          type: "hypothesis_testing",
        },
      ],
    },
    {
      id: "math-alevel-4",
      title: "A-Level Further Pure Mathematics",
      type: "practice_paper",
      difficulty: "Advanced",
      topics: [
        "Complex numbers",
        "Matrices",
        "Proof by induction",
        "Differential equations",
        "Hyperbolic functions",
      ],
      description:
        "Advanced Further Mathematics concepts for university preparation",
      timeLimit: "90 minutes",
      examBoard: "AQA/Edexcel/OCR",
      exercises: [
        {
          question: "Find the modulus and argument of z = 3 + 4i",
          answer: "|z| = 5, arg(z) = arctan(4/3)",
          type: "complex_numbers",
        },
        {
          question: "Solve the differential equation dy/dx = 2xy",
          answer: "y = Ae^(x²)",
          type: "differential_equations",
        },
        {
          question: "Find the inverse of matrix [[2,1],[3,2]]",
          answer: "[[2,-1],[-3,2]]",
          type: "matrices",
        },
      ],
    },
    {
      id: "math-alevel-5",
      title: "A-Level Decision Mathematics",
      type: "worksheet",
      difficulty: "Advanced",
      topics: [
        "Algorithms",
        "Graph theory",
        "Linear programming",
        "Critical path analysis",
        "Game theory",
      ],
      description: "Discrete mathematics and operational research methods",
      timeLimit: "90 minutes",
      examBoard: "AQA/Edexcel/OCR",
    },
    {
      id: "math-alevel-6",
      title: "A-Level Calculus Mastery",
      type: "interactive",
      difficulty: "Advanced",
      topics: [
        "Advanced integration",
        "Differential equations",
        "Parametric differentiation",
        "Implicit differentiation",
        "Integration by parts",
      ],
      description: "Master advanced calculus techniques for A-Level success",
      exercises: [
        {
          question: "Find ∫x sin(x) dx using integration by parts",
          answer: "sin(x) - x cos(x) + c",
          type: "integration_by_parts",
        },
        {
          question: "Find dy/dx when x² + y² = 25",
          answer: "dy/dx = -x/y",
          type: "implicit_differentiation",
        },
      ],
    },
    {
      id: "math-alevel-7",
      title: "A-Level Coordinate Geometry",
      type: "worksheet",
      difficulty: "Advanced",
      topics: [
        "Parametric equations",
        "Polar coordinates",
        "Conic sections",
        "Curve sketching",
        "Transformations",
      ],
      description: "Advanced coordinate geometry and curve analysis",
    },
    {
      id: "math-alevel-8",
      title: "A-Level Proof & Mathematical Reasoning",
      type: "worksheet",
      difficulty: "Advanced",
      topics: [
        "Proof by induction",
        "Proof by contradiction",
        "Direct proof",
        "Mathematical logic",
        "Set theory",
      ],
      description: "Develop mathematical reasoning and proof techniques",
    },
  ],
};

// Study session templates for AI tutoring
export const studySessionTemplates = {
  Mathematics: {
    beginner: {
      duration: "30 minutes",
      structure: [
        "Warm-up (5 min)",
        "Concept explanation (15 min)",
        "Practice problems (10 min)",
      ],
      topics: [
        "Number recognition",
        "Basic operations",
        "Simple word problems",
      ],
    },
    intermediate: {
      duration: "45 minutes",
      structure: [
        "Review (5 min)",
        "New concept (20 min)",
        "Guided practice (15 min)",
        "Independent work (5 min)",
      ],
      topics: ["Fractions", "Decimals", "Basic algebra", "Geometry"],
    },
    advanced: {
      duration: "60 minutes",
      structure: [
        "Recap (5 min)",
        "Complex problems (25 min)",
        "Exam techniques (20 min)",
        "Q&A (10 min)",
      ],
      topics: [
        "Quadratic equations",
        "Trigonometry",
        "Statistics",
        "Calculus basics",
      ],
    },
  },
  "English Literature": {
    beginner: {
      duration: "30 minutes",
      structure: [
        "Reading (10 min)",
        "Discussion (15 min)",
        "Creative activity (5 min)",
      ],
      topics: ["Simple stories", "Character identification", "Basic themes"],
    },
    intermediate: {
      duration: "45 minutes",
      structure: [
        "Text analysis (15 min)",
        "Literary devices (15 min)",
        "Writing exercise (15 min)",
      ],
      topics: ["Poetry analysis", "Character development", "Plot structure"],
    },
    advanced: {
      duration: "60 minutes",
      structure: [
        "Close reading (20 min)",
        "Critical analysis (25 min)",
        "Essay planning (15 min)",
      ],
      topics: [
        "Shakespeare",
        "Modern texts",
        "Critical approaches",
        "Exam technique",
      ],
    },
  },
  Science: {
    beginner: {
      duration: "30 minutes",
      structure: [
        "Observation (10 min)",
        "Simple experiment (15 min)",
        "Recording (5 min)",
      ],
      topics: ["Living vs non-living", "Basic materials", "Simple changes"],
    },
    intermediate: {
      duration: "45 minutes",
      structure: [
        "Theory (15 min)",
        "Practical work (20 min)",
        "Analysis (10 min)",
      ],
      topics: ["Chemical reactions", "Forces", "Life processes"],
    },
    advanced: {
      duration: "60 minutes",
      structure: [
        "Complex theory (20 min)",
        "Problem solving (25 min)",
        "Exam practice (15 min)",
      ],
      topics: ["Advanced chemistry", "Physics calculations", "Biology systems"],
    },
  },
  History: {
    beginner: {
      duration: "30 minutes",
      structure: [
        "Timeline activity (10 min)",
        "Story telling (15 min)",
        "Art/craft (5 min)",
      ],
      topics: ["Local history", "Famous people", "Important events"],
    },
    intermediate: {
      duration: "45 minutes",
      structure: [
        "Source analysis (15 min)",
        "Cause and effect (20 min)",
        "Timeline work (10 min)",
      ],
      topics: ["Medieval Britain", "Tudor period", "Industrial Revolution"],
    },
    advanced: {
      duration: "60 minutes",
      structure: [
        "Source evaluation (20 min)",
        "Essay structure (25 min)",
        "Exam technique (15 min)",
      ],
      topics: ["World Wars", "Social change", "Political developments"],
    },
  },
  Geography: {
    beginner: {
      duration: "30 minutes",
      structure: [
        "Map work (10 min)",
        "Physical features (15 min)",
        "Quiz (5 min)",
      ],
      topics: ["Local area", "UK geography", "Basic map skills"],
    },
    intermediate: {
      duration: "45 minutes",
      structure: [
        "Case study (20 min)",
        "Data analysis (15 min)",
        "Skills practice (10 min)",
      ],
      topics: ["Weather and climate", "Rivers", "Settlements"],
    },
    advanced: {
      duration: "75 minutes",
      structure: [
        "Advanced theory (30 min)",
        "University preparation (25 min)",
        "Independent research (20 min)",
      ],
      topics: [
        "A-Level specialisation",
        "Extended essays",
        "Critical evaluation",
      ],
    },
  },
  "A-Level Mathematics": {
    advanced: {
      duration: "90 minutes",
      structure: [
        "Pure maths concepts (35 min)",
        "Applied problems (30 min)",
        "Exam technique (25 min)",
      ],
      topics: [
        "Calculus",
        "Complex numbers",
        "Differential equations",
        "Statistics",
        "Mechanics",
        "Decision maths",
      ],
    },
  },
  "Further Mathematics": {
    advanced: {
      duration: "90 minutes",
      structure: [
        "Advanced pure (40 min)",
        "Applied further (30 min)",
        "Problem solving (20 min)",
      ],
      topics: [
        "Matrix algebra",
        "Hyperbolic functions",
        "Polar coordinates",
        "Numerical methods",
      ],
    },
  },
};
