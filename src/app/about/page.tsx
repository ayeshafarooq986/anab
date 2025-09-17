"use client";

import React from "react";

const About: React.FC = () => {
  return (
    <div className="text-center p-6">
      <h2 className="text-2xl font-bold mb-4">About Us</h2>
      <p className="mb-6">
        This is the About page. Here you can learn more about our website.
      </p>

      {/* About Image */}
      <img
        src="/front.jpg"   // 👉 apni image ka naam (public folder me hona chahiye)
        alt="About Image"
        className="mx-auto rounded-lg shadow-lg w-32 h-32 object-cover"
      />

      <p className="mt-6 text-sm">We are here to provide the best content!</p>
    </div>
  );
};

export default About;
