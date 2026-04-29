import React from "react";

const IronManModal = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50">
      <div className="relative w-[90%] md:w-[60%] lg:w-[50%] bg-gray-900 rounded-2xl shadow-xl overflow-hidden jarvis-glow">
        <video autoPlay muted loop className="w-full h-auto rounded-xl">
          <source src="/Videos/ironman.mp4" type="video/mp4" />
        </video>
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-white text-2xl hover:text-red-500"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default IronManModal;
