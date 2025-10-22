// Mock data for ILearn Tutors App

export const mockStudents = [
  {
    id: '1',
    name: 'Emma Watson',
    age: 14,
    keyStage: 'Key Stage 4',
    subjects: ['Mathematics', 'English Literature', 'Physics'],
    parentId: 'parent1',
    progressData: {
      mathematics: { completed: 75, grade: 'B+' },
      english: { completed: 82, grade: 'A-' },
      physics: { completed: 68, grade: 'B' }
    },
    upcomingSessions: [
      { id: '1', subject: 'Mathematics', tutor: 'Dr. Sarah Johnson', date: '2025-06-15', time: '14:00' },
      { id: '2', subject: 'Physics', tutor: 'Prof. Michael Chen', date: '2025-06-16', time: '15:30' }
    ]
  },
  {
    id: '2',
    name: 'James Potter',
    age: 11,
    keyStage: 'Key Stage 3',
    subjects: ['Mathematics', 'Science', 'English'],
    parentId: 'parent2',
    progressData: {
      mathematics: { completed: 60, grade: 'B' },
      science: { completed: 73, grade: 'B+' },
      english: { completed: 55, grade: 'C+' }
    },
    upcomingSessions: [
      { id: '3', subject: 'Mathematics', tutor: 'Ms. Alice Brown', date: '2025-06-15', time: '10:00' }
    ]
  }
];

export const mockTutors = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    subjects: ['Mathematics', 'Further Mathematics'],
    qualifications: ['PhD Mathematics', 'GCSE/A-Level Examiner'],
    experience: '8 years',
    rating: 4.9,
    hourlyRate: 45,
    keyStages: ['Key Stage 3', 'Key Stage 4', 'A-Levels'],
    availability: ['Monday 14:00-18:00', 'Wednesday 14:00-18:00', 'Friday 14:00-18:00'],
    bio: 'Senior Mathematics specialist at ILearn Tutors with expertise in GCSE and A-Level preparation.',
    image: 'https://images.unsplash.com/photo-1494790108755-2616c560d6d2?w=150&h=150&fit=crop&crop=face',
    centerRole: 'Senior Mathematics Tutor',
    employeeId: 'MM001'
  },
  {
    id: '2',
    name: 'Prof. Michael Chen',
    subjects: ['Physics', 'Chemistry', 'Mathematics'],
    qualifications: ['MSc Physics', 'QTS', 'Cambridge Examiner'],
    experience: '12 years',
    rating: 4.8,
    hourlyRate: 50,
    keyStages: ['Key Stage 4', 'A-Levels'],
    availability: ['Tuesday 15:00-19:00', 'Thursday 15:00-19:00', 'Saturday 10:00-16:00'],
    bio: 'Lead Science Department tutor at ILearn Tutors specialising in exam preparation and university admissions.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    centerRole: 'Head of Sciences',
    employeeId: 'MM002'
  },
  {
    id: '3',
    name: 'Ms. Alice Brown',
    subjects: ['English Literature', 'English Language', 'Creative Writing'],
    qualifications: ['BA English Literature', 'PGCE', 'AQA Examiner'],
    experience: '6 years',
    rating: 4.7,
    hourlyRate: 40,
    keyStages: ['Key Stage 2', 'Key Stage 3', 'Key Stage 4'],
    availability: ['Monday 10:00-14:00', 'Wednesday 10:00-14:00', 'Friday 10:00-14:00'],
    bio: 'ILearn Tutors English specialist helping students discover the joy of literature and master language skills.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
    centerRole: 'English Department Tutor',
    employeeId: 'MM003'
  },
  {
    id: '4',
    name: 'Mme. Claire Dubois',
    subjects: ['French', 'French Literature'],
    qualifications: ['MA French Literature', 'PGCE Modern Languages', 'DELF/DALF Examiner'],
    experience: '10 years',
    rating: 4.9,
    hourlyRate: 42,
    keyStages: ['Key Stage 2', 'Key Stage 3', 'Key Stage 4', 'A-Levels'],
    availability: ['Monday 13:00-17:00', 'Tuesday 13:00-17:00', 'Thursday 13:00-17:00'],
    bio: 'Native French speaker and ILearn Tutors Languages specialist with expertise in French culture, literature, and exam preparation.',
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face',
    centerRole: 'French Language Tutor',
    employeeId: 'MM004'
  },
  {
    id: '5',
    name: 'Sr. Carlos Rodríguez',
    subjects: ['Spanish', 'Spanish Literature'],
    qualifications: ['BA Hispanic Studies', 'PGCE Modern Languages', 'DELE Examiner'],
    experience: '8 years',
    rating: 4.8,
    hourlyRate: 40,
    keyStages: ['Key Stage 2', 'Key Stage 3', 'Key Stage 4', 'A-Levels'],
    availability: ['Tuesday 14:00-18:00', 'Wednesday 14:00-18:00', 'Friday 14:00-18:00'],
    bio: 'Native Spanish speaker from Madrid specialising in Spanish language, culture, and GCSE/A-Level preparation at ILearn Tutors.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
    centerRole: 'Spanish Language Tutor',
    employeeId: 'MM005'
  },
  {
    id: '6',
    name: 'Dr. Amira Hassan',
    subjects: ['Arabic', 'Islamic Studies'],
    qualifications: ['PhD Arabic Literature', 'PGCE Modern Languages', 'Al-Azhar University Graduate'],
    experience: '12 years',
    rating: 4.9,
    hourlyRate: 45,
    keyStages: ['Key Stage 2', 'Key Stage 3', 'Key Stage 4', 'A-Levels'],
    availability: ['Monday 15:00-19:00', 'Wednesday 15:00-19:00', 'Saturday 10:00-14:00'],
    bio: 'Native Arabic speaker and Islamic Studies expert at ILearn Tutors, specialising in Modern Standard Arabic, classical texts, and cultural studies.',
    image: 'https://images.unsplash.com/photo-1594736797933-d0401ba6fe65?w=150&h=150&fit=crop&crop=face',
    centerRole: 'Arabic Language & Culture Tutor',
    employeeId: 'MM006'
  }
];

