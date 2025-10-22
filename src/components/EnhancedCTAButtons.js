import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';

const EnhancedCTAButtons = ({ className = "", userType = "student" }) => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate(`/auth/${userType}`);
  };

  const handleViewSubscriptions = () => {
    navigate('/subscription');
  };

  return (
    <div className={`flex flex-col sm:flex-row gap-4 justify-center items-center ${className}`}>
      <Button
        onClick={handleGetStarted}
        className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
      >
        🚀 Start Free Trial
      </Button>
      
      <Button
        onClick={handleViewSubscriptions}
        variant="outline"
        className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 text-lg font-semibold rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200"
      >
        💎 View Plans & Pricing
      </Button>
    </div>
  );
};

export default EnhancedCTAButtons;