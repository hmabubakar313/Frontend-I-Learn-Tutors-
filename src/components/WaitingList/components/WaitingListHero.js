import { useState } from "react";
import toast, { Toaster } from "react-hot-toast";
import { FaFacebook, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa";
import api from "../../../services/api";
import FloatingSocialButton from "../../FloatingSocialButton";
import { Button } from "../../ui/button";
import { Input } from "../../ui/input";

export default function WaitingListHero({ onJoinClick }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (email.trim() === "") return;
    setLoading(true);
    try {
      const response = await api.waitingList.checkProfile(email);
      if (response.exists) {
        toast.error("This email is already registered in our waiting list.");
      } else {
        onJoinClick(email); // Proceed to next form step
      }
    } catch (error) {
      toast.error(error.detail || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 flex flex-col items-center justify-center p-6">
      <Toaster position="top-center" />

      <div className="hidden md:flex">
        <FloatingSocialButton
          position={"left"}
          color="bg-gradient-to-r from-green-600 via-teal-600 to-green-800"
        />
      </div>

      <div className="text-center mb-10">
        <img
          src="/ilearn-tutors-logo.png"
          alt="I Learn Tutors Logo"
          className="w-28 h-28 mx-auto mb-4 bounce-slow"
        />
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-green-600 via-teal-600 to-green-800 bg-clip-text text-transparent">
          I Learn Tutors
        </h1>
        <h3 className="text-lg md:text-xl mt-4 text-gray-600">
          Join our waiting list to be the first to access our innovative
          learning platform!
        </h3>
      </div>

      {/* Video Section */}
      <div className="w-full md:w-2/3 lg:w-1/2 mb-10">
        <div className="relative pb-[56.25%] h-0 rounded-lg overflow-hidden shadow-lg">
          <iframe
            className="absolute top-0 left-0 w-full h-full"
            src="/waiting-list-trailer.mp4"
            title="Intro Video"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </div>

      {/* Email Signup Form */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 w-full max-w-md mb-8"
      >
        <Input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="flex-grow h-12 border-2 border-green-300 rounded-l-full px-4"
          disabled={loading}
        />
        <Button
          type="submit"
          className="h-12 px-6 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-r-full hover:from-green-700 hover:to-teal-700"
          disabled={loading}
        >
          {loading ? "Checking..." : "Sign Up"}
        </Button>
      </form>

      {/* Social Media Icons */}
      <div className="md:hidden flex gap-4">
        <a
          href="https://www.instagram.com/ilearn.tutors?igsh=Zjl4dWJta29tODF6"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaInstagram
            size={28}
            className="text-gray-600 hover:text-pink-500"
          />
        </a>
        <a
          href="https://www.youtube.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaYoutube size={28} className="text-gray-600 hover:text-red-600" />
        </a>
        <a
          href="https://www.facebook.com/share/16nmk9FSWY/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaFacebook size={28} className="text-gray-600 hover:text-blue-600" />
        </a>
        <a
          href="https://www.tiktok.com/@i.learn.tutors?_t=ZN-8yRQYYBmS98&_r=1"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaTiktok size={28} className="text-gray-600 hover:text-black" />
        </a>
      </div>
    </div>
  );
}