export const mockParents = [
  {
    id: 'parent1',
    name: 'Mrs. Helen Watson',
    email: 'helen.watson@email.com',
    children: ['1'],
    paymentMethod: '**** **** **** 4532',
    totalSpent: 450.00
  },
  {
    id: 'parent2',
    name: 'Mr. David Potter',
    email: 'david.potter@email.com',
    children: ['2'],
    paymentMethod: '**** **** **** 7891',
    totalSpent: 280.00
  }
];

export const mockStudyMaterials = [
  // Key Stage 1 (Ages 5-7) Materials
  {
    id: 'ks1_math_1',
    title: 'KS1 Mathematics - Numbers to 100',
    keyStage: 'Key Stage 1',
    subject: 'Mathematics',
    type: 'Interactive Worksheet',
    downloadUrl: '#',
    description: 'Fun counting and number recognition activities for young learners.'
  },
  {
    id: 'ks1_english_1',
    title: 'KS1 English - Phonics and Reading',
    keyStage: 'Key Stage 1',
    subject: 'English',
    type: 'PDF Worksheet',
    downloadUrl: '#',
    description: 'Basic phonics exercises and simple reading comprehension.'
  },
  {
    id: 'ks1_science_1',
    title: 'KS1 Science - Animals and Plants',
    keyStage: 'Key Stage 1',
    subject: 'Science',
    type: 'Interactive Activity',
    downloadUrl: '#',
    description: 'Exploring the differences between animals and plants.'
  },

  // Key Stage 2 (Ages 7-11) Materials
  {
    id: 'ks2_math_1',
    title: 'KS2 Mathematics - Multiplication Tables',
    keyStage: 'Key Stage 2',
    subject: 'Mathematics',
    type: 'Practice Worksheet',
    downloadUrl: '#',
    description: 'Master multiplication tables from 2x to 12x with varied exercises.'
  },
  {
    id: 'ks2_math_2',
    title: 'KS2 Mathematics - Fractions and Decimals',
    keyStage: 'Key Stage 2',
    subject: 'Mathematics',
    type: 'PDF Worksheet',
    downloadUrl: '#',
    description: 'Understanding fractions, decimals and their relationships.'
  },
  {
    id: 'ks2_english_1',
    title: 'KS2 English - Creative Writing',
    keyStage: 'Key Stage 2',
    subject: 'English',
    type: 'Writing Worksheet',
    downloadUrl: '#',
    description: 'Story writing prompts and character development exercises.'
  },
  {
    id: 'ks2_science_1',
    title: 'KS2 Science - Forces and Motion',
    keyStage: 'Key Stage 2',
    subject: 'Science',
    type: 'Experiment Guide',
    downloadUrl: '#',
    description: 'Simple experiments to understand pushes, pulls and friction.'
  },
  {
    id: 'ks2_history_1',
    title: 'KS2 History - The Romans in Britain',
    keyStage: 'Key Stage 2',
    subject: 'History',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Roman invasion, culture and legacy in British history.'
  },
  {
    id: 'ks2_geography_1',
    title: 'KS2 Geography - UK Countries and Capitals',
    keyStage: 'Key Stage 2',
    subject: 'Geography',
    type: 'Map Worksheet',
    downloadUrl: '#',
    description: 'Learn about the four countries of the UK and their capitals.'
  },

  // Key Stage 3 (Ages 11-14) Materials
  {
    id: 'ks3_math_1',
    title: 'KS3 Mathematics - Algebra Introduction',
    keyStage: 'Key Stage 3',
    subject: 'Mathematics',
    type: 'Worksheet Series',
    downloadUrl: '#',
    description: 'Introduction to algebraic expressions and simple equations.'
  },
  {
    id: 'ks3_english_1',
    title: 'KS3 English - Poetry Analysis',
    keyStage: 'Key Stage 3',
    subject: 'English Literature',
    type: 'Interactive Guide',
    downloadUrl: '#',
    description: 'Interactive guide to analysing poems with examples.'
  },
  {
    id: 'ks3_science_1',
    title: 'KS3 Biology - Cells and Organ Systems',
    keyStage: 'Key Stage 3',
    subject: 'Biology',
    type: 'Study Notes',
    downloadUrl: '#',
    description: 'Understanding cell structure and human organ systems.'
  },
  {
    id: 'ks3_science_2',
    title: 'KS3 Chemistry - Atoms and Elements',
    keyStage: 'Key Stage 3',
    subject: 'Chemistry',
    type: 'Worksheet',
    downloadUrl: '#',
    description: 'Basic atomic structure and the periodic table.'
  },
  {
    id: 'ks3_science_3',
    title: 'KS3 Physics - Energy and Power',
    keyStage: 'Key Stage 3',
    subject: 'Physics',
    type: 'Problem Set',
    downloadUrl: '#',
    description: 'Energy types, energy transfer and power calculations.'
  },
  {
    id: 'ks3_history_1',
    title: 'KS3 History - Medieval England',
    keyStage: 'Key Stage 3',
    subject: 'History',
    type: 'Timeline Activity',
    downloadUrl: '#',
    description: 'Norman Conquest to the Wars of the Roses.'
  },
  {
    id: 'ks3_geography_1',
    title: 'KS3 Geography - Climate and Weather',
    keyStage: 'Key Stage 3',
    subject: 'Geography',
    type: 'Data Analysis',
    downloadUrl: '#',
    description: 'Understanding weather patterns and climate zones.'
  },
  {
    id: 'ks3_french_1',
    title: 'KS3 French - Basic Conversation',
    keyStage: 'Key Stage 3',
    subject: 'French',
    type: 'Audio Worksheet',
    downloadUrl: '#',
    description: 'Essential French phrases and pronunciation practice.'
  },
  {
    id: 'ks3_spanish_1',
    title: 'KS3 Spanish - Basic Conversation',
    keyStage: 'Key Stage 3',
    subject: 'Spanish',
    type: 'Audio Worksheet',
    downloadUrl: '#',
    description: 'Essential Spanish phrases and pronunciation practice for beginners.'
  },
  {
    id: 'ks2_french_1',
    title: 'KS2 French - Colours and Numbers',
    keyStage: 'Key Stage 2',
    subject: 'French',
    type: 'Interactive Worksheet',
    downloadUrl: '#',
    description: 'Learn French colours, numbers, and basic vocabulary with fun activities.'
  },
  {
    id: 'ks2_spanish_1',
    title: 'KS2 Spanish - Family and Friends',
    keyStage: 'Key Stage 2',
    subject: 'Spanish',
    type: 'Interactive Worksheet',
    downloadUrl: '#',
    description: 'Learn Spanish vocabulary for family members and describing people.'
  },

  // Key Stage 4 (Ages 14-16) - GCSE Materials
  {
    id: 'ks4_math_1',
    title: 'GCSE Mathematics - Algebra Basics',
    keyStage: 'Key Stage 4',
    subject: 'Mathematics',
    type: 'PDF Worksheet',
    downloadUrl: '#',
    description: 'Comprehensive guide to algebraic expressions and equations.'
  },
  {
    id: 'ks4_math_2',
    title: 'GCSE Mathematics - Trigonometry',
    keyStage: 'Key Stage 4',
    subject: 'Mathematics',
    type: 'Problem Set',
    downloadUrl: '#',
    description: 'Sine, cosine, tangent and their applications.'
  },
  {
    id: 'ks4_math_3',
    title: 'GCSE Mathematics - Statistics and Probability',
    keyStage: 'Key Stage 4',
    subject: 'Mathematics',
    type: 'Data Analysis',
    downloadUrl: '#',
    description: 'Graphs, averages, correlation and probability calculations.'
  },
  // Key Stage 4 (Ages 14-16) - GCSE Materials - EXPANDED BRITISH LITERATURE
  {
    id: 'ks4_english_lit_1',
    title: 'GCSE English Literature - Macbeth Study Guide',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Character analysis, themes and context for Shakespeare\'s Macbeth.'
  },
  {
    id: 'ks4_english_lit_2',
    title: 'GCSE English Literature - Romeo and Juliet',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Complete analysis of themes, characters and language in Romeo and Juliet.'
  },
  {
    id: 'ks4_english_lit_3',
    title: 'GCSE English Literature - A Christmas Carol',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Victorian context and social criticism in Dickens\' classic novella.'
  },
  {
    id: 'ks4_english_lit_4',
    title: 'GCSE English Literature - An Inspector Calls',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Priestley\'s social and political themes in post-war Britain.'
  },
  {
    id: 'ks4_english_lit_5',
    title: 'GCSE English Literature - Dr Jekyll and Mr Hyde',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'Victorian gothic literature and the concept of duality.'
  },
  {
    id: 'ks4_english_lit_6',
    title: 'GCSE English Literature - Power and Conflict Poetry',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Poetry Analysis',
    downloadUrl: '#',
    description: 'AQA Power and Conflict poetry anthology including Ozymandias, Charge of the Light Brigade.'
  },
  {
    id: 'ks4_english_lit_7',
    title: 'GCSE English Literature - Love and Relationships Poetry',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Poetry Analysis',
    downloadUrl: '#',
    description: 'Edexcel Love and Relationships poetry including When We Two Parted, She Walks in Beauty.'
  },
  {
    id: 'ks4_english_lit_8',
    title: 'GCSE English Literature - The Strange Case of Dr Jekyll and Mr Hyde',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Context Study',
    downloadUrl: '#',
    description: 'Victorian society, science and morality in Stevenson\'s gothic tale.'
  },
  {
    id: 'ks4_english_lit_9',
    title: 'GCSE English Literature - Much Ado About Nothing',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Shakespeare Study',
    downloadUrl: '#',
    description: 'Comedy, wit and social conventions in Shakespeare\'s romantic comedy.'
  },
  {
    id: 'ks4_english_lit_10',
    title: 'GCSE English Literature - The Merchant of Venice',
    keyStage: 'Key Stage 4',
    subject: 'English Literature',
    type: 'Shakespeare Study',
    downloadUrl: '#',
    description: 'Justice, mercy and prejudice in Shakespeare\'s complex play.'
  },
  {
    id: 'ks4_english_lang_1',
    title: 'GCSE English Language - Creative Writing',
    keyStage: 'Key Stage 4',
    subject: 'English Language',
    type: 'Writing Workshop',
    downloadUrl: '#',
    description: 'Narrative and descriptive writing techniques for GCSE.'
  },
  {
    id: 'ks4_biology_1',
    title: 'GCSE Biology - Human Biology',
    keyStage: 'Key Stage 4',
    subject: 'Biology',
    type: 'Study Notes',
    downloadUrl: '#',
    description: 'Digestive, circulatory and nervous systems in detail.'
  },
  {
    id: 'ks4_chemistry_1',
    title: 'GCSE Chemistry - Chemical Reactions',
    keyStage: 'Key Stage 4',
    subject: 'Chemistry',
    type: 'Lab Guide',
    downloadUrl: '#',
    description: 'Reaction types, equations and practical experiments.'
  },
  {
    id: 'ks4_physics_1',
    title: 'GCSE Physics - Electricity and Magnetism',
    keyStage: 'Key Stage 4',
    subject: 'Physics',
    type: 'Problem Set',
    downloadUrl: '#',
    description: 'Circuit analysis, Ohm\'s law and electromagnetic induction.'
  },
  {
    id: 'ks4_history_1',
    title: 'GCSE History - Nazi Germany 1933-1939',
    keyStage: 'Key Stage 4',
    subject: 'History',
    type: 'Source Analysis',
    downloadUrl: '#',
    description: 'Rise of Hitler and establishment of the Nazi state.'
  },
  {
    id: 'ks4_geography_1',
    title: 'GCSE Geography - Urban Issues and Challenges',
    keyStage: 'Key Stage 4',
    subject: 'Geography',
    type: 'Case Study',
    downloadUrl: '#',
    description: 'Urbanisation patterns and sustainable city development.'
  },
  {
    id: 'ks4_computer_science_1',
    title: 'GCSE Computer Science - Programming Basics',
    keyStage: 'Key Stage 4',
    subject: 'Computer Science',
    type: 'Coding Exercise',
    downloadUrl: '#',
    description: 'Python programming fundamentals and problem solving.'
  },

  // A-Level Materials (Ages 16-18)
  {
    id: 'al_math_1',
    title: 'A-Level Mathematics - Calculus',
    keyStage: 'A-Levels',
    subject: 'Mathematics',
    type: 'Advanced Worksheet',
    downloadUrl: '#',
    description: 'Differentiation and integration techniques with applications.'
  },
  {
    id: 'al_math_2',
    title: 'A-Level Further Mathematics - Complex Numbers',
    keyStage: 'A-Levels',
    subject: 'Further Mathematics',
    type: 'Problem Set',
    downloadUrl: '#',
    description: 'Operations with complex numbers and their geometric representation.'
  },
  {
    id: 'al_physics_1',
    title: 'A-Level Physics - Mechanics',
    keyStage: 'A-Levels',
    subject: 'Physics',
    type: 'Video Series',
    downloadUrl: '#',
    description: 'Video series covering motion, forces, and energy.'
  },
  {
    id: 'al_physics_2',
    title: 'A-Level Physics - Quantum Physics',
    keyStage: 'A-Levels',
    subject: 'Physics',
    type: 'Theory Guide',
    downloadUrl: '#',
    description: 'Wave-particle duality, photoelectric effect and energy levels.'
  },
  {
    id: 'al_chemistry_1',
    title: 'A-Level Chemistry - Organic Chemistry',
    keyStage: 'A-Levels',
    subject: 'Chemistry',
    type: 'Reaction Guide',
    downloadUrl: '#',
    description: 'Alkanes, alkenes, alcohols and their reactions.'
  },
  {
    id: 'al_biology_1',
    title: 'A-Level Biology - Genetics and Evolution',
    keyStage: 'A-Levels',
    subject: 'Biology',
    type: 'Study Guide',
    downloadUrl: '#',
    description: 'DNA, inheritance patterns and natural selection.'
  },
  {
    id: 'al_english_lit_1',
    title: 'A-Level English Literature - The Great Gatsby',
    keyStage: 'A-Levels',
    subject: 'English Literature',
    type: 'Critical Analysis',
    downloadUrl: '#',
    description: 'Themes, symbolism and context in Fitzgerald\'s masterpiece.'
  },
  {
    id: 'al_history_1',
    title: 'A-Level History - Russian Revolution 1917',
    keyStage: 'A-Levels',
    subject: 'History',
    type: 'Document Analysis',
    downloadUrl: '#',
    description: 'Causes, events and consequences of the Russian Revolution.'
  },
  {
    id: 'al_psychology_1',
    title: 'A-Level Psychology - Cognitive Psychology',
    keyStage: 'A-Levels',
    subject: 'Psychology',
    type: 'Study Notes',
    downloadUrl: '#',
    description: 'Memory, attention and perception in cognitive psychology.'
  },
  {
    id: 'al_economics_1',
    title: 'A-Level Economics - Market Structures',
    keyStage: 'A-Levels',
    subject: 'Economics',
    type: 'Case Study',
    downloadUrl: '#',
    description: 'Perfect competition, monopoly and oligopoly analysis.'
  }
];

