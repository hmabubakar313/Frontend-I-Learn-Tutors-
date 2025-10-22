import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Card, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import {
  GraduationCap,
  ArrowLeft,
  CheckCircle,
  BookOpen,
  Heart
} from 'lucide-react';
import { SignOutButton } from '@clerk/clerk-react';
import { useAuth } from '../contexts/AuthContext';

const EnhancedAuthPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { userType } = useParams();
  const [activeTab, setActiveTab] = useState(userType || 'student');

  const userTypes = {
    student: {
      title: 'Student Account',
      description: 'Access AI tutoring, worksheets, and educational content',
      icon: BookOpen,
      color: 'blue',
      benefits: [
        '24/7 AI tutoring support',
        'Unlimited worksheet downloads',
        'Progress tracking',
        'Quiz and assessment tools',
        '3-day free trial'
      ]
    },
    parent: {
      title: 'Parent Account',
      description: 'Monitor your child\'s progress and manage their learning',
      icon: Heart,
      color: 'green',
      benefits: [
        'Child progress monitoring',
        'Session scheduling',
        'Communication with tutors',
        'Homework help coordination',
        'Safety and privacy controls'
      ]
    },
    tutor: {
      title: 'Tutor Account',
      description: 'Teach students and earn competitive rates',
      icon: GraduationCap,
      color: 'purple',
      benefits: [
        'Flexible working hours',
        'Competitive hourly rates',
        'Built-in video calling',
        'Student management tools',
        'Secure payment processing'
      ]
    }
  };

  const renderUserTypeCard = (type, config) => {
    const Icon = config.icon;
    const isActive = activeTab === type;

    return (
      <div
        key={type}
        onClick={() => {
          setActiveTab(type);
          if (type === 'tutor') {
            navigate(`/apply-tutor`);
          }else if( type === 'parent') {
            navigate(`/parent/`);
          } else if (type === 'student') {
            navigate(`/apply-student`);
          }
        }}
        className={`
          p-6 rounded-lg border-2 cursor-pointer transition-all duration-300
          ${isActive
            ? `border-${config.color}-500 bg-${config.color}-50 shadow-lg scale-105`
            : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-md'
          }
        `}
      >
        <div className="text-center">
          <div className={`
            w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center
            ${isActive ? `bg-${config.color}-100` : 'bg-gray-100'}
          `}>
            <Icon className={`
              w-8 h-8 
              ${isActive ? `text-${config.color}-600` : 'text-gray-600'}
            `} />
          </div>

          <h3 className={`
            text-lg font-semibold mb-2
            ${isActive ? `text-${config.color}-800` : 'text-gray-800'}
          `}>
            {config.title}
          </h3>

          <p className="text-sm text-gray-600 mb-4">
            {config.description}
          </p>

          <div className="space-y-2">
            {config.benefits.slice(0, 3).map((benefit, index) => (
              <div key={index} className="flex items-center text-xs text-gray-600">
                <CheckCircle className="w-3 h-3 mr-2 text-green-500" />
                {benefit}
              </div>
            ))}
          </div>

          {isActive && (
            <Badge className={`mt-4 bg-${config.color}-600`}>
              Selected
            </Badge>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <SignOutButton
            className="mb-4"
          >
            <div className="flex text-gray-600 hover:text-gray-800">
              <ArrowLeft className="w-4 h-4 mr-2" />
            </div>
          </SignOutButton>

          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              {'Join I Learn Tutors'}
            </h1>
            <p className="text-lg text-gray-600">
              {'Choose your account type to get started'
              }
            </p>
          </div>
          <div>
            <img
              src="/ilearn-tutors-logo.png"
              alt="I Learn Tutors"
              className="w-24 h-24 object-contain bg-white rounded-md p-1 shadow-sm"
              onError={(e) => {
                e.target.src = '/ilearn-tutors-logo.svg';
                e.target.onerror = null;
              }}
            />
          </div>
        </div>

        {/* User Type Selection */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-center mb-6">
            Choose Your Account Type
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(userTypes).map(([type, config]) =>
              renderUserTypeCard(type, config)
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnhancedAuthPage;