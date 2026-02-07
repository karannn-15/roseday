"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

const steps = [
  {
    title: "Hello Khargosh",
    description: "I have a little surprise for you today...",
    buttonText: "Click to Start",
    image: "/rose.png",
  },
  {
    title: "Do you know?",
    description: "Today is Rose Day, the beginning of a week full of love. But for me, every day is special because you are in it.",
    buttonText: "Tell me why ❤️",
    image: "/kiss.png"
  },
  {
    title: "Every Moment...",
    description: "Spending time with you feels like a beautiful dream I never want to wake up from.",
    buttonText: "Continue",
    image: "/together.png", 
  },
  {
    title: "A Rose For You",
    description: "Roses are red, violets are blue, I am so lucky to have a partner like you.",
    buttonText: "Accept Rose 🌹",
    image: "/rose.png",
  },
  {
    title: "My Promise",
    description: "Just like a rose, my love for you will bloom forever. No matter the thorns (hard times), I will always hold on to you.",
    buttonText: "One Last Thing ✨",
  },
  {
    title: "Happy Rose Day!",
    description: "May your life be as beautiful and fragrant as a blooming rose. I love you!",
    buttonText: "Replay",
    image: "/bukeh.png", // Add your final bouquet image
    isFinal: true,
  },
];

export default function RoseDay() {
  const [currentStep, setCurrentStep] = useState(0);

  const handleNext = () => {
    if (currentStep === steps.length - 1) {
      setCurrentStep(0);
    } else {
      if (steps[currentStep].title === "A Rose For You") {
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ["#ff0000", "#ff69b4", "#ffffff"],
        });
      }
      setCurrentStep((prev) => prev + 1);
    }
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-[#5c0a1a] overflow-hidden relative">
      {/* Floating Petals Background (Simple CSS Animation) */}
      {/* <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ y: -10, x: 100 + "%", opacity: 0 }}
            animate={{ y: "110vh", opacity: [0, 1, 0] }}
            transition={{ duration: Math.random() * 5 + 5, repeat: Infinity, delay: Math.random() * 5 }}
            className="absolute text-red-400 opacity-20"
          >
            🌹
          </motion.div>
        ))}
      </div> */}

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1 }}
          transition={{ duration: 0.5 }}
          className="relative z-10 w-[90%]  max-w-md p-8 rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 shadow-2xl text-center text-white"
        >
          <div className="flex justify-center items-center gap-4">
            <div className="flex justify-center items-center mb-6 h-28 w-48 bg-auto">
            {(
              steps[currentStep].image && (
                <img 
                  src={steps[currentStep].image} 
                  alt="romantic" 
                  className="rounded-xl w-full h-48 object-cover shadow-lg p-6 m-6"
                />
              )
            )}
          </div>
          </div>

          <h1 className="text-3xl font-serif font-bold mb-4 italic">
            {steps[currentStep].title}
          </h1>
          
          <p className="text-lg text-white/90 mb-8 leading-relaxed">
            {steps[currentStep].description}
          </p>

          <button
            onClick={handleNext}
            className="w-full py-3 px-6 rounded-full bg-linear-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 transition-all font-semibold shadow-lg active:scale-95"
          >
            {steps[currentStep].buttonText}
          </button>
        </motion.div>
      </AnimatePresence>
    </main>
  );
}