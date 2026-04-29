import React from "react";
import { motion } from "framer-motion";

function ModernView() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-red-900 to-yellow-500 text-white flex flex-col justify-center items-center relative overflow-hidden">
      {/* Animated radial gradient for Jarvis effect */}
      <motion.div
        className="absolute inset-0 opacity-30"
        animate={{
          background: [
            "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 80% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 50% 80%, rgba(255,255,255,0.1) 0%, transparent 50%)",
            "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.1) 0%, transparent 50%)",
          ],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <div className="relative z-10 text-center">
        <h1 className="text-4xl font-bold mb-4 text-white drop-shadow-lg" style={{ textShadow: "0 0 10px rgba(255,255,255,0.8)" }}>
          Modern Iron Man Portfolio
        </h1>
        <p className="text-lg drop-shadow-md" style={{ textShadow: "0 0 5px rgba(255,255,255,0.6)" }}>
          Press Enter 3 times to go back →
        </p>
      </div>
    </div>
  );
}

export default ModernView;
