import React, { useState } from "react";

const Hero = () => {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <section className="relative h-screen flex flex-col justify-center items-center text-center bg-black text-white overflow-hidden">
      
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0f2027] via-[#203a43] to-[#2c5364] opacity-80"></div>

      {/* Hero Content */}
      <h1 className="text-6xl md:text-8xl font-extrabold jarvis-text mb-4">
        Welcome to J.A.R.V.I.S
      </h1>

      <p className="text-lg md:text-2xl text-gray-300 max-w-2xl mb-6">
        Your Personal AI Assistant with Iron Man's futuristic design
      </p>

      <button
        onClick={openModal}
        className="px-8 py-3 bg-cyan-500 text-black font-bold text-lg rounded-full hover:bg-cyan-400 transition jarvis-glow"
      >
        Launch Jarvis
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-90 z-50">
          <div className="relative w-[90%] md:w-[60%] lg:w-[50%] bg-gray-900 rounded-2xl shadow-xl overflow-hidden jarvis-glow">
            <video autoPlay muted loop className="w-full h-auto rounded-xl">
              <source src="/videos/ironman.mp4" type="video/mp4" />
            </video>
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 text-white text-3xl hover:text-red-500"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;
