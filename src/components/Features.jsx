import React from "react";

const features = [
  {
    title: "Fast Performance",
    description: "Optimized for speed and smooth transitions.",
    icon: "⚡",
  },
  {
    title: "Modern Design",
    description: "Clean UI with Tailwind CSS for styling.",
    icon: "🎨",
  },
  {
    title: "Interactive UI",
    description: "Dynamic components with React hooks.",
    icon: "🔥",
  },
];

export default function Features() {
  return (
    <section className="py-16 bg-gray-100">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">Features</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