export const mockPracticeExercises = [
  // Key Stage 1 (Ages 5-7) Practice
  {
    id: 'ks1_math_practice_1',
    title: 'Number Recognition 1-20',
    subject: 'Mathematics',
    keyStage: 'Key Stage 1',
    difficulty: 'Beginner',
    questions: 10,
    timeLimit: 15,
    description: 'Fun number recognition and counting activities for young learners.'
  },
  {
    id: 'ks1_english_practice_1',
    title: 'Letter Sounds Quiz',
    subject: 'English',
    keyStage: 'Key Stage 1',
    difficulty: 'Beginner',
    questions: 8,
    timeLimit: 10,
    description: 'Identify letter sounds and simple word recognition.'
  },

  // Key Stage 2 (Ages 7-11) Practice
  {
    id: 'ks2_math_practice_1',
    title: 'Times Tables Challenge',
    subject: 'Mathematics',
    keyStage: 'Key Stage 2',
    difficulty: 'Intermediate',
    questions: 20,
    timeLimit: 15,
    description: 'Test your knowledge of multiplication tables from 2x to 12x.'
  },
  {
    id: 'ks2_math_practice_2',
    title: 'Fractions and Decimals Quiz',
    subject: 'Mathematics',
    keyStage: 'Key Stage 2',
    difficulty: 'Intermediate',
    questions: 15,
    timeLimit: 20,
    description: 'Convert between fractions and decimals.'
  },
  {
    id: 'ks2_english_practice_1',
    title: 'Reading Comprehension',
    subject: 'English',
    keyStage: 'Key Stage 2',
    difficulty: 'Intermediate',
    questions: 12,
    timeLimit: 25,
    description: 'Read short passages and answer comprehension questions.'
  },
  {
    id: 'ks2_science_practice_1',
    title: 'Animals and Habitats',
    subject: 'Science',
    keyStage: 'Key Stage 2',
    difficulty: 'Beginner',
    questions: 10,
    timeLimit: 15,
    description: 'Match animals to their correct habitats and diet.'
  },

  // Key Stage 3 (Ages 11-14) Practice
  {
    id: 'ks3_math_practice_1',
    title: 'Basic Algebra Practice',
    subject: 'Mathematics',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 15,
    timeLimit: 25,
    description: 'Solve simple algebraic equations and expressions.'
  },
  {
    id: 'ks3_english_practice_1',
    title: 'Poetry Analysis Skills',
    subject: 'English Literature',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 10,
    timeLimit: 30,
    description: 'Analyse poetic techniques and themes in various poems.'
  },
  {
    id: 'ks3_science_practice_1',
    title: 'Cell Structure Quiz',
    subject: 'Biology',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 12,
    timeLimit: 20,
    description: 'Identify cell organelles and their functions.'
  },
  {
    id: 'ks3_science_practice_2',
    title: 'Elements and Compounds',
    subject: 'Chemistry',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 15,
    timeLimit: 25,
    description: 'Distinguish between elements, compounds and mixtures.'
  },
  {
    id: 'ks3_science_practice_3',
    title: 'Energy Types and Transfer',
    subject: 'Physics',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 12,
    timeLimit: 20,
    description: 'Identify energy types and understand energy transfer.'
  },
  {
    id: 'ks3_history_practice_1',
    title: 'Medieval England Timeline',
    subject: 'History',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 10,
    timeLimit: 20,
    description: 'Order key events in medieval English history.'
  },
  {
    id: 'ks3_geography_practice_1',
    title: 'World Countries and Capitals',
    subject: 'Geography',
    keyStage: 'Key Stage 3',
    difficulty: 'Intermediate',
    questions: 15,
    timeLimit: 20,
    description: 'Match countries with their capital cities.'
  },

  // Key Stage 4 (Ages 14-16) - GCSE Practice
  {
    id: 'ks4_math_practice_1',
    title: 'Quadratic Equations Practice',
    subject: 'Mathematics',
    keyStage: 'Key Stage 4',
    difficulty: 'Intermediate',
    questions: 15,
    timeLimit: 30,
    description: 'Practice solving quadratic equations using various methods.'
  },
  {
    id: 'ks4_math_practice_2',
    title: 'Trigonometry Problems',
    subject: 'Mathematics',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 12,
    timeLimit: 35,
    description: 'Apply trigonometric ratios to solve real-world problems.'
  },
  {
    id: 'ks4_english_practice_1',
    title: 'Shakespeare Character Analysis',
    subject: 'English Literature',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 8,
    timeLimit: 45,
    description: 'Analyse characters from Macbeth and Romeo & Juliet.'
  },
  {
    id: 'ks4_english_practice_2',
    title: 'Creative Writing Techniques',
    subject: 'English Language',
    keyStage: 'Key Stage 4',
    difficulty: 'Intermediate',
    questions: 6,
    timeLimit: 40,
    description: 'Practice narrative and descriptive writing skills.'
  },
  {
    id: 'ks4_biology_practice_1',
    title: 'Human Body Systems',
    subject: 'Biology',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 20,
    timeLimit: 30,
    description: 'Test knowledge of circulatory, digestive and nervous systems.'
  },
  {
    id: 'ks4_chemistry_practice_1',
    title: 'Chemical Equations Balancing',
    subject: 'Chemistry',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 15,
    timeLimit: 25,
    description: 'Balance chemical equations and predict products.'
  },
  {
    id: 'ks4_physics_practice_1',
    title: 'Forces and Motion Quiz',
    subject: 'Physics',
    keyStage: 'Key Stage 4',
    difficulty: 'Intermediate',
    questions: 20,
    timeLimit: 25,
    description: 'Test your understanding of Newton\'s laws and motion equations.'
  },
  {
    id: 'ks4_history_practice_1',
    title: 'World War I Causes and Effects',
    subject: 'History',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 12,
    timeLimit: 35,
    description: 'Analyse the causes and consequences of the First World War.'
  },
  {
    id: 'ks4_geography_practice_1',
    title: 'Climate Change and Sustainability',
    subject: 'Geography',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 15,
    timeLimit: 30,
    description: 'Examine climate change causes and sustainable solutions.'
  },
  {
    id: 'ks4_computer_science_practice_1',
    title: 'Python Programming Challenge',
    subject: 'Computer Science',
    keyStage: 'Key Stage 4',
    difficulty: 'Advanced',
    questions: 10,
    timeLimit: 40,
    description: 'Solve programming problems using Python.'
  },

  // A-Level (Ages 16-18) Practice
  {
    id: 'al_math_practice_1',
    title: 'Calculus Integration',
    subject: 'Mathematics',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 12,
    timeLimit: 45,
    description: 'Practice integration techniques and applications.'
  },
  {
    id: 'al_math_practice_2',
    title: 'Statistics and Probability',
    subject: 'Mathematics',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 15,
    timeLimit: 50,
    description: 'Advanced statistical analysis and probability distributions.'
  },
  {
    id: 'al_physics_practice_1',
    title: 'Quantum Physics Concepts',
    subject: 'Physics',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 18,
    timeLimit: 40,
    description: 'Wave-particle duality, photoelectric effect and energy quantisation.'
  },
  {
    id: 'al_chemistry_practice_1',
    title: 'Organic Reactions Mechanisms',
    subject: 'Chemistry',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 10,
    timeLimit: 35,
    description: 'Predict products and mechanisms for organic reactions.'
  },
  {
    id: 'al_biology_practice_1',
    title: 'Genetics and Inheritance',
    subject: 'Biology',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 16,
    timeLimit: 40,
    description: 'Genetic crosses, DNA analysis and inheritance patterns.'
  },
  {
    id: 'al_english_practice_1',
    title: 'Literary Criticism Analysis',
    subject: 'English Literature',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 6,
    timeLimit: 60,
    description: 'Critical analysis of literary texts and contextual understanding.'
  },
  {
    id: 'al_history_practice_1',
    title: 'Russian Revolution Analysis',
    subject: 'History',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 8,
    timeLimit: 50,
    description: 'Analyse sources and interpretations of the Russian Revolution.'
  },
  {
    id: 'al_psychology_practice_1',
    title: 'Cognitive Psychology Studies',
    subject: 'Psychology',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 12,
    timeLimit: 35,
    description: 'Evaluate key studies in memory, attention and perception.'
  },
  {
    id: 'al_economics_practice_1',
    title: 'Market Failure Analysis',
    subject: 'Economics',
    keyStage: 'A-Levels',
    difficulty: 'Advanced',
    questions: 10,
    timeLimit: 45,
    description: 'Analyse causes of market failure and government intervention.'
  }
];

