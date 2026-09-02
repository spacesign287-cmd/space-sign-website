"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const competitors = [
  "DocuSign",
  "PandaDoc",
  "BoldSign",
  "Dropbox Sign",
  "SignWell",
  "Ironclad",
];

export default function RotatingCompetitorName() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % competitors.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-center">
      <div className="h-14 sm:h-16 lg:h-18 overflow-hidden mt-2">
        <AnimatePresence mode="wait">
          <motion.h3
            key={index}
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -40, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-white"
          >
            {competitors[index]}
          </motion.h3>
        </AnimatePresence>
      </div>
    </div>
  );
}
