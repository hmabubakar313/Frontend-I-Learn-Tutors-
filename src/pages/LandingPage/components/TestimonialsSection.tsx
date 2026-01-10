import { Star } from "lucide-react";
import type React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
} from "@/components/ui/card";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Parent of Emma, Year 10",
    content:
      "I Learn Tutors has transformed Emma's confidence in Mathematics. Her GCSE preparation is going brilliantly!",
    rating: 5,
  },
  {
    name: "David Chen",
    role: "Parent of Alex, Year 8",
    content:
      "The AI assistant helps Alex with homework every evening. It's like having a tutor available 24/7.",
    rating: 5,
  },
  {
    name: "Lisa Williams",
    role: "Parent of Sophie, Year 12",
    content:
      "The A-Level Physics tutor is exceptional. Sophie's grades have improved dramatically.",
    rating: 5,
  },
];

const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Parents Are Saying</h2>
          <p className="text-xl text-gray-600">
            Real stories from families using I Learn Tutors
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <Card
              key={i}
              className="group hover:shadow-xl transition-all duration-300"
            >
              <CardHeader>
                <div className="flex items-center space-x-1 mb-4">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <CardDescription className="text-base leading-relaxed italic">
                  "{t.content}"
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="font-semibold">{t.name}</div>
                <div className="text-sm text-gray-600">{t.role}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
