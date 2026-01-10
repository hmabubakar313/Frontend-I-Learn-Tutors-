interface StudentServicesInterface {
  id: number;
  title: string;
  description: string;
  icon: string;
  bgColor: string;
  iconBgColor: string;
  textColor: string;
  image?: string;
}

export const StudentServicesInfo: StudentServicesInterface[] = [
    {
      id: 1,
      title: "Expert 1:1 Tutors",
      description: "Personalized lessons designed for each learner's unique needs and pace.",
      icon: "👨‍🏫",
      bgColor: "bg-green-100",
      iconBgColor: "bg-teal-700",
      textColor: "text-teal-800",
      image: "https://i.postimg.cc/Y0tVjLB6/yellow-brain.png"
    },
    {
      id: 2,
      title: "Achievement Tracking",
      description: "View progress in real-time with detailed analytics and reports.",
      icon: "📊",
      bgColor: "bg-purple-100",
      iconBgColor: "bg-purple-600",
      textColor: "text-purple-800",
      image: "https://i.postimg.cc/8CL1cYD2/red-brain-1.png"
    },
    {
      id: 3,
      title: "Video Sessions",
      description: "Interactive lessons for better understanding and engagement.",
      icon: "🎥",
      bgColor: "bg-orange-100",
      iconBgColor: "bg-orange-600",
      textColor: "text-orange-800",
      image: "https://i.postimg.cc/Dzw11bNY/red-brain-2.png"
    },
    {
      id: 4,
      title: "Flexible Scheduling",
      description: "Learn at your own pace and time, fitting education into your life.",
      icon: "📅",
      bgColor: "bg-blue-100",
      iconBgColor: "bg-blue-600",
      textColor: "text-blue-800",
      image: "https://i.postimg.cc/bvZ4MQd1/pink-brain.png"
    },
    {
      id: 5,
      title: "Practice Resources",
      description: "Unlimited worksheets and key stage practice materials.",
      icon: "📝",
      bgColor: "bg-pink-100",
      iconBgColor: "bg-pink-600",
      textColor: "text-pink-800",
      image: "https://i.postimg.cc/Y0tVjLB6/yellow-brain.png"
    },
    {
      id: 6,
      title: "Assessment Tools",
      description: "Regular quizzes to evaluate learning growth and comprehension.",
      icon: "✅",
      bgColor: "bg-emerald-100",
      iconBgColor: "bg-emerald-600",
      textColor: "text-emerald-800",
      image: "https://i.postimg.cc/8CL1cYD2/red-brain-1.png"
    }
]

export default StudentServicesInfo;
