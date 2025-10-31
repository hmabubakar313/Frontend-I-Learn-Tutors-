/**
 * Application Constants for I Learn Tutors
 * British curriculum-focused online tutoring platform
 */

// Subscription tiers
export const SUBSCRIPTION_TIERS = {
  STUDENT_STARTER: {
    id: "student_starter",
    name: "Student Starter",
    price: 8.99,
    yearlyPrice: 89.99,
    currency: "GBP",
    features: [
      "AI-powered tutoring sessions",
      "Basic worksheet access",
      "2 free quizzes per day",
      "Email support",
    ],
  },
  FAMILY_PREMIUM: {
    id: "family_premium",
    name: "Family Premium",
    price: 14.99,
    yearlyPrice: 149.99,
    currency: "GBP",
    features: [
      "Everything in Student Starter",
      "Unlimited worksheets",
      "Unlimited quizzes",
      "Video tutoring sessions",
      "Up to 4 family members",
      "Priority support",
    ],
  },
  SCHOOL_ENTERPRISE: {
    id: "school_enterprise",
    name: "School Enterprise",
    price: 24.99,
    yearlyPrice: 249.99,
    currency: "GBP",
    features: [
      "Everything in Family Premium",
      "Unlimited students",
      "Teacher dashboard",
      "Progress tracking",
      "Custom content",
      "Dedicated support",
    ],
  },
  PROFESSIONAL_TUTOR: {
    id: "professional_tutor",
    name: "Professional Tutor",
    price: 19.99,
    yearlyPrice: 199.99,
    currency: "GBP",
    features: [
      "Tutor management tools",
      "Revenue tracking",
      "Client management",
      "Advanced analytics",
      "Marketing tools",
      "Priority support",
    ],
  },
};

// British curriculum key stages
export const KEY_STAGES = {
  EYFS: { id: "eyfs", name: "Early Years Foundation Stage", ages: "3-5" },
  KS1: { id: "ks1", name: "Key Stage 1", ages: "5-7" },
  KS2: { id: "ks2", name: "Key Stage 2", ages: "7-11" },
  KS3: { id: "ks3", name: "Key Stage 3", ages: "11-14" },
  KS4: { id: "ks4", name: "Key Stage 4 (GCSE)", ages: "14-16" },
  KS5: { id: "ks5", name: "Key Stage 5 (A-Level)", ages: "16-18" },
};

// Core subjects
export const SUBJECTS = {
  MATHEMATICS: {
    id: "mathematics",
    name: "Mathematics",
    icon: "🔢",
    colour: "blue",
  },
  ENGLISH_LANGUAGE: {
    id: "english_language",
    name: "English Language",
    icon: "✍️",
    colour: "indigo",
  },
  ENGLISH_LITERATURE: {
    id: "english_literature",
    name: "English Literature",
    icon: "📖",
    colour: "purple",
  },
  SCIENCE: { id: "science", name: "Science", icon: "🔬", colour: "green" },
  BIOLOGY: { id: "biology", name: "Biology", icon: "🧬", colour: "emerald" },
  CHEMISTRY: {
    id: "chemistry",
    name: "Chemistry",
    icon: "⚗️",
    colour: "yellow",
  },
  PHYSICS: { id: "physics", name: "Physics", icon: "⚡", colour: "orange" },
  HISTORY: { id: "history", name: "History", icon: "🏛️", colour: "amber" },
  GEOGRAPHY: { id: "geography", name: "Geography", icon: "🌍", colour: "teal" },
  FRENCH: { id: "french", name: "French", icon: "🇫🇷", colour: "blue" },
  GERMAN: { id: "german", name: "German", icon: "🇩🇪", colour: "red" },
  SPANISH: { id: "spanish", name: "Spanish", icon: "🇪🇸", colour: "yellow" },
  COMPUTER_SCIENCE: {
    id: "computer_science",
    name: "Computer Science",
    icon: "💻",
    colour: "slate",
  },
  BUSINESS_STUDIES: {
    id: "business_studies",
    name: "Business Studies",
    icon: "💼",
    colour: "gray",
  },
  ART: { id: "art", name: "Art & Design", icon: "🎨", colour: "pink" },
  MUSIC: { id: "music", name: "Music", icon: "🎵", colour: "violet" },
};

