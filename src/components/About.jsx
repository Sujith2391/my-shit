import React from "react";

export default function About() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <img
          src="https://cdn.pixabay.com/photo/2017/01/06/19/15/artificial-intelligence-1958398_1280.jpg"
          alt="AI"
          className="rounded-xl shadow-lg"
        />
        <div>
          <h2 className="text-4xl font-bold mb-4 text-gray-800">About This Project</h2>
          <p className="text-lg text-gray-600 mb-6">
            This AI-powered app demonstrates modern UI concepts, animations, and
            interactive modals. Press <strong>Enter 3 times</strong> to unlock the
            Iron Man mode.
          </p>
          <button className="bg-red-500 text-white px-6 py-3 rounded-lg shadow hover:bg-red-600">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
