import { ArrowRight, Award, Clock, Shield } from "lucide-react";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-6">
          Ready to Transform Your Child's Learning?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Join thousands of families already using I Learn Tutors to achieve
          academic excellence
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate("/auth/student")}
            className="px-8 py-4 text-lg font-semibold bg-white text-blue-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
          >
            🎉 Start FREE 3-Day Trial
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
        <div className="mt-8 flex items-center justify-center space-x-8 text-sm opacity-75">
          <div className="flex items-center">
            <Shield className="w-4 h-4 mr-2" /> Secure & Safe
          </div>
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-2" /> 24/7 Support
          </div>
          <div className="flex items-center">
            <Award className="w-4 h-4 mr-2" /> Qualified Tutors
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