// Exam boards
export const EXAM_BOARDS = {
  AQA: {
    id: "aqa",
    name: "AQA",
    fullName: "Assessment and Qualifications Alliance",
  },
  EDEXCEL: { id: "edexcel", name: "Edexcel", fullName: "Edexcel Pearson" },
  OCR: {
    id: "ocr",
    name: "OCR",
    fullName: "Oxford Cambridge and RSA Examinations",
  },
  WJEC: {
    id: "wjec",
    name: "WJEC",
    fullName: "Welsh Joint Education Committee",
  },
  CCEA: {
    id: "ccea",
    name: "CCEA",
    fullName: "Council for the Curriculum, Examinations and Assessment",
  },
};

// Assignment types and pricing
export const ASSIGNMENT_TYPES = {
  ESSAY: { id: "essay", name: "Essay", multiplier: 1.0 },
  COURSEWORK: { id: "coursework", name: "Coursework", multiplier: 1.2 },
  RESEARCH: { id: "research", name: "Research Project", multiplier: 1.5 },
  DISSERTATION: { id: "dissertation", name: "Dissertation", multiplier: 2.0 },
  PROOFREADING: { id: "proofreading", name: "Proofreading", multiplier: 0.3 },
};

// Academic levels
export const ACADEMIC_LEVELS = {
  COLLEGE: { id: "college", name: "College", baseRate: 0.08 },
  UNDERGRADUATE: { id: "undergraduate", name: "Undergraduate", baseRate: 0.1 },
  MASTERS: { id: "masters", name: "Masters", baseRate: 0.12 },
  PHD: { id: "phd", name: "PhD", baseRate: 0.15 },
};

// Urgency levels
export const URGENCY_LEVELS = {
  NORMAL: { id: "normal", name: "Normal (7+ days)", multiplier: 1.0 },
  URGENT: { id: "urgent", name: "Urgent (3-6 days)", multiplier: 1.5 },
  EXPRESS: { id: "express", name: "Express (1-2 days)", multiplier: 2.0 },
};

// Homework urgency with pricing
export const HOMEWORK_URGENCY = {
  LOW_PRIORITY: {
    id: "low_priority",
    name: "Low Priority",
    price: 15.0,
    description: "72+ hours",
  },
  NORMAL: {
    id: "normal",
    name: "Normal",
    price: 25.0,
    description: "24-72 hours",
  },
  URGENT: {
    id: "urgent",
    name: "Urgent (24h)",
    price: 35.0,
    description: "12-24 hours",
  },
  EMERGENCY: {
    id: "emergency",
    name: "Emergency (6h)",
    price: 50.0,
    description: "Within 6 hours",
  },
};

// Worksheet categories
export const WORKSHEET_CATEGORIES = {
  LITTLE_LEARNERS: {
    id: "little_learners",
    name: "Little Learners",
    price: 0,
    ages: "2-5",
  },
  PREMIUM: { id: "premium", name: "Premium Content", price: 0.99, ages: "5+" },
  UNLIMITED: {
    id: "unlimited",
    name: "Unlimited Access",
    price: 0,
    ages: "All",
  },
};

// User types
export const USER_TYPES = {
  STUDENT: "student",
  PARENT: "parent",
  TUTOR: "tutor",
  ADMIN: "admin",
  PROFESSIONAL: "professional",
};