export const mockMessages = [
  {
    id: '1',
    senderId: '1',
    receiverId: 'tutor1',
    message: 'Hi Dr. Johnson, I have a question about the quadratic formula homework.',
    timestamp: '2025-06-14T10:30:00Z',
    senderName: 'Emma Watson',
    senderType: 'student'
  },
  {
    id: '2',
    senderId: 'tutor1',
    receiverId: '1',
    message: 'Hello Emma! I\'d be happy to help. Which part are you finding challenging?',
    timestamp: '2025-06-14T10:45:00Z',
    senderName: 'Dr. Sarah Johnson',
    senderType: 'tutor'
  },
  {
    id: '3',
    senderId: '1',
    receiverId: 'tutor1',
    message: 'I\'m struggling with the discriminant part. When do I know if there are real solutions?',
    timestamp: '2025-06-14T11:00:00Z',
    senderName: 'Emma Watson',
    senderType: 'student'
  }
];

export const mockPayments = [
  {
    id: '1',
    studentId: '1',
    tutorId: '1',
    amount: 45.00,
    date: '2025-06-10',
    status: 'completed',
    sessionTitle: 'Mathematics Tutoring - 1 hour'
  },
  {
    id: '2',
    studentId: '1',
    tutorId: '2',
    amount: 50.00,
    date: '2025-06-12',
    status: 'completed',
    sessionTitle: 'Physics Tutoring - 1 hour'
  }
];

