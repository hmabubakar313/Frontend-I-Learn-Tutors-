import { 
  BookOpen, 
  Brain, 
  MessageCircle, 
  Video, 
  Calendar, 
  Clock, 
  LogOut,
  Home,
  CreditCard,
  Upload,
  Users,
  Globe,
  MessageSquare,
  Target,
  Volume2,
  Heart,
  Eye,
  ImageIcon,
  Printer,
  PenTool
} from 'lucide-react';

export const menuItems = [
    // Core Learning Section
    { 
      name: 'Dashboard', 
      icon: <Home className="w-5 h-5" />, 
      path: '/student', 
      id: 'dashboard',
      category: 'core'
    },
    { 
      name: 'Assignment Help', 
      icon: <BookOpen className="w-5 h-5" />, 
      path: '/student/assignment-help', 
      id: 'assignment-help', 
      badge: 'AI Powered', 
      badgeColor: 'bg-purple-500',
      category: 'core'
    },
    { 
      name: 'AI Tutor Chat', 
      icon: <Brain className="w-5 h-5" />, 
      path: '/student/ai-tutor', 
      id: 'ai-tutor', 
      badge: 'FREE', 
      badgeColor: 'bg-green-500',
      category: 'core'
    },
    
    // Worksheets & Materials Section
    { 
      name: 'Little Learners', 
      icon: <Heart className="w-5 h-5" />, 
      path: '/student/printables', 
      id: 'printables', 
      badge: 'FREE', 
      badgeColor: 'bg-green-500',
      category: 'materials'
    },
    { 
      name: 'Premium Worksheets', 
      icon: <Printer className="w-5 h-5" />, 
      path: '/student/oak-worksheets', 
      id: 'unlimited-printables', 
      badge: 'Premium', 
      badgeColor: 'bg-purple-500',
      category: 'materials'
    },
    { 
      name: 'Visual Learning', 
      icon: <ImageIcon className="w-5 h-5" />, 
      path: '/student/visual-learning', 
      id: 'visual-learning', 
      badge: 'NEW', 
      badgeColor: 'bg-emerald-500',
      category: 'materials'
    },
    { 
      name: 'Language Worksheets', 
      icon: <Globe className="w-5 h-5" />, 
      path: '/student/language-worksheets', 
      id: 'language-worksheets',
      category: 'materials'
    },
    { 
      name: 'Practice Exercises', 
      icon: <PenTool className="w-5 h-5" />, 
      path: '/student/practice', 
      id: 'practice',
      category: 'materials'
    },
    { 
      name: 'Comprehensive Quizzes', 
      icon: <Target className="w-5 h-5" />, 
      path: '/student/quizzes', 
      id: 'quizzes', 
      badge: 'Test Knowledge', 
      badgeColor: 'bg-blue-500',
      category: 'materials'
    },
    
    // Live Sessions Section
    { 
      name: 'Live Video Call', 
      icon: <Video className="w-5 h-5" />, 
      path: '/student/video-complete', 
      id: 'video-complete', 
      badge: 'Live', 
      badgeColor: 'bg-red-500',
      category: 'sessions'
    },
    { 
      name: 'Book Sessions', 
      icon: <Calendar className="w-5 h-5" />, 
      path: '/student/booking', 
      id: 'booking', 
      badge: 'Book Now', 
      badgeColor: 'bg-blue-500',
      category: 'sessions'
    },
    { 
      name: 'My Sessions', 
      icon: <Clock className="w-5 h-5" />, 
      path: '/student/sessions', 
      id: 'sessions',
      category: 'sessions'
    },
    { 
      name: 'Find Tutors', 
      icon: <Users className="w-5 h-5" />, 
      path: '/student/find-tutors', 
      id: 'find-tutors',
      category: 'sessions'
    },
    
    // Student Tools Section
    { 
      name: 'Homework Upload', 
      icon: <Upload className="w-5 h-5" />, 
      path: '/student/homework', 
      id: 'homework',
      category: 'tools'
    },
    { 
      name: 'Messages', 
      icon: <MessageSquare className="w-5 h-5" />, 
      path: '/student/messages', 
      id: 'messages',
      category: 'tools'
    },
    { 
      name: 'Audio Setup', 
      icon: <Volume2 className="w-5 h-5" />, 
      path: '/student/audio-setup', 
      id: 'audio-setup', 
      badge: 'Setup', 
      badgeColor: 'bg-purple-500',
      category: 'tools'
    },
    
    // Account Section
    { 
      name: 'Subscription Plans', 
      icon: <CreditCard className="w-5 h-5" />, 
      path: '/subscription', 
      id: 'subscription-tiers', 
      badge: 'Upgrade', 
      badgeColor: 'bg-orange-500',
      category: 'account'
    },
    { 
      name: 'Payment History', 
      icon: <CreditCard className="w-5 h-5" />, 
      path: '/payments', 
      id: 'payments',
      category: 'account'
    },
    { 
      name: 'Support Education', 
      icon: <Heart className="w-5 h-5" />, 
      path: '/donate', 
      id: 'donate', 
      badge: 'Donation', 
      badgeColor: 'bg-pink-500',
      category: 'account'
    }
  ];