// Navigation routes
export const ROUTES = {
  HOME: "/",
  LOGIN: "/auth/student",
  STUDENT_DASHBOARD: "/student",
  TUTOR_DASHBOARD: "/tutor",
  PARENT_DASHBOARD: "/parent",
  ADMIN_DASHBOARD: "/admin",
  PROFESSIONAL_DASHBOARD: "/professional",
  ASSIGNMENT_HELP: "/assignment-help",
  HOMEWORK_UPLOAD: "/student/homework",
  WORKSHEETS: "/printable-worksheets",
  VISUAL_LEARNING: "/visual-learning",
  QUIZZES: "/student/quizzes",
  EXAM_BOARDS: "/exam-boards",
  SUBSCRIPTION: "/subscription",
  CHARITY_DONATION: "/charity-donation",
};

// API endpoints
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    RESET_PASSWORD: "/auth/reset-password",
  },
  ASSIGNMENTS: {
    PRICING: "/assignment-help/pricing",
    AI_ASSISTANCE: "/assignment-help/ai-assistance",
    CREATE_PAYMENT: "/assignment-help/create-payment",
    PROOFREADING: "/assignment-help/proofreading",
  },
  HOMEWORK: {
    UPLOAD: "/homework/upload",
    LIST: "/homework/list",
    SUBMIT: "/homework/submit",
    CREATE_PAYMENT: "/payments/create-homework-payment",
  },
  WORKSHEETS: {
    LIST: "/worksheets/list",
    GENERATE: "/worksheets/generate",
    PREVIEW: "/worksheets/preview",
    VISUAL_LEARNING: "/visual-learning/create-worksheet",
    PRINTABLES: "/printables/generate",
    CREATE_PAYMENT: "/payments/create-worksheet-payment",
  },
  SUBSCRIPTIONS: {
    CREATE_CHECKOUT: "/subscriptions/create-checkout",
    GET_TIERS: "/subscriptions/tiers",
  },
  DONATIONS: {
    CREATE_PAYMENT: "/donations/create-payment",
  },
};

// Local storage keys
export const STORAGE_KEYS = {
  USER: "ilearnttutors_user",
  AUTH_TOKEN: "ilearnttutors_token",
  SUBSCRIPTION: "ilearnttutors_subscription",
  PREFERENCES: "ilearnttutors_preferences",
};

// British English currency formatting
export const CURRENCY = {
  SYMBOL: "£",
  CODE: "GBP",
  LOCALE: "en-GB",
};

// Validation patterns
export const VALIDATION = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
  UK_PHONE: /^(\+44|0)[1-9]\d{8,9}$/,
};

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: "An error occurred. Please try again.",
  NETWORK: "Network error. Please check your connection.",
  AUTHENTICATION: "Please log in to continue.",
  SUBSCRIPTION_REQUIRED: "This feature requires a subscription.",
  INVALID_EMAIL: "Please enter a valid email address.",
  INVALID_PASSWORD:
    "Password must be at least 8 characters with uppercase, lowercase, number and special character.",
  PAYMENT_FAILED: "Payment failed. Please try again.",
};

// Success messages
export const SUCCESS_MESSAGES = {
  LOGIN: "Successfully logged in!",
  LOGOUT: "Successfully logged out!",
  REGISTRATION: "Account created successfully!",
  SUBSCRIPTION: "Subscription activated successfully!",
  PAYMENT: "Payment processed successfully!",
  PROFILE_UPDATE: "Profile updated successfully!",
  PASSWORD_RESET: "Password reset link sent to your email!",
};

export default {
  SUBSCRIPTION_TIERS,
  KEY_STAGES,
  SUBJECTS,
  EXAM_BOARDS,
  ASSIGNMENT_TYPES,
  ACADEMIC_LEVELS,
  URGENCY_LEVELS,
  HOMEWORK_URGENCY,
  WORKSHEET_CATEGORIES,
  USER_TYPES,
  ROUTES,
  API_ENDPOINTS,
  STORAGE_KEYS,
  CURRENCY,
  VALIDATION,
  ERROR_MESSAGES,
  SUCCESS_MESSAGES,
};
