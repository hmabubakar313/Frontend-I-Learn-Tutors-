
interface CurriculumStage {
  id: number;
  title: string;
  subtitle: string;
  ageRange: string;
  bgColor: string;
  borderColor: string;
  icon: string;
  delay: number;
  position: {
    top?: string;
    bottom?: string;
    left?: string;
    right?: string;
  };
}

export const CurriculumStages: CurriculumStage[] = [
    {
      id: 1,
      title: "Key Stage 1",
      subtitle: "English, Maths, Science",
      ageRange: "Age 05-07",
      bgColor: "bg-pink-50",
      borderColor: "border-pink-200",
      icon: "🧠",
      delay: 0,
      position: { top: "10%", left: "30%" },
    },
    {
      id: 2,
      title: "Key Stage 2",
      subtitle: "Core + Computing",
      ageRange: "Age 07-11",
      bgColor: "bg-blue-50",
      borderColor: "border-blue-200",
      icon: "🎯",
      delay: 100,
      position: { top: "10%", right: "10%" },
    },
    {
      id: 3,
      title: "Key Stage 3",
      subtitle: "Extended Curriculum",
      ageRange: "Age 11-14",
      bgColor: "bg-orange-50",
      borderColor: "border-orange-200",
      icon: "📚",
      delay: 200,
      position: { top: "50%", left: "20%" },
    },
    {
      id: 4,
      title: "GCSE",
      subtitle: "Exam Preparation",
      ageRange: "Age 14-17",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      icon: "🎓",
      delay: 300,
      position: { top: "50%", right: "0%" },
    },
    {
      id: 5,
      title: "A-Levels",
      subtitle: "Advanced Studies",
      ageRange: "Age 16-18",
      bgColor: "bg-purple-50",
      borderColor: "border-purple-200",
      icon: "📖",
      delay: 400,
      position: { bottom: "-20%", left: "30%" },
    },
    {
      id: 6,
      title: "University",
      subtitle: "Higher Education Support",
      ageRange: "Age 18+",
      bgColor: "bg-indigo-50",
      borderColor: "border-indigo-200",
      icon: "🎯",
      delay: 500,
      position: { bottom: "-20%", right: "10%" },
    },
  ];