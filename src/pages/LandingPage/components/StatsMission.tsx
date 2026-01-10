import type React from "react";

type Stats = {
  students: number;
  tutors: number;
  sessions: number;
};

const StatsMission: React.FC<{ stats: Stats }> = ({ stats }) => {
  return (
    <section className="py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="text-4xl font-bold text-blue-600 mb-2">
              {stats.students.toLocaleString()}+
            </div>
            <div className="text-gray-600">Students Learning</div>
            <div className="text-xs text-blue-500 mt-1">
              🇬🇧 UK & 🇲🇦 Morocco (Fez)
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">
              {stats.tutors.toLocaleString()}+
            </div>
            <div className="text-gray-600">Expert Tutors</div>
            <div className="text-xs text-purple-500 mt-1">
              Creating Future Leaders
            </div>
          </div>
          <div className="text-center">
            <div className="text-4xl font-bold text-pink-600 mb-2">
              {stats.sessions.toLocaleString()}+
            </div>
            <div className="text-gray-600">Sessions Completed</div>
            <div className="text-xs text-pink-500 mt-1">
              🌍 Expanding to Gaza & Africa
            </div>
          </div>
        </div>

        <div className="mt-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white text-center">
          <h3 className="text-xl font-semibold mb-2">
            Our Global Educational Mission
          </h3>
          <p className="text-blue-100">
            Currently transforming lives in <strong>Morocco (Fez)</strong> •
            Expanding to <strong>Gaza, Africa</strong> and other regions • Our
            Live Tutors are creating the next generation of{" "}
            <strong>Leaders and Entrepreneurs</strong> worldwide
          </p>
        </div>
      </div>
    </section>
  );
};

export default StatsMission;
