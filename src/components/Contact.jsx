import React from "react";

export default function Contact() {
  return (
    <section className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Contact Us</h2>
        <p className="text-gray-600 mb-8">
          Have questions? We’d love to hear from you.
        </p>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full p-3 border rounded-lg"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full p-3 border rounded-lg"
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            className="w-full p-3 border rounded-lg"
          ></textarea>
          <button className="bg-red-500 text-white px-6 py-3 rounded-lg hover:bg-red-600">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