export const mockAIConversations = [
  {
    id: '1',
    userId: '1',
    messages: [
      {
        id: '1',
        type: 'user',
        content: 'Can you help me understand photosynthesis?',
        timestamp: '2025-06-14T14:00:00Z'
      },
      {
        id: '2',
        type: 'ai',
        content: 'Of course! Photosynthesis is the process by which plants convert light energy into chemical energy. It happens in two main stages: the light-dependent reactions and the Calvin cycle. Would you like me to explain each stage in detail?',
        timestamp: '2025-06-14T14:00:30Z'
      },
      {
        id: '3',
        type: 'user',
        content: 'Yes, please explain the light-dependent reactions',
        timestamp: '2025-06-14T14:01:00Z'
      },
      {
        id: '4',
        type: 'ai',
        content: 'The light-dependent reactions occur in the thylakoid membranes of chloroplasts. Here\'s what happens:\n\n1. **Light absorption**: Chlorophyll absorbs photons\n2. **Water splitting**: H₂O → 2H⁺ + ½O₂ + 2e⁻\n3. **ATP and NADPH production**: Energy is used to make these energy carriers\n\nThe oxygen you breathe is actually a byproduct of this process! Would you like to move on to the Calvin cycle?',
        timestamp: '2025-06-14T14:01:30Z'
      }
    ]
  }
];

