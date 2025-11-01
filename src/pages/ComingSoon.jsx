import { useEffect, useState } from "react";

export default function ComingSoon() {
  const [dots, setDots] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? "" : prev + "."));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-slate-100">
      <div className="backdrop-blur-md bg-white/70 p-10 rounded-3xl shadow-2xl text-center max-w-md w-full animate-fadeIn">
        <img
          src="/ilearn-tutors-logo.png"
          alt="I Learn Tutors"
          className="mx-auto w-32 h-32 object-contain mb-6 animate-bounce-slow"
        />
        <h1 className="text-4xl font-bold text-indigo-600 mb-2">
          Coming Soon{dots}
        </h1>
        <p className="text-gray-600 text-lg mb-4">
          An All-in-One AI-Powered Educational Platform.
        </p>
        <div className="flex justify-center space-x-3 mt-6">
          <span className="w-3 h-3 bg-indigo-500 rounded-full animate-pulse"></span>
          <span className="w-3 h-3 bg-indigo-400 rounded-full animate-pulse delay-150"></span>
          <span className="w-3 h-3 bg-indigo-300 rounded-full animate-pulse delay-300"></span>
        </div>
      </div>
    </div>
  );
}
