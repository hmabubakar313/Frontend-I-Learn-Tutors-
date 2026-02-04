import { ArrowRight, Award, Clock, Shield, Sparkles, Star } from "lucide-react";
import type React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

const CTASection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-2 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50">
      <div className="max-w-6xl mx-auto">
        <div className="relative bg-gradient-to-br from-yellow-400 via-amber-400 to-orange-400 rounded-3xl shadow-2xl overflow-hidden p-8 sm:p-12 lg:p-16 mx-4">
          <div className="relative z-10 text-center">
            
            <h2 className="text-2xl sm:text-3xl lg:text-3xl font-black mb-6 text-gray-800 drop-shadow-lg">
              Ready to Transform Your Child's Learning? 🚀
            </h2>
            
            <p className="text-xl mb-10 text-white/95 font-semibold max-w-3xl mx-auto leading-relaxed">
              Join thousands of parents and students benefiting from expert tutoring, structured lessons, and global support.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
              <Button
                size="lg"
                onClick={() => navigate("/auth/student")}
                className="group px-10 py-8 text-lg sm:text-xl font-black text-amber-600 hover:bg-gray-50 shadow-2xl hover:shadow-3xl transform hover:scale-105 transition-all duration-300 rounded-2xl"
              >
                <Sparkles className="w-6 h-6 mr-2 group-hover:rotate-12 transition-transform" />
                Start FREE 3-Day Trial
                <ArrowRight className="w-6 h-6 ml-2 group-hover:translate-x-2 transition-transform" />
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8 text-black/90">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl">
                <Shield className="w-5 h-5" />
                <span className="font-semibold">Secure & Safe</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl">
                <Clock className="w-5 h-5" />
                <span className="font-semibold">24/7 Support</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-3 rounded-xl">
                <Award className="w-5 h-5" />
                <span className="font-semibold">Qualified Tutors</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
