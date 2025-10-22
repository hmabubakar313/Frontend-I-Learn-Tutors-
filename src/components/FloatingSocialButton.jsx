import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube, FaWhatsapp, FaTiktok } from 'react-icons/fa';
import { IoMdAdd } from 'react-icons/io';

const socialLinks = [
  { icon: <FaFacebook />, url: 'https://www.facebook.com/share/16nmk9FSWY/' },
  // { icon: <FaTwitter />, url: 'https://www.twitter.com/' },
  { icon: <FaInstagram />, url: 'https://www.instagram.com/ilearn.tutors?igsh=Zjl4dWJta29tODF6' },
  // { icon: <FaLinkedin />, url: 'https://www.linkedin.com/' },
  { icon: <FaYoutube />, url: 'https://www.youtube.com/' },
  // { icon: <FaWhatsapp />, url: 'https://wa.me/your-number' },
  { icon: <FaTiktok/>, url: "https://www.tiktok.com/@i.learn.tutors?_t=ZN-8yRQYYBmS98&_r=1"}
];

export default function FloatingSocialButton({position="right", color="bg-blue-600"}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
      <div className={`fixed bottom-10 ${position === "left" ? "left-10" : "right-10"} z-50 cursor-pointer`}>
        <motion.div
          initial={false}
          animate={{ rotate: isOpen ? 45 : 0 }}
          className={`w-16 h-16 rounded-full ${color} flex items-center justify-center text-white shadow-xl`}
          onClick={() => setIsOpen(!isOpen)}
        >
          <IoMdAdd size={32} />
        </motion.div>

        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0 }}
              className="absolute bottom-20 right-[10px] flex flex-col gap-3"
            >
              {socialLinks.map((link, index) => (
                <motion.a
                  key={index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.2 }}
                  className="w-12 h-12 rounded-full bg-white  flex items-center justify-center shadow-lg"
                >
                  {link.icon}
                </motion.a>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );
}