export const keyStages = [
  { id: 'ks1', name: 'Key Stage 1', ages: '5-7', description: 'Foundation learning' },
  { id: 'ks2', name: 'Key Stage 2', ages: '7-11', description: 'Primary education' },
  { id: 'ks3', name: 'Key Stage 3', ages: '11-14', description: 'Lower secondary' },
  { id: 'ks4', name: 'Key Stage 4', ages: '14-16', description: 'GCSE preparation' },
  { id: 'alevels', name: 'A-Levels', ages: '16-18', description: 'Advanced level' }
];

export const subjects = [
  // Core Subjects (All Key Stages)
  'Mathematics', 'English Literature', 'English Language', 
  
  // Sciences
  'Science', 'Biology', 'Chemistry', 'Physics',
  
  // Humanities
  'History', 'Geography', 'Religious Studies', 'Philosophy',
  
  // Languages
  'French', 'Spanish', 'German', 'Italian', 'Mandarin', 'Latin', 'Arabic',
  
  // Arts and Creative
  'Art', 'Design Technology', 'Music', 'Drama', 'Media Studies',
  
  // Technology and Computing
  'Computer Science', 'Information Technology', 'Engineering',
  
  // Other Academic Subjects
  'Psychology', 'Sociology', 'Economics', 'Business Studies',
  'Politics', 'Law', 'Anthropology',
  
  // Additional Mathematics
  'Further Mathematics', 'Statistics',
  
  // Vocational Subjects
  'Health and Social Care', 'Sports Science', 'Physical Education',
  
  // Key Stage 1 & 2 Specific
  'Literacy', 'Numeracy', 'Phonics'
];