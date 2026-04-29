import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MinimalView from "./components/MinimalView";
import ModernView from "./components/ModernView";
import Footer from "./components/Footer";

function App() {
  const [isModern, setIsModern] = useState(false);
  const [enterCount, setEnterCount] = useState(0);

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.key === "Enter") {
        setEnterCount((prev) => prev + 1);
      }
    };
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, []);

  useEffect(() => {
    if (enterCount === 3) {
      setIsModern((prev) => !prev);
      setEnterCount(0);
    }
  }, [enterCount]);

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex-grow">
        <AnimatePresence mode="wait">
          {!isModern ? (
            <motion.div
              key="minimal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              <MinimalView />
            </motion.div>
          ) : (
            <motion.div
              key="modern"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.5 }}
              className="w-full h-full"
            >
              <ModernView />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

export default App;
